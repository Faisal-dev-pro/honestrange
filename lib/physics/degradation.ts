// Battery state-of-health model. SPEC §5.2.
// PURE. Exponential-approach: SoH = floor + (1 − floor)·exp(−k·age), with k
// fitted so the year-1 loss matches the profile's annual-percentage figure.

import {
  DEGRADATION_AGE_WEIGHT,
  REFERENCE_ANNUAL_MILES,
} from "./constants";
import type { DegradationProfile, VehicleParams } from "./types";

/**
 * Fit the decay rate k from a year-1 percentage loss and the model floor.
 *
 *   SoH(1) = floor + (1 − floor)·exp(−k) = 1 − annual_pct/100
 * ⇒ exp(−k) = (1 − annual_pct/100 − floor) / (1 − floor)
 * ⇒ k       = −ln( (1 − annual_pct/100 − floor) / (1 − floor) )
 *
 * Guarded so an implausibly large annual loss (that would drive year-1 SoH at or
 * below the floor) cannot produce a NaN/negative-log; such a profile is degenerate
 * and collapses to the floor immediately.
 */
export function fitDecayRate(annualPct: number, floorFrac: number): number {
  const headroom = 1 - floorFrac; // total capacity available to lose
  const remainingAboveFloorYear1 = 1 - annualPct / 100 - floorFrac;
  if (headroom <= 0 || remainingAboveFloorYear1 <= 0) {
    return Infinity; // degenerate: snaps to floor
  }
  return -Math.log(remainingAboveFloorYear1 / headroom);
}

/**
 * State of health in [floor, 1.00].
 *
 * Age and mileage are blended into a single effective age (SPEC §5.2, weight
 * 70/30): heavy mileage ages a pack faster than the calendar alone. The mileage
 * term is expressed as an equivalent age via REFERENCE_ANNUAL_MILES.
 *
 * fastChargeHeavy selects the profile's fast-charge annual-loss figure.
 */
export function stateOfHealth(
  v: VehicleParams,
  profile: DegradationProfile,
  ageYears: number,
  odometerMi: number,
  fastChargeHeavy: boolean,
): number {
  const floorFrac = profile.floor_pct / 100;
  const annualPct = fastChargeHeavy
    ? profile.annual_pct_fastcharge
    : profile.annual_pct_base;

  const k = fitDecayRate(annualPct, floorFrac);

  const mileageEquivalentYears = odometerMi / REFERENCE_ANNUAL_MILES;
  const effectiveAge =
    DEGRADATION_AGE_WEIGHT * Math.max(ageYears, 0) +
    (1 - DEGRADATION_AGE_WEIGHT) * Math.max(mileageEquivalentYears, 0);

  const soh = floorFrac + (1 - floorFrac) * Math.exp(-k * effectiveAge);

  // Clamp to the profile floor and to a physical ceiling of 1.00.
  return Math.min(1, Math.max(floorFrac, soh));
}
