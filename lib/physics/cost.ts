// Running-cost model. SPEC §5.4.
// PURE. Energy + VED + (from tax year 2028/29) 3p/mile eVED, with a petrol
// comparator. All returned monetary figures are MONTHLY (£).
//
// Deviation from the SPEC §5.4 signature, and why: the spec sketches
//   monthlyCost(v, soh, milesPerYear, tariffKey, includePayPerMile2028)
// with the tariff resolved implicitly. The engine is pure (CLAUDE.md rule 1) and
// cannot read Supabase, so tariff rates are passed in as data. Behaviour is
// otherwise exactly as specified.

import {
  COST_REPRESENTATIVE,
  DEFAULT_PETROL_MPG,
  EVED_PENCE_PER_MILE,
  LITRES_PER_UK_GALLON,
  VED_STANDARD_GBP,
} from "./constants";
import { powerDraw } from "./power";
import type { CostResult, TariffRates, VehicleParams } from "./types";

export interface CostOptions {
  includePayPerMile2028: boolean;
  petrolMpg?: number; // default 40 (SPEC §5.4)
}

const PENCE_PER_POUND = 100;
const MONTHS_PER_YEAR = 12;

/**
 * Monthly running cost at a chosen tariff, with a petrol comparator.
 *
 * Note on `soh`: the energy consumed per mile is a function of the vehicle's
 * physics and the driving condition, not of pack health — a degraded pack drives
 * just as efficiently, it simply holds less. `soh` is therefore carried for
 * reporting/consistency but does not scale the energy cost in this model.
 */
export function monthlyCost(
  v: VehicleParams,
  soh: number,
  milesPerYear: number,
  tariffs: TariffRates,
  tariffKey: string,
  options: CostOptions,
): CostResult {
  const pencePerKwh = tariffs.pence_per_kwh[tariffKey];
  if (pencePerKwh === undefined) {
    throw new Error(`Unknown tariff key: "${tariffKey}"`);
  }

  // One representative efficiency for the whole year (see COST_REPRESENTATIVE).
  const mi_per_kwh = powerDraw(v, { ...COST_REPRESENTATIVE }).mi_per_kwh;

  const annualKwh = milesPerYear / mi_per_kwh;
  const annualEnergyGbp = (annualKwh * pencePerKwh) / PENCE_PER_POUND;

  const annualVedGbp = VED_STANDARD_GBP;
  const annualEvedGbp = options.includePayPerMile2028
    ? (milesPerYear * EVED_PENCE_PER_MILE) / PENCE_PER_POUND
    : 0;

  const annualTotalGbp = annualEnergyGbp + annualVedGbp + annualEvedGbp;

  // Petrol comparator: fuel only, at the configured pump price.
  const mpg = options.petrolMpg ?? DEFAULT_PETROL_MPG;
  const annualGallons = milesPerYear / mpg;
  const annualLitres = annualGallons * LITRES_PER_UK_GALLON;
  const annualPetrolGbp =
    (annualLitres * tariffs.petrol_pence_per_litre) / PENCE_PER_POUND;

  return {
    annual_miles: milesPerYear,
    soh,
    tariff_key: tariffKey,
    mi_per_kwh,
    monthly_kwh: annualKwh / MONTHS_PER_YEAR,
    monthly_energy_gbp: annualEnergyGbp / MONTHS_PER_YEAR,
    monthly_ved_gbp: annualVedGbp / MONTHS_PER_YEAR,
    monthly_eved_gbp: annualEvedGbp / MONTHS_PER_YEAR,
    monthly_total_gbp: annualTotalGbp / MONTHS_PER_YEAR,
    monthly_petrol_comparator_gbp: annualPetrolGbp / MONTHS_PER_YEAR,
    // Compare energy-vs-fuel plus taxes on the EV side against fuel on the petrol
    // side (petrol VED differs and is out of scope for this simple comparator).
    verdict_cheaper_than_petrol: annualTotalGbp < annualPetrolGbp,
  };
}
