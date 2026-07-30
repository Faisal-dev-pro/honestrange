import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { powerDraw } from "../power";
import type { VehicleParams } from "../types";
import {
  REFERENCE_VEHICLE_BOLT_ANL,
  REFERENCE_VEHICLE_LEAF_EPLUS,
  REFERENCE_VEHICLE_MODEL3_LR,
} from "./_reference";

// Real-world checks against Argonne National Laboratory D3 dynamometer data —
// genuine lab measurement, not a Simulink or engine self-export. Three vehicles,
// all at 65mph constant cruise across real ambient temperatures. See
// fixtures/anl_d3/README.md for extraction methodology, exclusions, and the
// honest status of each vehicle:
//
//   Tesla Model 3 LR  — validated at this speed (1.0-6.2% error, avg 3.1%).
//   Nissan Leaf e+    — 12.7-14.2% error, avg 13.6% (coastdown-derived aero,
//                       heat-pump heater). Error from unmodelled B road-load term.
//   Chevrolet Bolt EV — validation-only vehicle (never UK-sold), 4-13% error;
//                       exposes the unmodelled linear road-load term.
//
// These tests are REGRESSION LOCKS on the honestly-measured error bands, not
// blanket accuracy claims. Per CLAUDE.md rule 3, the figures /methodology
// states for these fixtures must be exactly what this file computes — if the
// engine or data changes and a lock trips, update the methodology copy and
// these bands together, deliberately.

interface FixtureRow {
  speed_mph: number;
  ambient_c: number;
  rain: boolean;
  payload_kg: number;
  preheated: boolean;
  measured_wh_per_mi: number;
  measured_mi_per_kwh: number;
  source_test_id: string;
  source_segment: string;
  source_distance_mi: number;
}

function loadFixture(file: string): FixtureRow[] {
  const path = join(process.cwd(), "fixtures", "anl_d3", file);
  const text = readFileSync(path, "utf8");
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith("#"));
  const header = lines[0].split(",").map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const cells = line.split(",").map((c) => c.trim());
    const row: Record<string, string | number | boolean> = {};
    header.forEach((key, i) => {
      const v = cells[i];
      if (v === "true" || v === "false") row[key] = v === "true";
      else if (!Number.isNaN(Number(v)) && v !== "") row[key] = Number(v);
      else row[key] = v;
    });
    return row as unknown as FixtureRow;
  });
}

function pctError(actual: number, expected: number): number {
  return (Math.abs(actual - expected) / Math.abs(expected)) * 100;
}

function pointErrors(vehicle: VehicleParams, rows: FixtureRow[]): number[] {
  return rows.map((row) => {
    const bd = powerDraw(vehicle, {
      speed_mph: row.speed_mph,
      ambient_c: row.ambient_c,
      rain: row.rain,
      payload_kg: row.payload_kg,
      preheated: row.preheated,
    });
    return pctError(bd.mi_per_kwh, row.measured_mi_per_kwh);
  });
}

interface VehicleCase {
  name: string;
  file: string;
  vehicle: VehicleParams;
  points: number;
  /** Per-point regression gate, % — slightly above the worst measured point. */
  maxPointPct: number;
  /** Mean-error regression lock, %. */
  maxAvgPct: number;
}

const CASES: VehicleCase[] = [
  {
    // Validated at this speed. Measured: 1.0-6.2%, avg 3.1%.
    name: "2020 Tesla Model 3 LR AWD",
    file: "model3_lr_65mph.csv",
    vehicle: REFERENCE_VEHICLE_MODEL3_LR,
    points: 7,
    maxPointPct: 10,
    maxAvgPct: 3.5,
  },
  {
    // Aero/rolling re-derived from EPA coastdown target coefficients
    // (A=135.0 N, B=3.18 N·s/m, C=0.435 N·s²/m², test mass 1928 kg).
    // heater_type corrected to "heat_pump" (confirmed by ANL D3 data).
    // Residual error dominated by the unmodelled B (linear) road-load term
    // (~2.7 kW at 65 mph) — same structural gap as the Bolt. The previous
    // "ptc" setting accidentally masked ~1.6 kW of the B-term gap at mild
    // ambient; correcting to heat_pump exposes the full structural error.
    // Measured: 12.7–14.2%, avg 13.6%.
    name: "2019 Nissan Leaf e+ (coastdown-derived — see fixtures/anl_d3/README.md)",
    file: "leaf_eplus_65mph.csv",
    vehicle: REFERENCE_VEHICLE_LEAF_EPLUS,
    points: 3,
    maxPointPct: 16,
    maxAvgPct: 15,
  },
  {
    // Validation-only vehicle (no catalogue row). Measured: 4.4-12.8%, avg 8.5%.
    name: "2020 Chevrolet Bolt EV (validation-only)",
    file: "bolt_ev_65mph.csv",
    vehicle: REFERENCE_VEHICLE_BOLT_ANL,
    points: 4,
    maxPointPct: 14,
    maxAvgPct: 9.5,
  },
];

for (const c of CASES) {
  describe(`ANL D3 @65mph — ${c.name}`, () => {
    const rows = loadFixture(c.file);

    it(`has ${c.points} clean extracted points`, () => {
      expect(rows.length).toBe(c.points);
    });

    for (const row of rows) {
      const label = `${row.ambient_c}°C (${row.source_test_id} ${row.source_segment})`;
      it(`stays inside the documented error band at ${label}`, () => {
        const [err] = pointErrors(c.vehicle, [row]);
        expect(err).toBeLessThan(c.maxPointPct);
      });
    }

    it("mean error stays inside the documented band", () => {
      const errs = pointErrors(c.vehicle, rows);
      const avg = errs.reduce((a, b) => a + b, 0) / errs.length;
      expect(avg).toBeLessThanOrEqual(c.maxAvgPct);
    });
  });
}
