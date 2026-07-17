// The hard rule, enforced in code (SPEC §7.1, CLAUDE.md rule 2):
// the narrator may only state numbers present in the tool payload. This module
// collects the allowed numbers, scans a narration for numbers that aren't
// allowed, and provides the deterministic template fallback.

import type { ToolResults, VehicleResult } from "./types";

/**
 * Numbers that are always allowed because they're contextual constants the
 * advisor may mention (policy year, the eVED rate, the default petrol mpg,
 * small counts/years). Kept deliberately small.
 */
const CONTEXT_WHITELIST = new Set<number>([
  0, 1, 2, 3, 4, 5, 6, 7, // small counts, days, stops
  10, 12, // months, tens
  40, // default petrol mpg
  195, // EV VED £/yr
  2026, 2028, 2029, // years
]);

/** Collect every numeric value the narrator is allowed to state. */
export function allowedNumbers(results: ToolResults): Set<number> {
  const allow = new Set<number>(CONTEXT_WHITELIST);
  const add = (n: number | null | undefined) => {
    if (n === null || n === undefined || Number.isNaN(n)) return;
    // Allow the value and its rounded integer form (narration usually rounds).
    allow.add(n);
    allow.add(Math.round(n));
  };
  const addFromText = (s: string) => {
    for (const m of s.matchAll(NUMBER_RE)) add(Number(m[0]));
  };
  const addVehicle = (v: VehicleResult | null) => {
    if (!v) return;
    // Numbers that are part of the car's identity (e.g. "64 kWh", "e-208",
    // "Leaf 40") are things the advisor legitimately names.
    addFromText(`${v.make} ${v.model} ${v.variant}`);
    add(v.soh_pct);
    add(v.winter_range_mi);
    add(v.mild_range_mi);
    add(v.weekly_need_mi ?? undefined);
    add(v.monthly_cost_gbp);
    add(v.petrol_comparator_gbp);
    add(v.cost_delta_gbp);
    add(Math.abs(v.cost_delta_gbp));
  };
  addVehicle(results.recommendation);
  results.alternatives.forEach(addVehicle);
  if (results.week) {
    add(results.week.total_week_miles);
    add(results.week.charging_stops);
    add(results.week.week_energy_kwh);
    add(results.week.week_cost_home_offpeak_gbp);
    add(results.week.week_cost_public_rapid_gbp);
  }
  add(results.profile.weekly_miles);
  add(results.profile.budget_gbp);
  return allow;
}

const NUMBER_RE = /\d+(?:\.\d+)?/g;

/**
 * Return the list of numbers found in `text` that are NOT allowed (within a
 * small rounding tolerance). An empty list means the narration is clean.
 */
export function unsupportedNumbers(text: string, allow: Set<number>): number[] {
  const allowList = [...allow];
  const bad: number[] = [];
  for (const match of text.matchAll(NUMBER_RE)) {
    const n = Number(match[0]);
    if (Number.isNaN(n)) continue;
    const ok = allowList.some((a) => Math.abs(a - n) <= Math.max(0.5, a * 0.02));
    if (!ok) bad.push(n);
  }
  return bad;
}

export function isClean(text: string, results: ToolResults): boolean {
  return unsupportedNumbers(text, allowedNumbers(results)).length === 0;
}

/**
 * Deterministic template narration built ONLY from the tool payload — the
 * guaranteed-safe fallback when the model keeps introducing stray numbers
 * (SPEC §7.1), and the response used in template mode (no API key).
 */
export function templateNarration(results: ToolResults): string {
  const v = results.recommendation;
  if (!v) {
    return "I couldn't match a car to what you've told me yet. Tell me your rough weekly mileage and whether you can charge at home, and I'll work out the honest numbers.";
  }
  const cheaper = v.cost_delta_gbp >= 0;
  const parts: string[] = [];

  parts.push(
    `Of the cars I can model, the ${v.make} ${v.model} (${v.variant}) looks like the best fit.`,
  );
  if (v.weekly_need_mi !== null) {
    parts.push(
      `For your roughly ${v.weekly_need_mi} miles a week, its winter range of about ${v.winter_range_mi} miles means you'd typically charge less than once a week.`,
    );
  } else {
    parts.push(
      `Its real winter range is about ${v.winter_range_mi} miles (mild-weather ${v.mild_range_mi}), at a typical used state of health of ${v.soh_pct}%.`,
    );
  }
  parts.push(
    cheaper
      ? `On ${v.tariff_label} charging it'd cost about £${v.monthly_cost_gbp.toFixed(2)} a month to run — roughly £${Math.abs(v.cost_delta_gbp).toFixed(2)} a month less than a 40 mpg petrol car.`
      : `On ${v.tariff_label} charging it'd cost about £${v.monthly_cost_gbp.toFixed(2)} a month — around £${Math.abs(v.cost_delta_gbp).toFixed(2)} a month MORE than a 40 mpg petrol car, so on these numbers it may not save you money.`,
  );
  if (v.charging_risk) parts.push(v.charging_risk);
  parts.push("Every figure here is from our physics model — see the methodology page for how it's worked out.");

  return parts.join(" ");
}
