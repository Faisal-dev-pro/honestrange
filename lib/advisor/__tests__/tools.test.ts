import { describe, expect, it } from "vitest";
import { costCompare, recommendVehicles, simulateWeek } from "../tools";

// These hit the catalogue via the seed fallback (no Supabase env) and the pure
// physics engine — no network, fully deterministic.

describe("recommendVehicles", () => {
  it("returns a top pick and alternatives with engine-computed figures", async () => {
    const { top, alternatives } = await recommendVehicles({
      weekly_miles: 150,
      home_charging: "driveway",
    });
    expect(top).not.toBeNull();
    expect(top!.winter_range_mi).toBeGreaterThan(0);
    expect(top!.monthly_cost_gbp).toBeGreaterThan(0);
    expect(top!.soh_pct).toBeGreaterThan(70);
    expect(top!.score).not.toBeNull(); // winter range ÷ weekly need
    expect(alternatives.length).toBeGreaterThanOrEqual(1);
  });

  it("respects a budget filter", async () => {
    const { top } = await recommendVehicles({ budget_gbp: 10000 });
    // Only the ~£9,500 Leaf 40 is under £10k in the seed set.
    expect(top!.slug).toBe("nissan-leaf-40-2018");
  });

  it("flags a charging risk when there is no home charging", async () => {
    const { top } = await recommendVehicles({ home_charging: "none", weekly_miles: 100 });
    expect(top!.charging_risk).toMatch(/public rapid/i);
  });

  it("excludes makes the user ruled out, changing the recommendation", async () => {
    const before = await recommendVehicles({ weekly_miles: 150 });
    const excluded = await recommendVehicles({
      weekly_miles: 150,
      exclude_makes: [before.top!.make],
    });
    expect(excluded.top!.make).not.toBe(before.top!.make);
    for (const car of [excluded.top!, ...excluded.alternatives]) {
      expect(car.make).not.toBe(before.top!.make);
    }
  });

  it("honours an exclusion even when it empties the shortlist", async () => {
    const all = await recommendVehicles({});
    const makes = [...new Set([all.top!.make, ...all.alternatives.map((a) => a.make)])];
    const { top } = await recommendVehicles({
      // Rule out every make in the catalogue → recommend nothing rather than
      // suggest a car the user already rejected.
      exclude_makes: [
        "Nissan",
        "Renault",
        "Kia",
        "Hyundai",
        "MG",
        "Volkswagen",
        "Tesla",
        "BMW",
        "Peugeot",
        "Vauxhall",
      ],
    });
    expect(makes.length).toBeGreaterThan(0);
    expect(top).toBeNull();
  });
});

describe("costCompare", () => {
  it("computes monthly cost and a petrol delta for a specific car", async () => {
    const r = await costCompare(
      { home_charging: "driveway" },
      "kia-e-niro-64-2019",
    );
    expect(r).not.toBeNull();
    expect(r!.monthly_cost_gbp).toBeGreaterThan(0);
    expect(r!.petrol_comparator_gbp).toBeGreaterThan(0);
    // On home off-peak the EV should beat 40 mpg petrol.
    expect(r!.cost_delta_gbp).toBeGreaterThan(0);
  });
});

describe("simulateWeek", () => {
  it("expands a journey pattern into a week and simulates it", async () => {
    const w = await simulateWeek(
      { journey_pattern: ["commute_8mi", "school_run_6mi"], season_concern: "winter" },
      "kia-e-niro-64-2019",
    );
    expect(w).not.toBeNull();
    // (8 + 6) × 2 there-and-back × 5 weekdays = 140 miles.
    expect(w!.total_week_miles).toBe(140);
    expect(w!.week_energy_kwh).toBeGreaterThan(0);
    expect(w!.week_cost_public_rapid_gbp).toBeGreaterThan(
      w!.week_cost_home_offpeak_gbp,
    );
  });
});
