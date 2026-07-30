import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { powerDraw } from "../power";
import { REFERENCE_VEHICLE_MODEL3_LR } from "./_reference";

// SPEC §5.5 grid validation: engine (minus HVAC) vs the author's ANL-validated
// Simscape/Simulink Tesla Model 3 LR AWD model (v26), exported 2026-07-29.
//
// Comparison semantics — the Simulink model has NO cabin HVAC and NO battery
// thermal model, so hvac_w = 0 in every CSV row. To compare apples-to-apples
// we evaluate powerDraw() normally, then strip the engine's HVAC term and
// normalise to the Simulink aux level (690 W vs the engine's 320 W):
//
//   engine_comparable = engine.aero + engine.rolling + engine.drivetrain + 690
//
// This isolates the road-load + drivetrain physics comparison. The aux
// difference (370 W) reflects the Simulink measuring actual parasitic loads
// (DCDC + idle front motor, ANL WP3+WP7) that the engine's simplified constant
// doesn't capture — a real model gap, but not the physics being validated here.
//
// Vehicle: payload_kg = 81 (test mass 1928 = 1847 curb + 81 ballast).

const SIMULINK_AUX_W = 690;

interface SimFixtureRow {
  speed_mph: number;
  ambient_c: number;
  rain: boolean;
  payload_kg: number;
  preheated: boolean;
  aero_w: number;
  rolling_w: number;
  drivetrain_w: number;
  hvac_w: number;
  aux_w: number;
  total_w: number;
  mi_per_kwh: number;
}

function loadSimulinkFixture(): SimFixtureRow[] {
  const path = join(process.cwd(), "fixtures", "simulink", "power_draw.csv");
  const text = readFileSync(path, "utf8");
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith("#"));
  const header = lines[0].split(",").map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cells = line.split(",").map((c) => c.trim());
    const row: Record<string, number | boolean> = {};
    header.forEach((key, i) => {
      const v = cells[i];
      row[key] = v === "true" ? true : v === "false" ? false : Number(v);
    });
    return row as unknown as SimFixtureRow;
  });
}

function pctError(actual: number, expected: number): number {
  return (Math.abs(actual - expected) / Math.abs(expected)) * 100;
}

describe("Simulink grid validation (SPEC §5.5)", () => {
  const rows = loadSimulinkFixture();

  it("covers the specified 3×3 operating grid (9 points)", () => {
    expect(rows.length).toBe(9);
    const speeds = new Set(rows.map((r) => r.speed_mph));
    const temps = new Set(rows.map((r) => r.ambient_c));
    expect([...speeds].sort((a, b) => a - b)).toEqual([30, 50, 70]);
    expect([...temps].sort((a, b) => a - b)).toEqual([-5, 10, 20]);
  });

  it("CSV provenance is REAL (not PROVISIONAL)", () => {
    const path = join(process.cwd(), "fixtures", "simulink", "power_draw.csv");
    const header = readFileSync(path, "utf8").split("\n")[0];
    expect(header).toContain("REAL");
    expect(header).not.toContain("PROVISIONAL");
  });

  // Per-point HVAC-excluded comparison.
  for (const row of loadSimulinkFixture()) {
    const label = `${row.speed_mph} mph, ${row.ambient_c} °C`;
    it(`road-load + drivetrain error < 6% at ${label}`, () => {
      const bd = powerDraw(REFERENCE_VEHICLE_MODEL3_LR, {
        speed_mph: row.speed_mph,
        ambient_c: row.ambient_c,
        rain: row.rain,
        payload_kg: row.payload_kg,
        preheated: row.preheated,
      });

      // Engine comparable: strip HVAC, normalise aux to Simulink level.
      const engineComparable = bd.aero + bd.rolling + bd.drivetrain + SIMULINK_AUX_W;
      const err = pctError(engineComparable, row.total_w);
      expect(err).toBeLessThan(6);
    });
  }

  it("mean error stays below 4%", () => {
    const errs = loadSimulinkFixture().map((row) => {
      const bd = powerDraw(REFERENCE_VEHICLE_MODEL3_LR, {
        speed_mph: row.speed_mph,
        ambient_c: row.ambient_c,
        rain: row.rain,
        payload_kg: row.payload_kg,
        preheated: row.preheated,
      });
      const engineComparable = bd.aero + bd.rolling + bd.drivetrain + SIMULINK_AUX_W;
      return pctError(engineComparable, row.total_w);
    });
    const avg = errs.reduce((a, b) => a + b, 0) / errs.length;
    expect(avg).toBeLessThanOrEqual(4);
  });
});
