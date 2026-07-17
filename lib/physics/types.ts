// Physics engine types. SPEC §5.
// This module is PURE: no I/O, no randomness, no clock. See CLAUDE.md rule 1.

/**
 * Vehicle physical + electrical parameters. Mirrors a row of the `vehicles`
 * table (SPEC §4). Only the fields the engine actually reads are required here.
 */
export interface VehicleParams {
  slug: string;
  battery_usable_kwh: number;
  chemistry: string; // 'NMC' | 'LFP' | 'NCA' — used by degradation lookup
  thermal_mgmt: "liquid" | "air";
  heater_type: "heat_pump" | "ptc";
  mass_kg: number;
  drag_cd: number;
  frontal_area_m2: number;
  rolling_crr: number;
  drivetrain_eff: number; // eta_dt, 0..1
  regen_eff: number; // 0..1
  dc_max_kw: number;
}

/** Instantaneous driving conditions for a single steady-state power evaluation. */
export interface DriveConditions {
  speed_mph: number;
  ambient_c: number;
  rain: boolean; // adds rolling-resistance multiplier
  payload_kg: number; // passengers + luggage on top of kerb mass
  preheated: boolean; // cabin conditioned while still on charge
}

/**
 * Power breakdown in watts. The X-ray feature (v1.1) consumes the same shape,
 * so every component is reported separately (SPEC §5.1).
 */
export interface PowerBreakdown {
  aero: number;
  rolling: number;
  drivetrain: number;
  hvac: number;
  aux: number;
  total: number;
  /** Derived efficiency at these conditions, miles per usable kWh. */
  mi_per_kwh: number;
}

/** Degradation calibration for a chemistry/thermal class. Mirrors `degradation_profiles`. */
export interface DegradationProfile {
  chemistry: string;
  thermal_mgmt: "liquid" | "air";
  annual_pct_base: number; // year-1 %-of-capacity loss, normal use
  annual_pct_fastcharge: number; // year-1 %-of-capacity loss, heavy DC use
  floor_pct: number; // asymptotic floor, percent (e.g. 75)
  source: string; // citation shown on site
}

/** One leg of a journey (SPEC §5.3). */
export interface JourneyLeg {
  distance_mi: number;
  avg_speed_mph: number;
  ambient_c: number;
  rain: boolean;
  payload_kg: number;
  preheated: boolean;
}

/** A single point in the state-of-charge trace. */
export interface SocTracePoint {
  after_leg: number; // index of the leg just completed (-1 = start)
  soc: number; // 0..1
  event: "start" | "leg" | "charge";
}

export interface ChargingStop {
  before_leg: number; // charge inserted before completing this leg index
  soc_from: number; // 0..1
  soc_to: number; // 0..1
  energy_added_kwh: number;
  minutes: number;
}

export interface JourneyResult {
  feasible: boolean; // completes without dropping below the hard floor even with stops
  soc_trace: SocTracePoint[];
  stops: ChargingStop[];
  total_energy_kwh: number; // drive energy only (excludes energy re-added at stops)
  drive_minutes: number;
  charge_minutes: number;
  total_minutes: number;
  /** Door-to-door drive-energy cost keyed by tariff key. */
  cost_by_tariff: Record<string, number>;
}

export interface TariffRates {
  /** Domestic/charging tariffs the journey/cost models price against, pence/kWh. */
  pence_per_kwh: Record<string, number>;
  /** Petrol comparator constant, pence per litre. */
  petrol_pence_per_litre: number;
}

export interface CostResult {
  annual_miles: number;
  soh: number;
  tariff_key: string;
  mi_per_kwh: number; // representative efficiency used for the cost estimate
  // All monetary figures are MONTHLY (£), matching the model-page cost block.
  monthly_kwh: number;
  monthly_energy_gbp: number;
  monthly_ved_gbp: number;
  monthly_eved_gbp: number; // 3p/mile eVED, 0 unless includePayPerMile2028
  monthly_total_gbp: number;
  monthly_petrol_comparator_gbp: number;
  verdict_cheaper_than_petrol: boolean;
}
