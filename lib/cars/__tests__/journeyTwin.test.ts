import { describe, expect, it } from "vitest";
import {
  REFERENCE_TARIFFS,
  REFERENCE_VEHICLE,
} from "@/lib/physics/__tests__/_reference";
import { deriveJourney, type JourneyTwinInput } from "../journeyTwin";

const base: JourneyTwinInput = {
  origin: "Leeds",
  destination: "York",
  distance_mi: 25,
  road: "a_road",
  monthKey: "jan",
  startSoc: 0.9,
  occupants: 1,
  preheated: false,
};

describe("deriveJourney (journey twin)", () => {
  it("a short trip on a near-full battery needs no stop and arrives with charge left", () => {
    const out = deriveJourney(REFERENCE_VEHICLE, 1, REFERENCE_TARIFFS, base);
    expect(out.result.feasible).toBe(true);
    expect(out.result.stops).toHaveLength(0);
    expect(out.arrivalSoc).toBeGreaterThan(0.5);
    expect(out.verdict).toMatch(/no charging stop needed/i);
  });

  it("uses the month's mean temperature", () => {
    const jan = deriveJourney(REFERENCE_VEHICLE, 1, REFERENCE_TARIFFS, base);
    const jul = deriveJourney(REFERENCE_VEHICLE, 1, REFERENCE_TARIFFS, {
      ...base,
      monthKey: "jul",
    });
    expect(jan.ambient_c).toBeLessThan(jul.ambient_c);
    // Warmer month → less HVAC energy → more charge left on arrival.
    expect(jul.arrivalSoc).toBeGreaterThan(jan.arrivalSoc);
  });

  it("a long trip on a low battery triggers a coverable charging stop", () => {
    const out = deriveJourney(REFERENCE_VEHICLE, 1, REFERENCE_TARIFFS, {
      ...base,
      distance_mi: 110,
      road: "motorway",
      startSoc: 0.35,
    });
    expect(out.result.feasible).toBe(true);
    expect(out.result.stops.length).toBeGreaterThanOrEqual(1);
    expect(out.verdict).toMatch(/charging/i);
  });

  it("flags a single leg too long for one rapid stop as infeasible", () => {
    const out = deriveJourney(REFERENCE_VEHICLE, 1, REFERENCE_TARIFFS, {
      ...base,
      distance_mi: 180,
      road: "motorway",
      startSoc: 0.4,
    });
    expect(out.result.feasible).toBe(false);
    expect(out.verdict).toMatch(/can't be done in a single/i);
  });

  it("prices door-to-door energy cheaper on home off-peak than public rapid", () => {
    const out = deriveJourney(REFERENCE_VEHICLE, 1, REFERENCE_TARIFFS, base);
    expect(out.homeOffpeakCost).toBeGreaterThan(0);
    expect(out.publicRapidCost).toBeGreaterThan(out.homeOffpeakCost!);
  });
});
