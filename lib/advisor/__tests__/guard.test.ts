import { describe, expect, it } from "vitest";
import {
  allowedNumbers,
  isClean,
  templateNarration,
  unsupportedNumbers,
} from "../guard";
import type { ToolResults, VehicleResult } from "../types";

const vehicle: VehicleResult = {
  slug: "kia-e-niro-64-2019",
  make: "Kia",
  model: "e-Niro",
  variant: "64 kWh",
  soh_pct: 89,
  winter_range_mi: 230,
  mild_range_mi: 285,
  weekly_need_mi: 150,
  score: 1.53,
  monthly_cost_gbp: 24.05,
  petrol_comparator_gbp: 109.86,
  cost_delta_gbp: 85.81,
  tariff_label: "home off-peak",
  charging_risk: null,
};

const results: ToolResults = {
  intent: "recommend",
  profile: { weekly_miles: 150, home_charging: "driveway" },
  recommendation: vehicle,
  alternatives: [],
  week: null,
};

describe("guard", () => {
  it("allows every number present in the results payload", () => {
    const allow = allowedNumbers(results);
    for (const n of [89, 230, 285, 150, 24.05, 109.86, 85.81]) {
      expect(allow.has(n) || allow.has(Math.round(n))).toBe(true);
    }
  });

  it("flags a fabricated figure not in the payload", () => {
    const bad = unsupportedNumbers(
      "This car does 999 miles and costs £3 a month.",
      allowedNumbers(results),
    );
    expect(bad).toContain(999);
  });

  it("passes a narration that only uses supported numbers", () => {
    const text =
      "The Kia e-Niro gives about 230 miles of winter range for your 150 miles a week, at roughly £24.05 a month.";
    expect(isClean(text, results)).toBe(true);
  });

  it("the template narration is always guard-clean", () => {
    const text = templateNarration(results);
    expect(isClean(text, results)).toBe(true);
    expect(text).toMatch(/e-Niro/);
  });

  it("template handles the no-recommendation case without inventing numbers", () => {
    const empty: ToolResults = { ...results, recommendation: null, alternatives: [] };
    const text = templateNarration(empty);
    expect(isClean(text, empty)).toBe(true);
  });

  it("allows contextual constants (year 2028, 40 mpg) but not arbitrary figures", () => {
    const allow = allowedNumbers(results);
    expect(unsupportedNumbers("From 2028 at 40 mpg", allow)).toEqual([]);
    expect(unsupportedNumbers("about 512 miles", allow)).toContain(512);
  });
});
