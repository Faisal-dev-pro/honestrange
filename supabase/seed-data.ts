// M1 seed data: the first 5 launch vehicles (SPEC §8, items 1–5) plus the
// degradation profiles and tariffs they depend on.
//
// ⚠️ PROVISIONAL DATA. Every coefficient below is a best-effort figure from
// manufacturer specs and public studies, and must be reviewed by the BEV
// powertrain author before launch (SPEC §8, §11). Do not present these as
// validated numbers until that review happens.

export interface VehicleSeed {
  slug: string;
  make: string;
  model: string;
  variant: string;
  year_from: number;
  year_to: number | null;
  battery_gross_kwh: number;
  battery_usable_kwh: number;
  chemistry: string;
  thermal_mgmt: "liquid" | "air";
  heater_type: "heat_pump" | "ptc";
  mass_kg: number;
  drag_cd: number;
  frontal_area_m2: number;
  rolling_crr: number;
  drivetrain_eff: number;
  regen_eff: number;
  onboard_ac_kw: number;
  dc_max_kw: number;
  wltp_miles: number;
  tow_rated: boolean;
  typical_used_price_gbp: number;
}

// Sources (provisional): manufacturer press specs + EV Database (ev-database.org)
// for kerb mass, Cd, usable capacity, and charge rates. frontal_area_m2 estimated
// as ~0.84 × width × height where not published. rolling_crr / drivetrain_eff /
// regen_eff use engine defaults pending measured values.
export const VEHICLES: VehicleSeed[] = [
  {
    slug: "nissan-leaf-40-2018",
    make: "Nissan",
    model: "Leaf",
    variant: "40 kWh",
    year_from: 2018,
    year_to: 2022,
    battery_gross_kwh: 40,
    battery_usable_kwh: 39,
    chemistry: "NMC", // Leaf uses a manganese-rich (LMO/NMC) cathode — review
    thermal_mgmt: "air", // passive air cooling — the honest degradation story (SPEC §8)
    heater_type: "ptc", // base trims PTC; heat pump was trim-dependent — review
    mass_kg: 1580,
    drag_cd: 0.28,
    frontal_area_m2: 2.27,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 6.6,
    dc_max_kw: 46, // CHAdeMO
    wltp_miles: 168,
    tow_rated: false,
    typical_used_price_gbp: 9500,
  },
  {
    slug: "nissan-leaf-eplus-62-2019",
    make: "Nissan",
    model: "Leaf e+",
    variant: "62 kWh",
    year_from: 2019,
    year_to: 2022,
    battery_gross_kwh: 62,
    battery_usable_kwh: 56,
    chemistry: "NMC",
    thermal_mgmt: "air",
    heater_type: "ptc",
    mass_kg: 1756,
    drag_cd: 0.28,
    frontal_area_m2: 2.27,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 6.6,
    dc_max_kw: 100, // CHAdeMO
    wltp_miles: 239,
    tow_rated: false,
    typical_used_price_gbp: 14000,
  },
  {
    slug: "renault-zoe-ze50-2019",
    make: "Renault",
    model: "Zoe",
    variant: "ZE50 (52 kWh)",
    year_from: 2019,
    year_to: 2024,
    battery_gross_kwh: 52,
    battery_usable_kwh: 52,
    chemistry: "NMC",
    thermal_mgmt: "air", // Zoe has no active liquid battery cooling — review
    heater_type: "heat_pump", // R135 trims; verify per trim — review
    mass_kg: 1577,
    drag_cd: 0.29,
    frontal_area_m2: 2.3,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 22, // Zoe's notable 22 kW AC charging
    dc_max_kw: 46, // CCS optional on some trims
    wltp_miles: 245,
    tow_rated: false,
    typical_used_price_gbp: 11000,
  },
  {
    slug: "kia-e-niro-64-2019",
    make: "Kia",
    model: "e-Niro",
    variant: "64 kWh",
    year_from: 2019,
    year_to: 2022,
    battery_gross_kwh: 64,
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
    onboard_ac_kw: 7.2,
    dc_max_kw: 77,
    wltp_miles: 282,
    tow_rated: false,
    typical_used_price_gbp: 17000,
  },
  {
    slug: "hyundai-kona-electric-64-2018",
    make: "Hyundai",
    model: "Kona Electric",
    variant: "64 kWh",
    year_from: 2018,
    year_to: 2023,
    battery_gross_kwh: 64,
    battery_usable_kwh: 64,
    chemistry: "NMC",
    thermal_mgmt: "liquid",
    heater_type: "heat_pump",
    mass_kg: 1685,
    drag_cd: 0.29,
    frontal_area_m2: 2.3,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 7.2,
    dc_max_kw: 77,
    wltp_miles: 300,
    tow_rated: false,
    typical_used_price_gbp: 16000,
  },
];

export interface DegradationProfileSeed {
  chemistry: string;
  thermal_mgmt: "liquid" | "air";
  annual_pct_base: number;
  annual_pct_fastcharge: number;
  floor_pct: number;
  source: string;
}

// Provisional calibration. Air-cooled packs (early Leaf) degrade materially
// faster than liquid-cooled ones — the core "honest degradation" story (SPEC §8).
export const DEGRADATION_PROFILES: DegradationProfileSeed[] = [
  {
    chemistry: "NMC",
    thermal_mgmt: "liquid",
    annual_pct_base: 1.9,
    annual_pct_fastcharge: 3.0,
    floor_pct: 75,
    source:
      "PROVISIONAL — approx. from Geotab EV battery degradation dataset (liquid-cooled avg ~1.6–2.3%/yr); pending author review",
  },
  {
    chemistry: "NMC",
    thermal_mgmt: "air",
    annual_pct_base: 3.3,
    annual_pct_fastcharge: 4.6,
    floor_pct: 70,
    source:
      "PROVISIONAL — approx. from Nissan Leaf fleet telemetry studies (air-cooled, warmer-climate skew); pending author review",
  },
];

export interface TariffSeed {
  key: string;
  label: string;
  pence_per_kwh: number;
  source: string;
  valid_from: string; // ISO date
}

// Provisional prices for local dev/testing. Refresh quarterly (SPEC §4 note).
// NB the petrol comparator constant is stored here per SPEC §5.4; its value is in
// pence-per-LITRE (not per kWh) — the label makes that explicit.
export const TARIFFS: TariffSeed[] = [
  {
    key: "ev_offpeak",
    label: "EV off-peak (home)",
    pence_per_kwh: 7,
    source: "PROVISIONAL — typical UK EV off-peak overnight rate, mid-2026",
    valid_from: "2026-01-01",
  },
  {
    key: "standard_cap",
    label: "Standard (price-cap unit rate)",
    pence_per_kwh: 24.5,
    source: "PROVISIONAL — Ofgem price cap electricity unit rate order-of-magnitude, mid-2026",
    valid_from: "2026-01-01",
  },
  {
    key: "public_slow",
    label: "Public AC (slow/fast)",
    pence_per_kwh: 45,
    source: "PROVISIONAL — typical UK public AC pricing, mid-2026",
    valid_from: "2026-01-01",
  },
  {
    key: "public_rapid",
    label: "Public rapid/ultra-rapid DC",
    pence_per_kwh: 79,
    source: "PROVISIONAL — typical UK rapid DC pricing, mid-2026",
    valid_from: "2026-01-01",
  },
  {
    key: "petrol_per_litre",
    label: "Petrol comparator (PENCE PER LITRE, not per kWh)",
    pence_per_kwh: 145,
    source: "PROVISIONAL — UK average unleaded pump price, mid-2026",
    valid_from: "2026-01-01",
  },
];
