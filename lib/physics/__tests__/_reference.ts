// Shared test data. NOT production seed data.
// The reference vehicle is a provisional Kia e-Niro-like liquid-cooled, heat-pump
// car used to exercise the engine and to key the (provisional) fixture CSV.
// See fixtures/simulink/README.md for the validation caveat.

import type {
  DegradationProfile,
  TariffRates,
  VehicleParams,
} from "../types";

export const REFERENCE_VEHICLE: VehicleParams = {
  slug: "reference-liquid-hp",
  battery_usable_kwh: 64,
  chemistry: "NMC",
  thermal_mgmt: "liquid",
  heater_type: "heat_pump",
  mass_kg: 1737,
  drag_cd: 0.29,
  frontal_area_m2: 2.56,
  rolling_crr: 0.009,
  drivetrain_eff: 0.9,
  regen_eff: 0.65,
  dc_max_kw: 77,
};

// A PTC / air-cooled reference (Leaf-like) for HVAC + degradation contrast.
export const REFERENCE_VEHICLE_PTC: VehicleParams = {
  ...REFERENCE_VEHICLE,
  slug: "reference-air-ptc",
  battery_usable_kwh: 39,
  thermal_mgmt: "air",
  heater_type: "ptc",
  mass_kg: 1580,
  dc_max_kw: 46,
};

// Real vehicle, not a fictional reference — mirrors the catalogue's
// tesla-model-3-lr-2019 row (supabase/seed-data.ts) exactly, so the ANL D3
// validation fixture (fixtures/anl_d3/) tests the engine against the actual
// spec numbers a user sees on that model page. heater_type "ptc" reflects the
// dyno-confirmed correction — see fixtures/anl_d3/README.md.
export const REFERENCE_VEHICLE_MODEL3_LR: VehicleParams = {
  slug: "tesla-model-3-lr-2019",
  battery_usable_kwh: 75,
  chemistry: "NCA",
  thermal_mgmt: "liquid",
  heater_type: "ptc",
  mass_kg: 1847,
  drag_cd: 0.23,
  frontal_area_m2: 2.22,
  rolling_crr: 0.009,
  drivetrain_eff: 0.9,
  regen_eff: 0.65,
  dc_max_kw: 250,
};

// Real vehicle — mirrors the catalogue's nissan-leaf-eplus-62-2019 row.
// Aero/rolling params re-derived from EPA coastdown target coefficients
// (A=135.0 N, B=3.18 N·s/m, C=0.435 N·s²/m², test mass 1928 kg):
// Crr = A/(m·g) = 0.00714, CdA = 2C/ρ₀ = 0.710 m² → Cd 0.313 at A=2.27 m².
// The B (linear) term (~2.7 kW at 65 mph) has no slot in the engine's two-term
// road load — same structural gap documented for the Bolt.
//
// heater_type: the Leaf e+ has a heat pump (confirmed by ANL D3 cabin-heater
// channel data — see fixtures/anl_d3/README.md). Previous versions used "ptc"
// which accidentally compensated for the missing B road-load term at mild
// ambient; correcting to "heat_pump" raises the avg error (the B-term gap is
// no longer masked) but is the physically correct model.
export const REFERENCE_VEHICLE_LEAF_EPLUS: VehicleParams = {
  slug: "nissan-leaf-eplus-62-2019",
  battery_usable_kwh: 56,
  chemistry: "NMC",
  thermal_mgmt: "air",
  heater_type: "heat_pump",
  mass_kg: 1756,
  drag_cd: 0.313,
  frontal_area_m2: 2.27,
  rolling_crr: 0.00714,
  drivetrain_eff: 0.9,
  regen_eff: 0.65,
  dc_max_kw: 100,
};

// VALIDATION-ONLY vehicle — the 2020 Chevrolet Bolt EV was never sold in the
// UK, so it has no catalogue row; it exists purely to widen the engine's
// real-data checks (fixtures/anl_d3/bolt_ev_65mph.csv). Aero/rolling params
// are derived from the ANL coastdown itself (A=126.3 N, B=2.008 N·s/m,
// C=0.4336 N·s²/m², m=1705 kg): Crr = A/(m·g) = 0.00755, CdA = 2C/ρ₀ =
// 0.7079 m² → Cd 0.2962 at A=2.39 m². The B (linear) term has no slot in the
// engine's two-term road load — a structural gap the fixture documents.
export const REFERENCE_VEHICLE_BOLT_ANL: VehicleParams = {
  slug: "anl-bolt-ev-2020",
  battery_usable_kwh: 60,
  chemistry: "NMC",
  thermal_mgmt: "liquid",
  heater_type: "ptc",
  mass_kg: 1705,
  drag_cd: 0.2962,
  frontal_area_m2: 2.39,
  rolling_crr: 0.00755,
  drivetrain_eff: 0.9,
  regen_eff: 0.65,
  dc_max_kw: 55,
};

export const REFERENCE_PROFILE_LIQUID: DegradationProfile = {
  chemistry: "NMC",
  thermal_mgmt: "liquid",
  annual_pct_base: 1.9,
  annual_pct_fastcharge: 3.0,
  floor_pct: 75,
  source: "test fixture",
};

export const REFERENCE_PROFILE_AIR: DegradationProfile = {
  chemistry: "NMC",
  thermal_mgmt: "air",
  annual_pct_base: 3.3,
  annual_pct_fastcharge: 4.6,
  floor_pct: 70,
  source: "test fixture",
};

export const REFERENCE_TARIFFS: TariffRates = {
  pence_per_kwh: {
    ev_offpeak: 7,
    standard_cap: 24.5,
    public_rapid: 79,
  },
  petrol_pence_per_litre: 145,
};
