import { describe, expect, it } from "vitest";
import {
  REFERENCE_PROFILE_LIQUID,
  REFERENCE_TARIFFS,
  REFERENCE_VEHICLE,
} from "@/lib/physics/__tests__/_reference";
import { defaultInput, derive } from "../derive";

const input = defaultInput(2019);

describe("derive (model-page figures)", () => {
  const model = derive(
    REFERENCE_VEHICLE,
    REFERENCE_PROFILE_LIQUID,
    REFERENCE_TARIFFS,
    input,
  );

  it("produces the three range cards plus a health figure", () => {
    expect(model.rangeCards.map((c) => c.key)).toEqual([
      "mild",
      "winter",
      "motorway",
    ]);
    expect(model.soh).toBeGreaterThan(0.75);
    expect(model.soh).toBeLessThanOrEqual(1);
  });

  it("ranks range mild > winter and motorway < mild (cold and speed both cost range)", () => {
    const byKey = Object.fromEntries(model.rangeCards.map((c) => [c.key, c.miles]));
    expect(byKey.mild).toBeGreaterThan(byKey.winter);
    expect(byKey.mild).toBeGreaterThan(byKey.motorway);
    expect(byKey.mild).toBeGreaterThan(0);
  });

  it("builds a temperature curve that rises with warmth", () => {
    const cold = model.curve[0];
    const warm = model.curve[model.curve.length - 1];
    expect(cold.ambient_c).toBeLessThan(warm.ambient_c);
    expect(warm.miles).toBeGreaterThan(cold.miles);
  });

  it("2028 costs more than now by exactly the eVED", () => {
    const eved = model.cost2028.monthly_total_gbp - model.costNow.monthly_total_gbp;
    expect(eved).toBeCloseTo(model.cost2028.monthly_eved_gbp, 6);
    expect(model.costNow.monthly_eved_gbp).toBe(0);
  });

  it("driveway charging selects the off-peak tariff", () => {
    expect(model.tariffKey).toBe("ev_offpeak");
  });
});
