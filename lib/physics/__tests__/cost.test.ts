import { describe, expect, it } from "vitest";
import { monthlyCost } from "../cost";
import { REFERENCE_TARIFFS, REFERENCE_VEHICLE } from "./_reference";

describe("monthlyCost", () => {
  it("throws on an unknown tariff key", () => {
    expect(() =>
      monthlyCost(REFERENCE_VEHICLE, 1, 8000, REFERENCE_TARIFFS, "nope", {
        includePayPerMile2028: false,
      }),
    ).toThrow(/Unknown tariff/);
  });

  it("charges the standard EV VED at £195/yr (£16.25/mo)", () => {
    const r = monthlyCost(REFERENCE_VEHICLE, 1, 8000, REFERENCE_TARIFFS, "ev_offpeak", {
      includePayPerMile2028: false,
    });
    expect(r.monthly_ved_gbp).toBeCloseTo(16.25, 6);
  });

  it("adds no eVED before 2028 and 3p/mile after", () => {
    const before = monthlyCost(REFERENCE_VEHICLE, 1, 10000, REFERENCE_TARIFFS, "ev_offpeak", {
      includePayPerMile2028: false,
    });
    const after = monthlyCost(REFERENCE_VEHICLE, 1, 10000, REFERENCE_TARIFFS, "ev_offpeak", {
      includePayPerMile2028: true,
    });
    expect(before.monthly_eved_gbp).toBe(0);
    // 10000 mi · 3p = £300/yr = £25/mo
    expect(after.monthly_eved_gbp).toBeCloseTo(25, 6);
  });

  it("cheap off-peak charging beats petrol; rapid-only may not", () => {
    const offpeak = monthlyCost(REFERENCE_VEHICLE, 1, 8000, REFERENCE_TARIFFS, "ev_offpeak", {
      includePayPerMile2028: false,
    });
    expect(offpeak.verdict_cheaper_than_petrol).toBe(true);
    expect(offpeak.monthly_total_gbp).toBeLessThan(
      offpeak.monthly_petrol_comparator_gbp,
    );
  });

  it("energy scales with miles; efficiency is health-independent", () => {
    const low = monthlyCost(REFERENCE_VEHICLE, 1.0, 5000, REFERENCE_TARIFFS, "standard_cap", {
      includePayPerMile2028: false,
    });
    const high = monthlyCost(REFERENCE_VEHICLE, 1.0, 15000, REFERENCE_TARIFFS, "standard_cap", {
      includePayPerMile2028: false,
    });
    const degraded = monthlyCost(REFERENCE_VEHICLE, 0.8, 5000, REFERENCE_TARIFFS, "standard_cap", {
      includePayPerMile2028: false,
    });
    expect(high.monthly_energy_gbp).toBeCloseTo(low.monthly_energy_gbp * 3, 4);
    // SoH does not change energy consumed per mile in this model.
    expect(degraded.monthly_energy_gbp).toBeCloseTo(low.monthly_energy_gbp, 6);
  });

  it("respects a custom petrol mpg (thriftier petrol car narrows the gap)", () => {
    const thirsty = monthlyCost(REFERENCE_VEHICLE, 1, 8000, REFERENCE_TARIFFS, "ev_offpeak", {
      includePayPerMile2028: false,
      petrolMpg: 30,
    });
    const thrifty = monthlyCost(REFERENCE_VEHICLE, 1, 8000, REFERENCE_TARIFFS, "ev_offpeak", {
      includePayPerMile2028: false,
      petrolMpg: 60,
    });
    expect(thirsty.monthly_petrol_comparator_gbp).toBeGreaterThan(
      thrifty.monthly_petrol_comparator_gbp,
    );
  });
});
