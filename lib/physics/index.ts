// Public surface of the HonestRange physics engine. SPEC §5.
// One pure module; every feature (model pages, journey twin, advisor tools)
// imports from here. See CLAUDE.md rule 1.

export * from "./types";
export * as constants from "./constants";

export { airDensity, hvacHeatingWatts, powerDraw, efficiencyMiPerKwh } from "./power";
export { fitDecayRate, stateOfHealth } from "./degradation";
export { simulateJourney } from "./journey";
export { monthlyCost } from "./cost";
export type { CostOptions } from "./cost";

import { powerDraw } from "./power";
import type { DriveConditions, VehicleParams } from "./types";

/**
 * Steady-state range (miles) at a fixed driving condition and state of health.
 * range = usable_kwh · soh · mi_per_kwh. Convenience for the model-page range
 * cards; returns 0 at standstill.
 */
export function rangeMiles(
  v: VehicleParams,
  soh: number,
  c: DriveConditions,
): number {
  const eff = powerDraw(v, c).mi_per_kwh;
  return v.battery_usable_kwh * soh * eff;
}
