// Journey simulation. SPEC §5.3.
// PURE. Integrate energy leg-by-leg over a fixed battery; insert a rapid charge
// when SoC would otherwise fall below the hard floor.

import {
  CHARGE_TO_SOC,
  DC_CURVE_DERATE,
  JOURNEY_SOC_FLOOR,
  PREHEAT_WINDOW_MIN,
} from "./constants";
import { powerDraw } from "./power";
import type {
  ChargingStop,
  JourneyLeg,
  JourneyResult,
  SocTracePoint,
  TariffRates,
  VehicleParams,
} from "./types";

/**
 * Energy (kWh) and drive time (minutes) for one leg.
 *
 * The preheat benefit (SPEC §5.1) is scoped to the first PREHEAT_WINDOW_MIN of a
 * preheated leg: that portion is driven with halved HVAC, the remainder at full
 * HVAC. Efficiency differs between the two portions, so the leg's distance is
 * split by time fraction and each portion priced at its own efficiency.
 *
 * Regen (v.regen_eff) is intentionally not applied here: the SPEC §5.1 steady-
 * state equations contain no braking term, and a constant-average-speed leg has
 * no decel to recover. regen_eff is reserved for the future drive-cycle model.
 */
function legEnergyKwh(v: VehicleParams, leg: JourneyLeg): {
  energy_kwh: number;
  minutes: number;
} {
  if (leg.distance_mi <= 0 || leg.avg_speed_mph <= 0) {
    return { energy_kwh: 0, minutes: 0 };
  }

  const minutes = (leg.distance_mi / leg.avg_speed_mph) * 60;

  const base = {
    speed_mph: leg.avg_speed_mph,
    ambient_c: leg.ambient_c,
    rain: leg.rain,
    payload_kg: leg.payload_kg,
  };

  const preheatMinutes = leg.preheated
    ? Math.min(minutes, PREHEAT_WINDOW_MIN)
    : 0;
  const preheatDistance = leg.distance_mi * (preheatMinutes / minutes);
  const restDistance = leg.distance_mi - preheatDistance;

  let energy = 0;
  if (preheatDistance > 0) {
    const effPre = powerDraw(v, { ...base, preheated: true }).mi_per_kwh;
    energy += preheatDistance / effPre;
  }
  if (restDistance > 0) {
    const effRest = powerDraw(v, { ...base, preheated: false }).mi_per_kwh;
    energy += restDistance / effRest;
  }

  return { energy_kwh: energy, minutes };
}

/**
 * Simulate a multi-leg journey against a fixed usable pack.
 *
 * A rapid charge (20→80% approximated as a flat dc_max_kw × 0.75) is inserted
 * before any leg that would otherwise drop SoC below JOURNEY_SOC_FLOOR. If a
 * single leg is longer than a full 0.2→0.8 window can cover, the simple model
 * cannot split a charge mid-leg — it records the shortfall and reports
 * feasible=false rather than inventing an impossible stop.
 */
export function simulateJourney(
  v: VehicleParams,
  soh: number,
  legs: JourneyLeg[],
  startSoc: number,
  tariffs: TariffRates,
): JourneyResult {
  const usableKwh = v.battery_usable_kwh * soh;
  const chargeRateKw = v.dc_max_kw * DC_CURVE_DERATE;

  let soc = startSoc;
  let feasible = true;
  let driveMinutes = 0;
  let chargeMinutes = 0;
  let totalEnergyKwh = 0;

  const trace: SocTracePoint[] = [
    { after_leg: -1, soc, event: "start" },
  ];
  const stops: ChargingStop[] = [];

  legs.forEach((leg, i) => {
    const { energy_kwh, minutes } = legEnergyKwh(v, leg);
    const dropFrac = usableKwh > 0 ? energy_kwh / usableKwh : Infinity;

    // Would this leg breach the floor? If so, top up first (once).
    if (soc - dropFrac < JOURNEY_SOC_FLOOR) {
      if (soc < CHARGE_TO_SOC) {
        const socFrom = soc;
        const socTo = CHARGE_TO_SOC;
        const energyAdded = (socTo - socFrom) * usableKwh;
        const chargeMin =
          chargeRateKw > 0 ? (energyAdded / chargeRateKw) * 60 : Infinity;
        stops.push({
          before_leg: i,
          soc_from: socFrom,
          soc_to: socTo,
          energy_added_kwh: energyAdded,
          minutes: chargeMin,
        });
        chargeMinutes += chargeMin;
        soc = socTo;
        trace.push({ after_leg: i, soc, event: "charge" });
      }
      // If even a full charge can't cover this single leg, flag it.
      if (soc - dropFrac < JOURNEY_SOC_FLOOR) {
        feasible = false;
      }
    }

    soc -= dropFrac;
    driveMinutes += minutes;
    totalEnergyKwh += energy_kwh;
    trace.push({ after_leg: i, soc, event: "leg" });
  });

  // Cost of the drive energy at each supplied tariff (pence/kWh → £).
  const costByTariff: Record<string, number> = {};
  for (const [key, pencePerKwh] of Object.entries(tariffs.pence_per_kwh)) {
    costByTariff[key] = (totalEnergyKwh * pencePerKwh) / 100;
  }

  return {
    feasible,
    soc_trace: trace,
    stops,
    total_energy_kwh: totalEnergyKwh,
    drive_minutes: driveMinutes,
    charge_minutes: chargeMinutes,
    total_minutes: driveMinutes + chargeMinutes,
    cost_by_tariff: costByTariff,
  };
}
