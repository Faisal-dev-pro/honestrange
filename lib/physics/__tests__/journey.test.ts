import { describe, expect, it } from "vitest";
import { simulateJourney } from "../journey";
import type { JourneyLeg } from "../types";
import { REFERENCE_TARIFFS, REFERENCE_VEHICLE } from "./_reference";

const leg = (over: Partial<JourneyLeg> = {}): JourneyLeg => ({
  distance_mi: 20,
  avg_speed_mph: 50,
  ambient_c: 10,
  rain: false,
  payload_kg: 0,
  preheated: false,
  ...over,
});

describe("simulateJourney", () => {
  it("a short trip on a full battery completes with no charging stop", () => {
    const r = simulateJourney(
      REFERENCE_VEHICLE,
      1,
      [leg({ distance_mi: 40 })],
      1.0,
      REFERENCE_TARIFFS,
    );
    expect(r.feasible).toBe(true);
    expect(r.stops).toHaveLength(0);
    expect(r.total_energy_kwh).toBeGreaterThan(0);
    expect(r.charge_minutes).toBe(0);
  });

  it("the SoC trace starts at the given start SoC", () => {
    const r = simulateJourney(REFERENCE_VEHICLE, 1, [leg()], 0.9, REFERENCE_TARIFFS);
    expect(r.soc_trace[0]).toMatchObject({ event: "start", soc: 0.9 });
  });

  it("inserts a rapid charge when a long trip would breach the 10% floor", () => {
    // ~260 mi starting at 30% will drop below the floor and need a top-up.
    const r = simulateJourney(
      REFERENCE_VEHICLE,
      1,
      [leg({ distance_mi: 130 }), leg({ distance_mi: 130 })],
      0.3,
      REFERENCE_TARIFFS,
    );
    expect(r.stops.length).toBeGreaterThanOrEqual(1);
    expect(r.charge_minutes).toBeGreaterThan(0);
    expect(r.stops[0].soc_to).toBeCloseTo(0.8, 6);
  });

  it("flags infeasible when a single leg exceeds a full 20→80% window", () => {
    // One enormous leg no single 0.2→0.8 charge can cover.
    const r = simulateJourney(
      REFERENCE_VEHICLE,
      1,
      [leg({ distance_mi: 400 })],
      0.5,
      REFERENCE_TARIFFS,
    );
    expect(r.feasible).toBe(false);
  });

  it("prices the drive energy at every supplied tariff", () => {
    const r = simulateJourney(REFERENCE_VEHICLE, 1, [leg()], 1.0, REFERENCE_TARIFFS);
    expect(Object.keys(r.cost_by_tariff).sort()).toEqual(
      ["ev_offpeak", "public_rapid", "standard_cap"],
    );
    // Rapid public charging is the dearest way to buy the same kWh.
    expect(r.cost_by_tariff.public_rapid).toBeGreaterThan(
      r.cost_by_tariff.ev_offpeak,
    );
  });

  it("a zero-distance leg consumes no energy and no time", () => {
    const r = simulateJourney(
      REFERENCE_VEHICLE,
      1,
      [leg({ distance_mi: 0 })],
      1.0,
      REFERENCE_TARIFFS,
    );
    expect(r.total_energy_kwh).toBe(0);
    expect(r.drive_minutes).toBe(0);
  });

  it("preheating cuts energy on a short (<30 min) leg", () => {
    const cold = { ambient_c: -5, distance_mi: 15, avg_speed_mph: 45 };
    const plain = simulateJourney(
      REFERENCE_VEHICLE,
      1,
      [leg({ ...cold, preheated: false })],
      1.0,
      REFERENCE_TARIFFS,
    );
    const warm = simulateJourney(
      REFERENCE_VEHICLE,
      1,
      [leg({ ...cold, preheated: true })],
      1.0,
      REFERENCE_TARIFFS,
    );
    expect(warm.total_energy_kwh).toBeLessThan(plain.total_energy_kwh);
  });
});
