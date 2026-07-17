import { describe, expect, it } from "vitest";
import { airDensity, hvacHeatingWatts, powerDraw } from "../power";
import { REFERENCE_VEHICLE, REFERENCE_VEHICLE_PTC } from "./_reference";

// These are INDEPENDENT correctness checks: expected values are computed by hand
// from the SPEC §5.1 equations (working shown in comments), not read back from the
// engine. They validate the maths itself. The fixture regression test is separate.

describe("airDensity", () => {
  it("matches the ideal-gas value at 20 °C (~1.204 kg/m³)", () => {
    // 101325 / (287.05 · 293.15) = 1.20412
    expect(airDensity(20)).toBeCloseTo(1.20412, 4);
  });

  it("is higher in cold air than warm air", () => {
    expect(airDensity(-5)).toBeGreaterThan(airDensity(20));
  });
});

describe("hvacHeatingWatts", () => {
  it("PTC ramps at 180 W/°C below the 16 °C set-point", () => {
    // (16 − 10) · 180 = 1080 W
    expect(hvacHeatingWatts("ptc", 10, false)).toBe(1080);
  });

  it("PTC clamps at 4000 W in deep cold", () => {
    // (16 − (−10)) · 180 = 4680 → clamped to 4000
    expect(hvacHeatingWatts("ptc", -10, false)).toBe(4000);
  });

  it("PTC draws nothing at/above the set-point", () => {
    expect(hvacHeatingWatts("ptc", 16, false)).toBe(0);
    expect(hvacHeatingWatts("ptc", 25, false)).toBe(0);
  });

  it("heat pump is 45% of PTC demand above −5 °C", () => {
    // 1080 · 0.45 = 486 W
    expect(hvacHeatingWatts("heat_pump", 10, false)).toBeCloseTo(486, 6);
  });

  it("heat pump falls back toward PTC at/below −5 °C", () => {
    // At −5 °C the pump advantage is gone: full PTC demand (16+5)·180 = 3780
    expect(hvacHeatingWatts("heat_pump", -5, false)).toBe(3780);
  });

  it("preheat halves the HVAC draw", () => {
    expect(hvacHeatingWatts("ptc", 10, true)).toBe(540);
  });
});

describe("powerDraw — reference vehicle at 50 mph, 10 °C", () => {
  const bd = powerDraw(REFERENCE_VEHICLE, {
    speed_mph: 50,
    ambient_c: 10,
    rain: false,
    payload_kg: 0,
    preheated: false,
  });

  // Hand-worked (see fixtures README): v = 22.352 m/s, rho(10)=1.24664
  it("aero ≈ 5168 W", () => expect(bd.aero).toBeCloseTo(5168, -1));
  it("rolling ≈ 3427 W", () => expect(bd.rolling).toBeCloseTo(3427, -1));
  it("drivetrain ≈ 955 W", () => expect(bd.drivetrain).toBeCloseTo(955, -1));
  it("hvac = 486 W (heat pump)", () => expect(bd.hvac).toBeCloseTo(486, 0));
  it("aux = 320 W", () => expect(bd.aux).toBe(320));
  it("total ≈ 10356 W", () => expect(bd.total).toBeCloseTo(10356, -2));
  it("efficiency ≈ 4.83 mi/kWh", () =>
    expect(bd.mi_per_kwh).toBeCloseTo(4.83, 1));

  it("components sum to total", () => {
    expect(bd.aero + bd.rolling + bd.drivetrain + bd.hvac + bd.aux).toBeCloseTo(
      bd.total,
      6,
    );
  });
});

describe("powerDraw — physical monotonicity", () => {
  const cond = (over: Partial<Parameters<typeof powerDraw>[1]> = {}) => ({
    speed_mph: 50,
    ambient_c: 10,
    rain: false,
    payload_kg: 0,
    preheated: false,
    ...over,
  });

  it("aero grows with the cube of speed", () => {
    const a = powerDraw(REFERENCE_VEHICLE, cond({ speed_mph: 30 })).aero;
    const b = powerDraw(REFERENCE_VEHICLE, cond({ speed_mph: 60 })).aero;
    // doubling speed → ~8× aero
    expect(b / a).toBeCloseTo(8, 1);
  });

  it("rain raises rolling resistance by 10%", () => {
    const dry = powerDraw(REFERENCE_VEHICLE, cond()).rolling;
    const wet = powerDraw(REFERENCE_VEHICLE, cond({ rain: true })).rolling;
    expect(wet / dry).toBeCloseTo(1.1, 6);
  });

  it("colder ambient costs more HVAC energy", () => {
    const mild = powerDraw(REFERENCE_VEHICLE, cond({ ambient_c: 15 })).total;
    const cold = powerDraw(REFERENCE_VEHICLE, cond({ ambient_c: -5 })).total;
    expect(cold).toBeGreaterThan(mild);
  });

  it("a PTC car uses more HVAC than a heat-pump car at the same cold temp", () => {
    const c = cond({ ambient_c: 0 });
    expect(powerDraw(REFERENCE_VEHICLE_PTC, c).hvac).toBeGreaterThan(
      powerDraw(REFERENCE_VEHICLE, c).hvac,
    );
  });

  it("standstill yields zero mi/kWh, not NaN", () => {
    const bd = powerDraw(REFERENCE_VEHICLE, cond({ speed_mph: 0 }));
    expect(bd.mi_per_kwh).toBe(0);
  });
});
