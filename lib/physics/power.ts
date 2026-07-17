// Core steady-state power model. SPEC §5.1.
// PURE: inputs → PowerBreakdown, nothing else.

import {
  BASE_AUX_W,
  G,
  HEAT_PUMP_FLOOR_C,
  HEAT_PUMP_FRACTION,
  HVAC_SETPOINT_C,
  KELVIN_OFFSET,
  MS_PER_MPH,
  PREHEAT_HVAC_MULTIPLIER,
  PTC_MAX_W,
  PTC_WATTS_PER_DEG,
  R_SPECIFIC_AIR,
  RAIN_ROLLING_MULTIPLIER,
  SEA_LEVEL_PRESSURE_PA,
} from "./constants";
import type { DriveConditions, PowerBreakdown, VehicleParams } from "./types";

/**
 * Air density from the ideal gas law at sea level, kg/m³.
 * rho = P / (R_specific · T),  T in kelvin.
 * At 20 °C this yields ≈ 1.204 kg/m³ (matches ISA sea-level density).
 */
export function airDensity(ambient_c: number): number {
  return SEA_LEVEL_PRESSURE_PA / (R_SPECIFIC_AIR * (ambient_c + KELVIN_OFFSET));
}

/**
 * Cabin heating demand in watts (electrical), excluding the constant base aux.
 * PTC: clamp((16 − T)·180, 0, 4000).
 * Heat pump: 45% of that PTC demand above −5 °C; below −5 °C it approaches
 * resistive (PTC) performance (see HEAT_PUMP_FLOOR_C provenance).
 */
export function hvacHeatingWatts(
  heater_type: VehicleParams["heater_type"],
  ambient_c: number,
  preheated: boolean,
): number {
  const ptcDemand = Math.min(
    Math.max((HVAC_SETPOINT_C - ambient_c) * PTC_WATTS_PER_DEG, 0),
    PTC_MAX_W,
  );

  let watts: number;
  if (heater_type === "heat_pump" && ambient_c > HEAT_PUMP_FLOOR_C) {
    watts = ptcDemand * HEAT_PUMP_FRACTION;
  } else {
    // PTC, or a heat pump operating at/below its efficiency floor.
    watts = ptcDemand;
  }

  // Steady-state preheat benefit; the journey integrator scopes this to the
  // first PREHEAT_WINDOW_MIN of a trip (SPEC §5.1).
  if (preheated) watts *= PREHEAT_HVAC_MULTIPLIER;

  return watts;
}

/**
 * Steady-state longitudinal power model (SPEC §5.1).
 *
 *   P_aero       = 0.5 · rho(T) · Cd · A · v³
 *   P_roll       = Crr · m_total · g · v         (× 1.1 in rain)
 *   P_drivetrain = (P_aero + P_roll) · (1/eta_dt − 1)
 *   P_hvac, P_aux per the HVAC model
 *   mi_per_kwh   = v_mph / (P_total / 1000)
 *
 * v is metres/second internally; speeds arrive in mph.
 */
export function powerDraw(
  v: VehicleParams,
  c: DriveConditions,
): PowerBreakdown {
  const speed_ms = c.speed_mph * MS_PER_MPH;
  const rho = airDensity(c.ambient_c);
  const massTotal = v.mass_kg + c.payload_kg;

  const aero =
    0.5 * rho * v.drag_cd * v.frontal_area_m2 * speed_ms * speed_ms * speed_ms;

  const rollBase = v.rolling_crr * massTotal * G * speed_ms;
  const rolling = c.rain ? rollBase * RAIN_ROLLING_MULTIPLIER : rollBase;

  // Drivetrain conversion losses on the tractive power at the wheels.
  const drivetrain = (aero + rolling) * (1 / v.drivetrain_eff - 1);

  const hvac = hvacHeatingWatts(v.heater_type, c.ambient_c, c.preheated);
  const aux = BASE_AUX_W;

  const total = aero + rolling + drivetrain + hvac + aux;

  // mi_per_kwh = (miles/hour) / kW = miles / kWh. Zero at standstill.
  const mi_per_kwh = total > 0 ? c.speed_mph / (total / 1000) : 0;

  return { aero, rolling, drivetrain, hvac, aux, total, mi_per_kwh };
}

/**
 * Convenience: efficiency (mi/kWh) at given conditions. Thin wrapper the
 * higher-level models share so there is one efficiency definition.
 */
export function efficiencyMiPerKwh(
  v: VehicleParams,
  c: DriveConditions,
): number {
  return powerDraw(v, c).mi_per_kwh;
}
