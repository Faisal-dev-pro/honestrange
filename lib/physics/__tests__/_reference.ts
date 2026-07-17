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
