// Physical & modelling constants for the HonestRange engine.
// SPEC §11 (non-negotiable): EVERY constant carries a source comment, and
// /methodology lists them all. If you add a constant, add its provenance here.

/** Standard gravitational acceleration, m/s².
 *  Source: CODATA/ISO 80000 standard value g₀ = 9.80665 m/s². */
export const G = 9.80665;

/** Sea-level standard atmospheric pressure, Pa.
 *  Source: ISO 2533 Standard Atmosphere, P₀ = 101325 Pa. */
export const SEA_LEVEL_PRESSURE_PA = 101325;

/** Specific gas constant for dry air, J/(kg·K).
 *  Source: R_specific = R/M_air = 8.31446 / 0.0289652 = 287.05 J/(kg·K)
 *  (CIPM-2007 dry-air molar mass). We model at sea level; altitude deferred. */
export const R_SPECIFIC_AIR = 287.05;

/** Celsius→Kelvin offset. Source: SI definition (0 °C = 273.15 K). */
export const KELVIN_OFFSET = 273.15;

/** Rain rolling-resistance multiplier applied to P_roll.
 *  Source: SPEC §5.1 modelling assumption (wet-road Crr uplift ≈ 10%).
 *  PROVISIONAL — pending author review against wet-road coastdown data. */
export const RAIN_ROLLING_MULTIPLIER = 1.1;

// --- HVAC (cabin heating) model. SPEC §5.1. -------------------------------
// PTC heating demand ≈ clamp((16 − T)·180 W, 0, 4000) plus a constant base aux.
// Originally SPEC-defined modelling assumptions; now checked against measured
// ANL D3 climate-cell heater channels for three vehicles — see
// fixtures/anl_d3/hvac_findings.md. In short: the ramp+cap are supported by the
// Bolt EV's PTC coolant heater (measured 2635-3659 W at −0.3…−5.4 °C vs
// modelled 2929-3858 W); on the Tesla Model 3 the term runs ~2× the measured
// cabin heater but total energy still matches — i.e. it acts as an EFFECTIVE
// cold-weather penalty absorbing unmodelled cold losses (battery conditioning,
// cold tyres/drivetrain). Values retained; interpretation documented. No
// hot-weather cooling term exists (known gap: ~1 kW measured A/C at 40 °C).

/** Cabin heating set-point reference used by the demand ramp, °C. Source: SPEC §5.1. */
export const HVAC_SETPOINT_C = 16;

/** PTC heater watts per °C below the set-point.
 *  Source: SPEC §5.1; consistent with measured Bolt EV coolant-heater draw
 *  (ANL D3) — see fixtures/anl_d3/hvac_findings.md, incl. the effective-term
 *  caveat for efficient-cabin cars like the Model 3. */
export const PTC_WATTS_PER_DEG = 180;

/** PTC heater electrical ceiling, W.
 *  Source: SPEC §5.1; consistent with the Leaf e+ PTC measured at 3844 W at
 *  −13 °C and the Bolt at 3659 W at −5.4 °C (ANL D3). */
export const PTC_MAX_W = 4000;

/** Constant base auxiliary load (lights, pumps, electronics), W.
 *  Source: SPEC §5.1 modelling assumption; same order as ANL-measured aux
 *  (Bolt 12V system ~300 W via Hioki; Tesla M3 AWD ~690 W incl. DCDC + idle
 *  front motor). PROVISIONAL — a per-vehicle value would be better. */
export const BASE_AUX_W = 320;

/** Heat-pump heating draw as a fraction of PTC demand, for ambient > −5 °C.
 *  Source: SPEC §5.1 (heat pump ≈ 45% of PTC demand above −5 °C). ANL D3 check:
 *  the Leaf e+ hybrid heat-pump system measured 1612 W at 0.25 °C vs 1276 W
 *  modelled (~21% under) — one vehicle, one temperature; annotated, not refit.
 *  See fixtures/anl_d3/hvac_findings.md. */
export const HEAT_PUMP_FRACTION = 0.45;

/** Ambient below which a heat pump loses its advantage and approaches resistive
 *  performance, °C. Source: SPEC §5.1 qualifier ("above −5 °C"); the collapse to
 *  ~PTC performance below this point is a PROVISIONAL modelling assumption. */
export const HEAT_PUMP_FLOOR_C = -5;

/** Preheat multiplier on HVAC draw when the cabin was conditioned on charge.
 *  Source: SPEC §5.1 ("preheated journeys halve the first-30-minute HVAC draw").
 *  In the steady-state powerDraw() this halves the HVAC term; the journey
 *  integrator applies it only to the first PREHEAT_WINDOW_MIN of a trip. */
export const PREHEAT_HVAC_MULTIPLIER = 0.5;

/** Window over which the preheat benefit applies within a journey, minutes.
 *  Source: SPEC §5.1 ("first-30-minute"). */
export const PREHEAT_WINDOW_MIN = 30;

// --- Degradation model. SPEC §5.2. ----------------------------------------

/** Age/mileage blend weight on the AGE term (mileage gets 1 − this).
 *  Source: SPEC §5.2 ("Blend age and mileage, weight 70/30"). */
export const DEGRADATION_AGE_WEIGHT = 0.7;

/** Reference annual mileage used to convert an odometer reading into an
 *  equivalent age for the mileage term, miles/year.
 *  Source: UK DfT National Travel Survey — average car ≈ 7,400 mi/yr; rounded to
 *  8,000 as a PROVISIONAL modelling constant pending author review. */
export const REFERENCE_ANNUAL_MILES = 8000;

// --- Journey simulation. SPEC §5.3. ---------------------------------------

/** Hard SoC floor that triggers inserting a rapid charge, fraction.
 *  Source: SPEC §5.3 ("if SoC would fall below 10%"). */
export const JOURNEY_SOC_FLOOR = 0.1;

/** Rapid-charge window: charge from this SoC to CHARGE_TO_SOC.
 *  Source: SPEC §5.3 ("20→80%"). */
export const CHARGE_FROM_SOC = 0.2;
export const CHARGE_TO_SOC = 0.8;

/** Flat de-rate applied to dc_max_kw to approximate the real DC taper.
 *  Source: SPEC §5.3 ("dc_max_kw × 0.75"). PROVISIONAL — replace with per-vehicle
 *  charge curves when available. */
export const DC_CURVE_DERATE = 0.75;

// --- Cost model. SPEC §5.4. -----------------------------------------------

/** eVED pay-per-mile rate from tax year 2028/29, pence per mile.
 *  Source: SPEC §5.4 / §1 ("the 3p/mile eVED from April 2028"). */
export const EVED_PENCE_PER_MILE = 3;

/** Standard VED for a zero-emission car, £/year.
 *  Source: From 1 April 2025 EVs pay the standard rate of VED, £195/yr
 *  (HM Treasury Autumn Statement 2022 / VED reform). PROVISIONAL — refresh each
 *  tax year; first-year and expensive-car supplement handled separately later. */
export const VED_STANDARD_GBP = 195;

/** Petrol energy density used by the comparator, litres consumed per mile at a
 *  given mpg: litres = miles / (mpg × KM... ) — see cost.ts. Litres per UK gallon.
 *  Source: 1 imperial gallon = 4.54609 litres (UK Weights & Measures Act). */
export const LITRES_PER_UK_GALLON = 4.54609;

/** Default petrol economy for the comparator, miles per UK gallon.
 *  Source: SPEC §5.4 ("user-selectable mpg (default 40)"). */
export const DEFAULT_PETROL_MPG = 40;

/**
 * Representative mixed-use driving condition used to derive a single annual
 * efficiency for the running-cost estimate (SPEC §5.4 gives no per-trip context,
 * so cost uses one blended operating point).
 * Source: PROVISIONAL modelling assumption — ~38 mph average blends UK urban +
 * A-road use; 10 °C ≈ UK annual mean; unladen but for a nominal driver.
 * Refine (or replace with a duty-cycle weighting) after author review.
 */
export const COST_REPRESENTATIVE = {
  speed_mph: 38,
  ambient_c: 10,
  rain: false,
  payload_kg: 80,
  preheated: false,
} as const;

/** Miles per metre, for unit conversion. Source: 1 mile = 1609.344 m (int'l mile). */
export const METRES_PER_MILE = 1609.344;

/** m/s per mph. Source: derived — 1609.344 m / 3600 s. */
export const MS_PER_MPH = METRES_PER_MILE / 3600;
