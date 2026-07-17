// Bridges catalogue rows to the pure engine's input types. Keeping this mapping
// in one place means the engine never learns about database shapes.

import type { DegradationProfile, TariffRates, VehicleParams } from "@/lib/physics";
import type { DegradationRow, TariffRow, VehicleRow } from "./catalogue";

/** Key of the tariff row that stores the petrol price (pence per LITRE). */
export const PETROL_TARIFF_KEY = "petrol_per_litre";

export function toVehicleParams(row: VehicleRow): VehicleParams {
  return {
    slug: row.slug,
    battery_usable_kwh: row.battery_usable_kwh,
    chemistry: row.chemistry,
    thermal_mgmt: row.thermal_mgmt,
    heater_type: row.heater_type,
    mass_kg: row.mass_kg,
    drag_cd: row.drag_cd,
    frontal_area_m2: row.frontal_area_m2,
    rolling_crr: row.rolling_crr,
    drivetrain_eff: row.drivetrain_eff,
    regen_eff: row.regen_eff,
    dc_max_kw: row.dc_max_kw,
  };
}

/**
 * Build the engine's TariffRates from tariff rows. Energy tariffs go into
 * pence_per_kwh; the petrol comparator row is pulled out into
 * petrol_pence_per_litre (SPEC §5.4 stores it in the tariffs table).
 */
export function toTariffRates(rows: TariffRow[]): TariffRates {
  const pence_per_kwh: Record<string, number> = {};
  let petrol_pence_per_litre = 0;
  for (const r of rows) {
    if (r.key === PETROL_TARIFF_KEY) {
      petrol_pence_per_litre = r.pence_per_kwh; // value is pence/litre here
    } else {
      pence_per_kwh[r.key] = r.pence_per_kwh;
    }
  }
  return { pence_per_kwh, petrol_pence_per_litre };
}

/**
 * Find the degradation profile for a vehicle by (chemistry, thermal_mgmt).
 * Returns null if the catalogue is missing a matching profile — callers should
 * surface that rather than guess a degradation rate.
 */
export function matchProfile(
  profiles: DegradationRow[],
  chemistry: string,
  thermal_mgmt: string,
): DegradationProfile | null {
  return (
    profiles.find(
      (p) => p.chemistry === chemistry && p.thermal_mgmt === thermal_mgmt,
    ) ?? null
  );
}
