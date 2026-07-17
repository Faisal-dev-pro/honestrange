import { describe, expect, it } from "vitest";
import { fitDecayRate, stateOfHealth } from "../degradation";
import {
  REFERENCE_PROFILE_AIR,
  REFERENCE_PROFILE_LIQUID,
  REFERENCE_VEHICLE,
  REFERENCE_VEHICLE_PTC,
} from "./_reference";

describe("fitDecayRate", () => {
  it("reproduces the year-1 loss at effective age 1", () => {
    // k fitted from 1.9% loss, floor 0.75 → SoH(1) should be 0.981
    const k = fitDecayRate(1.9, 0.75);
    const soh = 0.75 + 0.25 * Math.exp(-k);
    expect(soh).toBeCloseTo(0.981, 6);
  });

  it("returns Infinity for a degenerate profile (loss ≥ available headroom)", () => {
    expect(fitDecayRate(30, 0.75)).toBe(Infinity); // 1−0.30−0.75 < 0
  });
});

describe("stateOfHealth", () => {
  it("a brand-new pack is at 100%", () => {
    expect(
      stateOfHealth(REFERENCE_VEHICLE, REFERENCE_PROFILE_LIQUID, 0, 0, false),
    ).toBeCloseTo(1, 6);
  });

  it("year-1 loss matches the profile at effective age 1 (1yr + reference miles)", () => {
    // effectiveAge = 0.7·1 + 0.3·(8000/8000) = 1.0
    const soh = stateOfHealth(
      REFERENCE_VEHICLE,
      REFERENCE_PROFILE_LIQUID,
      1,
      8000,
      false,
    );
    expect(soh).toBeCloseTo(0.981, 3);
  });

  it("declines monotonically with age", () => {
    const y3 = stateOfHealth(REFERENCE_VEHICLE, REFERENCE_PROFILE_LIQUID, 3, 24000, false);
    const y6 = stateOfHealth(REFERENCE_VEHICLE, REFERENCE_PROFILE_LIQUID, 6, 48000, false);
    expect(y6).toBeLessThan(y3);
  });

  it("approaches but never breaches the floor at high age/mileage", () => {
    const soh = stateOfHealth(
      REFERENCE_VEHICLE,
      REFERENCE_PROFILE_LIQUID,
      40,
      400000,
      true,
    );
    // Asymptotic approach to the 75% floor (SPEC §5.2): just above, never below.
    expect(soh).toBeGreaterThanOrEqual(0.75);
    expect(soh).toBeLessThan(0.76);
  });

  it("clamps exactly to the floor for a degenerate profile", () => {
    // A profile whose year-1 loss meets/exceeds the available headroom yields
    // k = Infinity, so SoH snaps to the floor immediately.
    const degenerate = { ...REFERENCE_PROFILE_LIQUID, annual_pct_base: 40 };
    const soh = stateOfHealth(REFERENCE_VEHICLE, degenerate, 2, 20000, false);
    expect(soh).toBe(0.75);
  });

  it("heavy fast-charging degrades faster than gentle use", () => {
    const gentle = stateOfHealth(REFERENCE_VEHICLE, REFERENCE_PROFILE_LIQUID, 5, 40000, false);
    const heavy = stateOfHealth(REFERENCE_VEHICLE, REFERENCE_PROFILE_LIQUID, 5, 40000, true);
    expect(heavy).toBeLessThan(gentle);
  });

  it("an air-cooled PTC pack ages faster than a liquid-cooled one at equal age/mileage", () => {
    const liquid = stateOfHealth(REFERENCE_VEHICLE, REFERENCE_PROFILE_LIQUID, 5, 40000, false);
    const air = stateOfHealth(REFERENCE_VEHICLE_PTC, REFERENCE_PROFILE_AIR, 5, 40000, false);
    expect(air).toBeLessThan(liquid);
  });
});
