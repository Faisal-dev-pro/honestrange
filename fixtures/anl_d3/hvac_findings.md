# HVAC model vs measured ANL climate-cell data

**Date:** 18 July 2026 · **Data:** ANL D3 test summaries (public domain) for the
2020 Tesla Model 3 LR AWD, 2019 Nissan Leaf e+, and 2020 Chevrolet Bolt EV.
All figures below are from steady-65mph "SSS depletion" segments: channel energy
(Wh) ÷ segment duration (distance ÷ 65 mph) = average electrical watts. The ANL
instrumentation measures the cabin-heater and A/C-compressor circuits directly.

The engine models cabin heating as `clamp((16 − T)·180, 0, 4000)` W for a PTC
(resistive) heater, ×0.45 for a heat pump above −5 °C. Until now every one of
those coefficients was labelled *"provisional, pending HVAC dyno data."* This is
that data.

## Measured vs modelled

| Vehicle (heater) | Ambient °C | Measured heater W | Measured A/C W | Model (ptc) W | Model (hp) W |
|---|---|---|---|---|---|
| Bolt EV (PTC coolant heater) | −5.43 | 3659 | 0 | 3858 | 3858 |
| Bolt EV | −4.63 | 2923 | 0 | 3714 | 1671 |
| Bolt EV | −0.27 | 2635 | 0 | 2929 | 1318 |
| Bolt EV | 26.90 | 0 | 0 | 0 | 0 |
| Tesla M3 LR (PTC air heater) | −10.10 | 2023 | ~0 | 4000 | 4000 |
| Tesla M3 LR | −4.91 | 1602 | ~0 | 3765 | 1694 |
| Tesla M3 LR | −1.58 | 1586 | 0 | 3164 | 1424 |
| Tesla M3 LR | 0.32 | 1529 | ~0 | 2822 | 1270 |
| Leaf e+ (heat pump + PTC assist) | 0.25 | 144 (PTC) | 1468 (compressor heating) | 2835 | 1276 |
| Leaf e+ | −12.96 | 3844 (PTC) | 0 | 4000 | 4000 |
| Bolt EV (cooling) | 39.74 | 0 | 1014 | 0 | 0 |

## Findings — stated plainly

**1. The PTC ramp and cap are supported by the Bolt, the one true
PTC-coolant-heater car here.** Measured 2635–3659 W across −0.3…−5.4 °C vs
modelled 2929–3858 W — the model runs 5–21% high on the heater channel, with the
right shape and the right order of magnitude. The 4000 W cap is consistent with
the Leaf's PTC hitting 3844 W at −13 °C. These constants are no longer bare
assumptions; their provenance comments now cite this data.

**2. The Tesla's measured cabin heater is roughly HALF the model's PTC term —
and yet total energy matches within 1–6%.** (See `model3_lr_65mph.csv`.) The
inescapable reading: in the engine's simple structure, the HVAC term is doing
double duty as an *effective cold-weather penalty*, absorbing real cold losses
the engine does not model separately (battery-conditioning draw, cold-tyre
rolling resistance, cold drivetrain). Fitting the ramp down to the Tesla's
heater channel alone would make the HVAC term more "correct" and the *total* —
the number users actually see — significantly worse. We therefore keep the
coefficients and document the lumped interpretation, rather than pretending the
term is a pure cabin-heater model.

**3. The heat-pump fraction (0.45) runs ~20% below the Leaf's measured hybrid
heating draw.** At 0.25 °C the Leaf drew 1612 W total (1468 W compressor +
144 W PTC assist) vs 1276 W modelled. One vehicle, one temperature — not enough
to refit, enough to annotate. Note the ANL Leaf e+ (US SL Plus trim) has the
hybrid heat-pump system; UK trims vary, and the catalogue currently keys this
car as `ptc`, which in practice fits its measured *totals* better (see README §Leaf
— the discrepancy is dominated by aero params, not the heater).

**4. The engine has NO hot-weather cooling term, and the data shows one.** The
Bolt's A/C compressor drew a steady ~1014 W at 39.7 °C (solar-loaded cell);
Tesla ~7 W-equivalent trickle at 26 °C. Below ~27 °C ambient the omission is
negligible; in a UK heatwave (30 °C+) the engine will under-predict consumption
by roughly 3–5% at motorway speed. Logged as a known gap — a `cooling` term is a
candidate for a future constants revision, sourced from these channels.

## What changed because of this

- `lib/physics/constants.ts` — provenance comments on `PTC_WATTS_PER_DEG`,
  `PTC_MAX_W`, and `HEAT_PUMP_FRACTION` upgraded from "pending HVAC dyno data"
  to citing this file, with the lumped-term caveat.
- `/methodology` constants table — same upgrade, same caveat.
- No coefficient VALUES changed. The data supports the Bolt-like PTC case,
  documents the effective-term interpretation for the Tesla case, and is one
  vehicle short of justifying a heat-pump refit.
