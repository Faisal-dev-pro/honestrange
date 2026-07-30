# ANL D3 real-world validation fixtures

Real dynamometer measurements from the [Argonne National Laboratory Downloadable
Dynamometer Database (D3)](https://www.anl.gov/es/downloadable-dynamometer-database)
— public domain, DOE-funded, collected under the NHTSA 2020 Vehicle Technology
Assessment. These are genuinely independent checks of the HonestRange engine —
engine vs. real lab measurement, not engine vs. itself — but each is
**single-speed (65 mph constant-cruise) at real ambient temperatures**, not the
SPEC §5.5 30/50/70 mph × −5/10/20 °C grid. They supplement, and do not replace,
`fixtures/simulink/` (which remains provisional until the author's Simulink grid
export lands — see `fixtures/simulink/README.md` and the export script there).

Extraction method (all vehicles): per-segment rows from the vehicle's ANL test
summary workbook; "SSS 65mph depletion" segments only; segment-average Test Cell
Temp as ambient; pack-level `HV Batt (500A)` Wh/mi as the measurement;
`payload_kg = 136` (SAE J1634 nominal driver + instrumentation). Segments with
corrupted average temperatures (physically impossible values from long-run
sensor averaging), missing temperatures, or solar-loaded cells (850 W/m² — the
engine has no solar-gain term) are **excluded, never corrected**. Per-file
headers list every exclusion.

See also **`hvac_findings.md`** — measured cabin-heater / A/C-compressor draw vs
the engine's HVAC model across all three vehicles, and what it changed.

| Fixture | Vehicle | Points | Engine error | Status |
|---|---|---|---|---|
| `model3_lr_65mph.csv` | 2020 Tesla Model 3 LR AWD | 7 (−10.1…+26.6 °C) | 1.0–6.2%, avg 3.1% | Validated at this speed; drove the heater_type ptc correction |
| `leaf_eplus_65mph.csv` | 2019 Nissan Leaf e+ | 3 (−13.0…+26.3 °C) | 6–13% (engine optimistic) | **Documents a bias** — catalogue aero params flagged |
| `bolt_ev_65mph.csv` | 2020 Chevrolet Bolt EV | 4 (−5.4…+26.9 °C) | 4–13%, avg 8.5% | Validation-only vehicle (never sold in UK; no catalogue row) |

## Tesla Model 3 LR AWD (`model3_lr_65mph.csv`)

VIN 5YJ3E1EB5LF618578, tested at Argonne AMTL (PI: Kevin Stutenberg). Seven
clean points from −10.1 °C to +26.6 °C. With the catalogue's original
`heater_type: "heat_pump"`: 4.7–19.2% error. With `"ptc"`: **1.0–6.2%, average
3.1%** — so `supabase/seed-data.ts` was corrected to `ptc` for both Model 3
rows, with the dyno evidence cited in a comment. The PTC Heater channel draws
resistive-level power down to −10 °C, inconsistent with heat-pump behaviour
(Tesla added the heat pump from ~2021 MY). One point (0.32 °C) sits at 6.2%,
just over the SPEC §5.5 5% aspiration — disclosed, not hidden, on
`/methodology`. Excluded rows: six corrupted-temperature segments, one 0.24 mi
non-steady "slowdown" segment, two solar-loaded 95 °F tests.

## Nissan Leaf e+ (`leaf_eplus_65mph.csv`) — a bias, honestly documented

VIN 1N4BX1CP5KC318216 (PI: Forrest Jehlik). Exact catalogue match
(`nissan-leaf-eplus-62-2019` — same nameplate, year, 62 kWh pack). Three clean
points. **The engine over-predicts this car's efficiency by 6–13%** — worst
warm (+13.3% at 26.3 °C), where HVAC plays no part, which points at the
catalogue's aero/rolling parameters (Cd 0.28 · A 2.27 = CdA 0.636 m²), not the
physics. Published independent estimates and this measured 277 Wh/mi at a warm
65 mph both suggest the real CdA is meaningfully higher. The catalogue row is
now flagged: **HonestRange currently overstates Leaf e+ motorway range by
roughly 10%**, pending re-derivation of the aero parameters from ANL coastdown
data. Per CLAUDE.md we do not hand-tune a parameter to make one point pass; the
fixture test locks the current bias band so any silent drift fails CI, and the
model page's params remain marked provisional.

The −13 °C point is a short (7.8 mi) final-deplete run on a pre-warmed pack
that outperforms the 0.25 °C point — thermally plausible for an air-cooled pack
but a weak steady-state sample; kept, with this caveat.

Heater note: the ANL test unit (US SL Plus trim) has the hybrid heat-pump
system (compressor heating 1468 W + PTC assist 144 W at 0.25 °C — see
`hvac_findings.md`). UK trims vary; the catalogue keys this car `ptc`, which
currently fits measured totals better because of the same lumped-term effect
seen on the Tesla.

## Chevrolet Bolt EV (`bolt_ev_65mph.csv`) — validation-only

VIN 1G1FY6S04L4122269 (PI: Forrest Jehlik). The Bolt was **never sold in the
UK** (the Ampera-e twin was LHD continental Europe only), so it gets no
catalogue row and no model page — it serves purely as an extra independent
engine check, keyed to `REFERENCE_VEHICLE_BOLT_ANL` whose parameters come from
the ANL coastdown itself (A/B/C → Crr 0.00755, CdA 0.7079 m²; m = 1705 kg;
audit-tier D per the author's Bolt implementation audit trail). Four clean
points, engine error 4.4–12.8%, average 8.5%. Two honest reasons for the gap:
the Bolt's coastdown has a large linear drag term (≈1.7 kW at 65 mph) that the
engine's two-term aero+rolling road load structurally cannot represent, and the
cold final-deplete segments include cold-battery losses the engine does not
model. Useful precisely because it shows where the simple model's structure
bends.

## What none of this validates

Degradation-over-time (ANL tests are single point-in-time), hot-weather A/C
load (no cooling term in the engine — see `hvac_findings.md` §4), rain, payload
sensitivity, and every speed other than 65 mph. The 30/50/70 mph × −5/10/20 °C
grid claim on `/methodology` remains **open** until the Simulink reference
export exists.
