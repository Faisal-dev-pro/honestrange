# Simulink validation fixtures

SPEC §5.5 requires `powerDraw` to be validated at 30/50/70 mph × −5/10/20 °C
against reference values **exported from the author's validated Simulink model**,
with CI failing if the error exceeds the regression gates. SPEC §11 requires
that the validation error shown on `/methodology` be the *actual* CI fixture
result, and that no claim ship unless literally true on deploy day.

## Status: REAL — v26 Simscape export, 2026-07-29

`power_draw.csv` holds **real reference values** exported from the author's
ANL-validated Simscape Tesla Model 3 LR AWD model (`AE_TeslaM3_LMDI`, v26),
not the engine's own output. The export script (`honestrange_grid_export.m` /
`honestrange_grid_export_resume.m`) ran the model at the nine specified grid
points and wrote steady-state BMS-level power at 10 Hz.

The fixture test (`fixtures.test.ts`) compares the HonestRange engine against
these Simulink values with the **HVAC term removed** and **aux normalised**
(see comparison semantics below).

## Comparison semantics

The v26 Simscape model has **no cabin-HVAC model** and **no battery thermal
model**. Every CSV row therefore has `hvac_w = 0`, and ambient temperature
enters only through air density (C_rl × ρ(T)/1.225). The fixture test strips
the engine's HVAC component and normalises aux to the Simulink level (690 W
vs the engine's 320 W):

    engine_comparable = engine.aero + engine.rolling + engine.drivetrain + 690

This isolates the road-load + drivetrain physics for comparison. HVAC is
validated separately from measured ANL heater channels — see
`fixtures/anl_d3/hvac_findings.md`.

## Reference vehicle

The fixture is keyed to `REFERENCE_VEHICLE_MODEL3_LR` in
`lib/physics/__tests__/_reference.ts` — a 2020 Tesla Model 3 LR AWD matching
the ANL test vehicle (mass 1847 kg, payload 81 kg = 1928 kg test mass,
gear ratio 9.04, PTC heater confirmed by dyno data).

## Related validations

`fixtures/anl_d3/` holds a separate, independent validation against real
Argonne National Laboratory dynamometer data (not a Simulink export) —
7 clean steady-65 mph points for the same Tesla, plus Nissan Leaf e+ and
Chevrolet Bolt EV at 65 mph. See `fixtures/anl_d3/README.md`.
