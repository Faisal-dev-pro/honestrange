// Seed data: the full 15-vehicle launch list (SPEC §8) plus the degradation
// profiles and tariffs they depend on.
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
    heater_type: "heat_pump", // confirmed by ANL D3 cabin-heater channel data
    mass_kg: 1756,
    drag_cd: 0.313, // EPA coastdown-derived (CdA=0.710 m²)
    frontal_area_m2: 2.27,
    rolling_crr: 0.00714, // EPA coastdown-derived (A=135.0 N, m_test=1928 kg)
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

  // --- SPEC §8 items 6–15: the remaining launch vehicles. Same provisional
  // status as the first five — every coefficient below is a best-effort figure
  // pending author review (SPEC §8/§11).
  {
    slug: "mg-zs-ev-44-2019",
    make: "MG",
    model: "ZS EV",
    variant: "44.5 kWh",
    year_from: 2019,
    year_to: 2021,
    battery_gross_kwh: 44.5,
    battery_usable_kwh: 42.5,
    chemistry: "NMC",
    thermal_mgmt: "liquid",
    heater_type: "ptc",
    mass_kg: 1532,
    drag_cd: 0.31, // small SUV
    frontal_area_m2: 2.5,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 6.6,
    dc_max_kw: 76,
    wltp_miles: 163,
    tow_rated: false,
    typical_used_price_gbp: 12000,
  },
  {
    slug: "mg5-ev-lr-61-2021",
    make: "MG",
    model: "MG5 EV",
    variant: "Long Range 61 kWh",
    year_from: 2021,
    year_to: 2023,
    battery_gross_kwh: 61,
    battery_usable_kwh: 57.4,
    chemistry: "NMC",
    thermal_mgmt: "liquid",
    heater_type: "ptc",
    mass_kg: 1620,
    drag_cd: 0.26, // estate body, low drag
    frontal_area_m2: 2.4,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 11,
    dc_max_kw: 87,
    wltp_miles: 250,
    tow_rated: false,
    typical_used_price_gbp: 15000,
  },
  {
    slug: "vw-id3-pro-58-2020",
    make: "Volkswagen",
    model: "ID.3",
    variant: "Pro 58 kWh",
    year_from: 2020,
    year_to: 2024,
    battery_gross_kwh: 62,
    battery_usable_kwh: 58,
    chemistry: "NMC",
    thermal_mgmt: "liquid",
    heater_type: "ptc", // heat pump was a factory option — review per trim
    mass_kg: 1794,
    drag_cd: 0.267,
    frontal_area_m2: 2.36,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 11,
    dc_max_kw: 100,
    wltp_miles: 260,
    tow_rated: true, // 750 kg braked (EU spec) — review
    typical_used_price_gbp: 17000,
  },
  {
    slug: "tesla-model-3-srplus-2019",
    make: "Tesla",
    model: "Model 3",
    variant: "Standard Range Plus",
    year_from: 2019,
    year_to: 2023,
    battery_gross_kwh: 55,
    battery_usable_kwh: 52.5,
    chemistry: "LFP", // LFP from 2021; earlier cars are NCA — review by build year
    thermal_mgmt: "liquid",
    heater_type: "heat_pump", // heat pump from 2021; earlier PTC — review
    mass_kg: 1645,
    drag_cd: 0.23,
    frontal_area_m2: 2.22,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 11,
    dc_max_kw: 170,
    wltp_miles: 267,
    tow_rated: true, // 910 kg braked (EU spec) — review
    typical_used_price_gbp: 20000,
  },
  {
    slug: "tesla-model-3-lr-2019",
    make: "Tesla",
    model: "Model 3",
    variant: "Long Range",
    year_from: 2019,
    year_to: 2023,
    battery_gross_kwh: 79,
    battery_usable_kwh: 75,
    chemistry: "NCA",
    thermal_mgmt: "liquid",
    heater_type: "heat_pump", // heat pump from 2021; earlier PTC — review
    mass_kg: 1847,
    drag_cd: 0.23,
    frontal_area_m2: 2.22,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 11,
    dc_max_kw: 250,
    wltp_miles: 360,
    tow_rated: true, // 910 kg braked (EU spec) — review
    typical_used_price_gbp: 24000,
  },
  {
    slug: "bmw-i3-42-2018",
    make: "BMW",
    model: "i3",
    variant: "42.2 kWh (120 Ah)",
    year_from: 2018,
    year_to: 2022,
    battery_gross_kwh: 42.2,
    battery_usable_kwh: 37.9,
    chemistry: "NMC",
    thermal_mgmt: "liquid", // refrigerant-based pack cooling
    heater_type: "heat_pump",
    mass_kg: 1345, // carbon-fibre body — notably light
    drag_cd: 0.29,
    frontal_area_m2: 2.38,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 11,
    dc_max_kw: 50,
    wltp_miles: 188,
    tow_rated: false,
    typical_used_price_gbp: 16000,
  },
  {
    slug: "peugeot-e208-50-2019",
    make: "Peugeot",
    model: "e-208",
    variant: "50 kWh",
    year_from: 2019,
    year_to: 2023,
    battery_gross_kwh: 50,
    battery_usable_kwh: 45,
    chemistry: "NMC",
    thermal_mgmt: "liquid",
    heater_type: "heat_pump",
    mass_kg: 1530,
    drag_cd: 0.29,
    frontal_area_m2: 2.16,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 7.4,
    dc_max_kw: 100,
    wltp_miles: 217,
    tow_rated: false,
    typical_used_price_gbp: 13500,
  },
  {
    slug: "vauxhall-corsa-e-50-2020",
    make: "Vauxhall",
    model: "Corsa-e",
    variant: "50 kWh",
    year_from: 2020,
    year_to: 2023,
    battery_gross_kwh: 50,
    battery_usable_kwh: 45,
    chemistry: "NMC",
    thermal_mgmt: "liquid",
    heater_type: "heat_pump",
    mass_kg: 1530, // shares the e-CMP platform with the e-208
    drag_cd: 0.29,
    frontal_area_m2: 2.15,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 7.4,
    dc_max_kw: 100,
    wltp_miles: 222,
    tow_rated: false,
    typical_used_price_gbp: 13000,
  },
  {
    slug: "vw-e-golf-36-2017",
    make: "Volkswagen",
    model: "e-Golf",
    variant: "35.8 kWh",
    year_from: 2017,
    year_to: 2020,
    battery_gross_kwh: 35.8,
    battery_usable_kwh: 32,
    chemistry: "NMC",
    thermal_mgmt: "liquid",
    heater_type: "ptc", // heat pump was optional — review per trim
    mass_kg: 1615,
    drag_cd: 0.27,
    frontal_area_m2: 2.19,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 7.2,
    dc_max_kw: 40,
    wltp_miles: 144,
    tow_rated: false,
    typical_used_price_gbp: 10000,
  },
  {
    slug: "kia-soul-ev-64-2020",
    make: "Kia",
    model: "Soul EV",
    variant: "64 kWh",
    year_from: 2020,
    year_to: 2023,
    battery_gross_kwh: 64,
    battery_usable_kwh: 64,
    chemistry: "NMC",
    thermal_mgmt: "liquid",
    heater_type: "heat_pump",
    mass_kg: 1682,
    drag_cd: 0.31, // boxy body
    frontal_area_m2: 2.56,
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 7.2,
    dc_max_kw: 77,
    wltp_miles: 280,
    tow_rated: false,
    typical_used_price_gbp: 18000,
  },

  // --- Additional vehicles: BYD and Dacia, added to cover trending search
  // demand. Same provisional status — every coefficient below is best-effort
  // from manufacturer specs and public data, pending author review.
  {
    slug: "byd-dolphin-60-2023",
    make: "BYD",
    model: "Dolphin",
    variant: "60.4 kWh Comfort/Design",
    year_from: 2023,
    year_to: null,
    battery_gross_kwh: 62,
    battery_usable_kwh: 60.4,
    chemistry: "LFP",
    thermal_mgmt: "liquid",
    heater_type: "heat_pump",
    mass_kg: 1733,
    drag_cd: 0.301,
    frontal_area_m2: 2.28, // estimated from width 1770mm × height 1570mm × 0.82
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 11,
    dc_max_kw: 88,
    wltp_miles: 265, // 427 km WLTP
    tow_rated: false,
    typical_used_price_gbp: 18000,
  },
  {
    slug: "byd-atto3-60-2022",
    make: "BYD",
    model: "Atto 3",
    variant: "60.5 kWh",
    year_from: 2022,
    year_to: null,
    battery_gross_kwh: 62,
    battery_usable_kwh: 60.5,
    chemistry: "LFP",
    thermal_mgmt: "liquid",
    heater_type: "heat_pump",
    mass_kg: 1825,
    drag_cd: 0.31, // compact SUV body — review
    frontal_area_m2: 2.48, // estimated from width 1875mm × height 1615mm × 0.82
    rolling_crr: 0.009,
    drivetrain_eff: 0.9,
    regen_eff: 0.65,
    onboard_ac_kw: 11,
    dc_max_kw: 89,
    wltp_miles: 261, // 420 km WLTP
    tow_rated: false,
    typical_used_price_gbp: 19000,
  },
  {
    slug: "dacia-spring-25-2024",
    make: "Dacia",
    model: "Spring",
    variant: "Electric 45 (25 kWh)",
    year_from: 2024,
    year_to: null,
    battery_gross_kwh: 26.8,
    battery_usable_kwh: 25,
    chemistry: "LFP", // 2024 facelift uses LFP
    thermal_mgmt: "air", // no active liquid battery cooling — review
    heater_type: "ptc",
    mass_kg: 1009,
    drag_cd: 0.33, // tall, blunt city car shape — review
    frontal_area_m2: 2.02, // estimated from width 1583mm × height 1519mm × 0.84
    rolling_crr: 0.01, // small 14-inch wheels, economy tyres
    drivetrain_eff: 0.89,
    regen_eff: 0.6, // limited regen on budget drivetrain — review
    onboard_ac_kw: 6.6,
    dc_max_kw: 34,
    wltp_miles: 140, // 225 km WLTP
    tow_rated: false,
    typical_used_price_gbp: 9000,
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
  // Source: Geotab 2024 fleet study (22,700 vehicles, 21 models); 1.9% is
  // conservative vs their 1.5% AC-only median to account for mixed charging.
  // Fast-charge figure 3.0% matches Geotab's DC-heavy cohort. Floor 75% is a
  // modelling assumption.
  {
    chemistry: "NMC",
    thermal_mgmt: "liquid",
    annual_pct_base: 1.9,
    annual_pct_fastcharge: 3.0,
    floor_pct: 75,
    source:
      "PROVISIONAL — approx. from Geotab EV battery degradation dataset (liquid-cooled avg ~1.6–2.3%/yr); pending author review",
  },
  // Source: Geotab 2024 + Nissan Leaf-specific fleet studies showing 3–4% annual
  // loss without active thermal management. Floor 70% reflects observed Leaf
  // packs at 8+ years.
  {
    chemistry: "NMC",
    thermal_mgmt: "air",
    annual_pct_base: 3.3,
    annual_pct_fastcharge: 4.6,
    floor_pct: 70,
    source:
      "PROVISIONAL — approx. from Nissan Leaf fleet telemetry studies (air-cooled, warmer-climate skew); pending author review",
  },
  // LFP (Tesla Model 3 SR+ from 2021). LFP chemistry tolerates full charging and
  // cycling better than NMC/NCA, so calendar loss is lower and the floor higher.
  {
    chemistry: "LFP",
    thermal_mgmt: "liquid",
    annual_pct_base: 1.5,
    annual_pct_fastcharge: 2.2,
    floor_pct: 80,
    source:
      "PROVISIONAL — approx. from LFP pack fleet data (slower calendar fade than NMC); pending author review",
  },
  // NCA (Tesla Model 3 Long Range). Behaves close to liquid-cooled NMC.
  {
    chemistry: "NCA",
    thermal_mgmt: "liquid",
    annual_pct_base: 1.8,
    annual_pct_fastcharge: 2.9,
    floor_pct: 75,
    source:
      "PROVISIONAL — approx. from Tesla fleet degradation reports (liquid-cooled NCA); pending author review",
  },
  // LFP + air-cooled (Dacia Spring). Higher degradation than liquid-cooled LFP
  // due to lack of active thermal management, but LFP chemistry still more
  // resilient than air-cooled NMC (Leaf).
  {
    chemistry: "LFP",
    thermal_mgmt: "air",
    annual_pct_base: 2.0,
    annual_pct_fastcharge: 3.2,
    floor_pct: 75,
    source:
      "PROVISIONAL — estimated from LFP air-cooled packs (higher than liquid-cooled LFP, lower than air-cooled NMC); pending author review",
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

export interface QuestionSeed {
  slug: string;
  question: string;
  short_answer: string; // one honest sentence
  body_md: string; // full answer (markdown)
  category: "charging" | "winter" | "cost" | "practical";
  funnel: "tariff" | "installer" | "battery_check" | "none";
}

// F5: 20 "real life, real answers" pages (SPEC §3/§5/§8). Answers are honest and
// physics-led. Where a number would be personal (your car, your miles, your
// tariff) we point to the model pages rather than assert a single figure —
// consistent with §11 (no untrue claim ships) and the "engine is the only source
// of numbers" rule. All bodies link to /methodology.
export const QUESTIONS: QuestionSeed[] = [
  {
    slug: "how-much-does-it-cost-to-charge-an-electric-car-at-home",
    question: "How much does it cost to charge an electric car at home?",
    short_answer:
      "On a cheap overnight EV tariff, a full charge of a typical 60 kWh car costs a few pounds — far less than the standard rate.",
    body_md:
      "The honest answer is: it depends almost entirely on your tariff. Charging is priced per kWh, so the cost of a full charge is roughly your usable battery size multiplied by your unit rate.\n\nOn a dedicated overnight **EV off-peak** rate, home charging is the cheapest energy most households buy. On the **standard** price-cap rate it costs several times more per mile, and **public rapid** charging can cost around ten times the off-peak rate for the same energy.\n\nWe don't quote a single headline figure here because it would be wrong for most people. Open any [car page](/cars) and enter your annual mileage and charging situation — the physics model computes your actual monthly cost, and shows the [2028 pay-per-mile road tax](/2028-mileage-tax) impact too. Every figure is explained on the [methodology page](/methodology).",
    category: "cost",
    funnel: "tariff",
  },
  {
    slug: "how-much-range-do-you-lose-in-an-ev-in-winter",
    question: "How much range do you lose in an EV in winter?",
    short_answer:
      "Expect a meaningful winter hit — cold air, cabin heating and denser air all cost energy — but a heat pump softens it.",
    body_md:
      "Winter range loss is real and physical, not a fault. Three things stack up in the cold: the cabin **heater** draws power the battery would otherwise spend on miles; **air is denser** when it's cold, so aerodynamic drag rises; and the battery itself is less willing when cold.\n\nOur model computes each of these separately. A resistive **PTC** heater can pull several kilowatts in a hard frost; a **heat pump** typically does the same job for well under half the energy above about −5 °C, which is why heat-pump cars lose less in winter.\n\nRather than a single scary percentage, every [car page](/cars) shows a *winter* range card and a range-vs-temperature curve for that exact model, adjusted for its battery health. See [how we work it out](/methodology).",
    category: "winter",
    funnel: "none",
  },
  {
    slug: "can-i-charge-an-electric-car-without-a-driveway",
    question: "Can I charge an electric car without a driveway?",
    short_answer:
      "Yes, but your running cost depends heavily on whether you can reach any off-street or lamppost charging rather than only rapids.",
    body_md:
      "You can absolutely run an EV without a driveway — plenty of people do. The catch is cost. The cheap overnight rates that make EVs so cheap to run need a home connection.\n\nIf you can reach **on-street** or **workplace** AC charging, you'll pay more than a driveway but far less than relying on rapids. If your only realistic option is **public rapid** charging, an EV can still work for you, but the per-mile energy cost climbs sharply — enough that the savings versus petrol narrow a lot.\n\nSet your charging situation to *on-street* or *no home charging* on any [car page](/cars) to see the honest cost for your situation. If you want to check whether your street could get a charger, that's what our installer enquiry is for.",
    category: "charging",
    funnel: "installer",
  },
  {
    slug: "is-a-used-nissan-leaf-battery-still-any-good",
    question: "Is a used Nissan Leaf battery still any good?",
    short_answer:
      "Early Leafs are air-cooled, so they degrade faster than liquid-cooled rivals — check the state of health before you buy.",
    body_md:
      "The Nissan Leaf is the honest cautionary tale of used EVs. It has **no active battery cooling**, so its pack ages faster than liquid-cooled cars of the same age and mileage — especially if it's been rapid-charged a lot or lived somewhere warm.\n\nThat doesn't make a used Leaf a bad buy. It makes state of health the number that matters.\n\n## What state of health means on a Leaf\n\nState of health (SOH) is the percentage of original battery capacity the pack still holds. A brand-new 40 kWh Leaf has 100% SOH. After five to six years and 40,000 miles, a typical air-cooled Leaf sits somewhere between **78% and 88%** SOH, depending on climate, charging habits, and luck.\n\nOn the Leaf's dashboard, SOH shows as **capacity bars** — twelve when new. Losing a bar usually means the battery has dropped below roughly 85%. Losing two bars (below about 78%) is common on older 24 kWh and 30 kWh models. If the car you're looking at still has 10 or more bars, the battery is in reasonable shape for its age.\n\n## How much range does a degraded Leaf actually give you?\n\nA 40 kWh Leaf at 85% SOH has roughly 34 kWh of usable energy left. In mild weather at urban speeds, that's about **120 to 130 miles**. In winter with the heater running, expect **85 to 100 miles**. On the motorway in winter, it could drop to **70 to 80 miles**.\n\nThose numbers are still perfectly usable for a daily commuter — the average UK car journey is under 30 miles. But they're a long way from the 168-mile WLTP figure Nissan quoted when the car was new. Check the [real vs WLTP range gap data](/data/real-vs-wltp-range-gap) to see how much the gap varies across models.\n\n## What to check before buying a used Leaf\n\n**Battery bars**: count them on the dashboard. 10+ bars is good. 9 bars is acceptable if the price reflects it. 8 or fewer means significant degradation.\n\n**Rapid charging history**: frequent DC rapid charging heats an air-cooled pack with no way to cool it down. A Leaf that's been hammered on rapids will have lost more capacity than one charged slowly at home overnight.\n\n**Climate**: a Leaf that spent its life in Scotland will typically have a healthier battery than one from the south of England, simply because heat accelerates degradation in air-cooled packs.\n\n**LeafSpy app**: for a more precise reading than the dashboard bars, the LeafSpy app (with a cheap OBD2 Bluetooth dongle) shows exact SOH percentage, individual cell voltages, and temperature history. It costs about £5 and is the single best investment before buying a used Leaf.\n\n## Is it still worth buying one?\n\nAt **£6,000 to £9,000** for a 40 kWh model, a used Leaf is one of the cheapest ways into electric driving. Running costs on an off-peak tariff are roughly 2p per mile. Insurance is cheap. Reliability is excellent — there's very little to go wrong mechanically.\n\nIf your daily driving is under 50 miles and you can charge at home, a used Leaf with decent battery health is hard to beat on value. Just don't expect it to do long motorway trips comfortably — that's not what it's for. For longer-range options at similar prices, see the [best used EVs under £15,000](/guides/best-used-evs-under-15k).\n\nOur model estimates a Leaf's remaining capacity from its age and mileage using a degradation profile calibrated for air-cooled packs, and shows the resulting real range. Open the [Leaf 40 kWh page](/cars/nissan-leaf-40-2018) or the [Leaf e+ 62 kWh page](/cars/nissan-leaf-eplus-62-2019) and set the age and odometer to the car you're looking at.",
    category: "practical",
    funnel: "battery_check",
  },
  {
    slug: "how-far-can-an-electric-car-really-go-on-the-motorway",
    question: "How far can an electric car really go on the motorway?",
    short_answer:
      "Less than the WLTP badge — motorway speeds raise aerodynamic drag sharply, so real motorway range is often well below the headline.",
    body_md:
      "Motorway range is where WLTP flatters EVs the most. Aerodynamic drag rises with the **cube of speed**, so going from 50 to 70 mph roughly doubles the aero power the car has to supply. That energy comes straight out of your range.\n\nOur model computes motorway range from each car's drag coefficient, frontal area and mass — not from a lab cycle. That's why every [car page](/cars) has a dedicated *motorway* range card at 70 mph, separate from the gentler mild figure.\n\nAdd a cold month on top and the winter-motorway number is lower still. The [methodology page](/methodology) shows the exact aerodynamic equation we use.",
    category: "practical",
    funnel: "none",
  },
  {
    slug: "how-long-does-it-take-to-rapid-charge-from-20-to-80-percent",
    question: "How long does it take to rapid-charge from 20% to 80%?",
    short_answer:
      "Roughly the battery energy added divided by the car's real DC charging speed — bigger, faster-charging cars do it in well under an hour.",
    body_md:
      "Rapid charging is quoted 20→80% because that's the fast part of the curve; beyond 80% the car deliberately slows to protect the battery.\n\nThe time is essentially the energy you're adding divided by the car's real DC power. A car that pulls a genuine 75 kW will add a 40 kWh top-up faster than one limited to 46 kW. Our journey model approximates the DC curve as a flat fraction of each car's peak rate — deliberately conservative rather than quoting the optimistic peak.\n\nUse the **journey twin** on any [car page](/cars) to see how many charging stops a specific trip needs and roughly how long they'd take. The approximation is described on the [methodology page](/methodology).",
    category: "charging",
    funnel: "none",
  },
  {
    slug: "is-an-electric-car-cheaper-than-petrol-in-the-uk",
    question: "Is an electric car cheaper than petrol in the UK?",
    short_answer:
      "Usually yes if you charge at home off-peak, often only marginally if you rely on public rapids — the tariff decides it.",
    body_md:
      "There's no single yes/no. For running cost, the deciding factor is where you charge.\n\nCharging at home on an **off-peak EV tariff**, an EV is dramatically cheaper per mile than a 40 mpg petrol car. On the **standard** electricity rate the gap narrows. Relying only on **public rapid** charging, an EV can end up barely cheaper — and we'll tell you so plainly.\n\nFrom the 2028/29 tax year a **3p/mile** road charge is expected to apply to EVs, which we include as an option. Every [car page](/cars) computes your monthly cost now and from 2028 against a petrol comparator, and gives an honest verdict — including \"this may not save you money\" when that's what the numbers say.",
    category: "cost",
    funnel: "tariff",
  },
  {
    slug: "what-is-the-3p-per-mile-ev-road-tax-coming-in-2028",
    question: "What is the 3p-per-mile EV road tax coming in 2028?",
    short_answer:
      "From the 2028/29 tax year EVs are expected to pay a per-mile charge on top of standard VED — our cost model lets you see its impact.",
    body_md:
      "As more of the fleet goes electric, fuel-duty revenue falls, and the Government has signalled a **per-mile charge for electric cars** from the 2028/29 tax year, reported at around **3p per mile**, alongside the standard rate of VED that EVs already pay.\n\nWhat that means for you depends on your mileage: at 8,000 miles a year, 3p/mile is about £240 a year; at 15,000 miles it's £450. Our cost model adds this as a toggle so you can see the before-and-after.\n\nEvery [car page](/cars) shows a \"from 2028\" cost alongside today's cost. There's also a dedicated [2028 mileage-tax explainer](/2028-mileage-tax). Figures update as policy is confirmed — see [methodology](/methodology).",
    category: "cost",
    funnel: "none",
  },
  {
    slug: "do-heat-pumps-in-evs-actually-save-range",
    question: "Do heat pumps in EVs actually save range?",
    short_answer:
      "Yes — above roughly −5 °C a heat pump does the cabin heating for less than half the energy of a resistive heater, so it protects winter range.",
    body_md:
      "A resistive **PTC** heater turns electricity into heat one-for-one, and in a hard frost it can draw several kilowatts — energy that would otherwise be range. A **heat pump** moves heat rather than making it, so above about −5 °C it delivers the same cabin warmth for well under half the electrical draw.\n\nOur model treats the two heater types differently, which is why a heat-pump car shows a smaller winter range drop than an otherwise-identical PTC car. Below about −5 °C the heat pump's advantage fades toward resistive levels, and we model that too.\n\nCheck the winter range card and temperature curve on each [car page](/cars) — heat-pump cars hold up visibly better in the cold. The exact HVAC model is on the [methodology page](/methodology).",
    category: "winter",
    funnel: "none",
  },
  {
    slug: "how-much-battery-degradation-is-normal-after-5-years",
    question: "How much battery degradation is normal after 5 years?",
    short_answer:
      "A few percent a year is typical for liquid-cooled packs and rather more for air-cooled ones — but it slows down as the pack ages.",
    body_md:
      "Battery degradation isn't linear — packs lose most in the early years and then settle onto a slow decline toward a floor. Liquid-cooled cars typically lose a couple of percent a year; air-cooled cars like the early Leaf lose noticeably more, especially with heavy rapid charging.\n\nOur model uses an **exponential-approach** curve calibrated per chemistry and cooling type, blended from the car's age and mileage. It never pretends a pack falls off a cliff, and it never assumes zero loss either.\n\nSet the exact age and odometer on any [car page](/cars) to see the estimated state of health and what it does to real range. Before buying, a battery health check confirms the actual figure for that specific car. Sources are listed on the [methodology page](/methodology).",
    category: "practical",
    funnel: "battery_check",
  },
  {
    slug: "can-an-electric-car-tow-a-caravan",
    question: "Can an electric car tow a caravan?",
    short_answer:
      "Some can, but towing roughly halves range — the extra mass and, above all, the caravan's drag cost a lot of energy.",
    body_md:
      "Towing is the hardest thing you can ask of an EV's range. A caravan adds mass, but the bigger penalty is **aerodynamic drag**: a big box behind the car dramatically raises the drag the motor must overcome, and drag dominates at road speed.\n\nAs a rule of thumb, expect towing to cut range by something like a half, and to slow rapid charging stops into your journey planning. Only tow-rated cars should do it at all.\n\nOur journey twin lets you add the effect of extra load, and the [car pages](/cars) flag which models are tow-rated. If you tow regularly, the honest advice is to plan around the reduced range rather than hope — see [methodology](/methodology) for how drag is modelled.",
    category: "practical",
    funnel: "none",
  },
  {
    slug: "how-much-does-public-rapid-charging-cost",
    question: "How much does public rapid charging cost?",
    short_answer:
      "Public rapid charging is the most expensive way to fuel an EV — often close to petrol on a per-mile basis once you account for it.",
    body_md:
      "Public **rapid** and ultra-rapid chargers trade convenience for cost. Per kWh they're typically the dearest energy an EV owner buys — many times the price of an overnight home rate.\n\nThat matters most if rapids are your *main* source of charge rather than an occasional top-up on a long trip. Someone charging almost entirely on rapids may find an EV only marginally cheaper to run than petrol, and our cost model will say so.\n\nSet your charging situation to *no home charging* on any [car page](/cars) to price your miles on rapid rates, and use the journey twin to see the cost of a specific trip's charging stops. Rates are provisional and refreshed periodically — see [methodology](/methodology).",
    category: "charging",
    funnel: "tariff",
  },
  {
    slug: "whats-the-cheapest-way-to-charge-an-ev-overnight",
    question: "What's the cheapest way to charge an EV overnight?",
    short_answer:
      "A dedicated off-peak EV tariff with a home charger is by far the cheapest — it's what makes EVs cheap to run.",
    body_md:
      "The cheapest miles come from a **home charger on an off-peak EV tariff**, which gives you several hours of very low-rate electricity overnight — timed to charge the car while you sleep.\n\nThe savings are large enough that, for higher-mileage drivers, a home charger and the right tariff can pay back quickly versus standard-rate or public charging. This is the single biggest lever on EV running cost — bigger than which car you buy.\n\nEvery [car page](/cars) lets you compare *home off-peak*, *public AC* and *public rapid* so you can see the difference for your mileage. If you're weighing up a home charger, our installer enquiry can help. How each rate feeds the cost model is on the [methodology page](/methodology).",
    category: "cost",
    funnel: "tariff",
  },
  {
    slug: "will-cold-weather-stop-my-ev-charging",
    question: "Will cold weather stop my EV charging?",
    short_answer:
      "No, but a cold battery charges more slowly on rapids until it warms up — preconditioning helps.",
    body_md:
      "Cold weather won't stop your EV charging, but it can slow **rapid** charging. A cold battery limits how fast it will accept DC power, so a winter rapid stop can take longer than the same stop in summer until the pack warms.\n\nMany cars **precondition** the battery on the way to a planned rapid charger, warming it so it charges at full speed. Home AC charging is barely affected by the cold — it's slow enough that battery temperature isn't the limit.\n\nOur journey twin lets you pick the month so cold-weather energy use is reflected in the estimate. It models the energy and range effects of cold; per-car cold charging curves are a planned refinement noted on the [methodology page](/methodology).",
    category: "winter",
    funnel: "none",
  },
  {
    slug: "will-an-ev-cover-my-commute-and-school-run",
    question: "Will an EV cover my commute and the school run?",
    short_answer:
      "Almost certainly — everyday mixed-distance driving is exactly where EVs are most comfortable, even in winter.",
    body_md:
      "Short, repeated journeys are an EV's easiest job. A commute plus a school run is usually a small fraction of even a degraded car's real range, so you'd typically charge every few days, not daily.\n\nThe thing to check isn't whether it *can* do the miles — it's your **charging** situation and your **winter** margin. A driveway makes the daily cost trivial; relying on rapids changes the sums.\n\nOn any [car page](/cars), set your annual mileage and see the mild and winter range against what you actually drive. If you want a description of your week turned into numbers, the advisor (coming soon) will do exactly that using this same model. See [methodology](/methodology).",
    category: "practical",
    funnel: "none",
  },
  {
    slug: "is-it-worth-preheating-your-ev-in-winter",
    question: "Is it worth preheating your EV in winter?",
    short_answer:
      "Yes — warming the cabin while still plugged in spends grid energy instead of range, and it's most valuable on short cold trips.",
    body_md:
      "**Preconditioning** — warming the cabin (and often the battery) while the car is still on charge — means the heavy initial heating load comes from the grid rather than from your battery. On a short winter trip, where heating is a big share of the energy, that noticeably protects range.\n\nOur model halves the cabin-heating draw for the first part of a preheated journey, which is why the journey twin has a *preheated* option. On a long motorway run the benefit is proportionally smaller, because heating is a smaller share of the total.\n\nTry the journey twin on any [car page](/cars) with a cold month, toggling preheat on and off to see the difference. The preheat assumption is documented on the [methodology page](/methodology).",
    category: "winter",
    funnel: "none",
  },
  {
    slug: "how-much-does-it-cost-to-run-an-ev-per-month",
    question: "How much does it cost to run an electric car per month?",
    short_answer:
      "Most home-charging drivers pay around £30 to £70 a month in electricity plus £16 in VED, far less than the £150+ a typical petrol car costs in fuel alone.",
    body_md:
      "## What makes up the monthly cost?\n\nRunning an electric car each month comes down to three things: **electricity**, **road tax** (VED), and from April 2028 a new **per-mile charge** (eVED at 3p/mile). There is no fuel duty on electricity, no emissions surcharge, and servicing costs are lower because EVs have fewer moving parts.\n\n### 1. Electricity (the biggest variable)\n\nHow much you pay for energy depends almost entirely on *where* you charge. At 8,000 miles a year (the UK average), here is what a typical mid-range EV averaging 3.5 mi/kWh costs per month under different scenarios:\n\n| Charging method | Pence per kWh | Monthly electricity cost |\n|---|---|---|\n| Home off-peak (EV tariff) | ~7p | ~£13 |\n| Home standard (price-cap rate) | ~24.5p | ~£47 |\n| Public AC (slow/destination) | ~45p | ~£86 |\n| Public rapid DC | ~79p | ~£150 |\n\nFor comparison, a 40 mpg petrol car doing the same mileage costs roughly **£140 a month** in fuel at 145p per litre.\n\n### 2. Road tax (VED)\n\nSince April 2025, zero-emission cars pay the standard VED rate of **£195 a year (about £16 a month)**. Previously EVs were exempt, so this is new.\n\n### 3. The 2028 mileage charge (eVED)\n\nFrom April 2028 an additional **3p per mile** applies to electric cars. At 8,000 miles a year that adds roughly **£20 a month**. Our [eVED explainer](/2028-mileage-tax) covers the detail.\n\n## Realistic monthly totals by car\n\nEvery EV has different efficiency. A small, light car like the Dacia Spring gets more miles from each kWh than a heavy SUV. Here are approximate monthly costs at 8,000 miles a year on a home off-peak EV tariff (7p/kWh), including VED but before the 2028 eVED:\n\n| Car | Efficiency (mi/kWh) | Monthly electricity | Monthly VED | Monthly total |\n|---|---|---|---|---|\n| [Dacia Spring](/cars/dacia-spring-25-2024) | ~4.5 | ~£10 | £16 | ~£26 |\n| [Renault Zoe](/cars/renault-zoe-ze50-2019) | ~4.0 | ~£12 | £16 | ~£28 |\n| [Nissan Leaf 40 kWh](/cars/nissan-leaf-40-2018) | ~3.8 | ~£12 | £16 | ~£28 |\n| [MG ZS EV](/cars/mg-zs-ev-51-2022) | ~3.3 | ~£14 | £16 | ~£30 |\n| [VW ID.3](/cars/vw-id3-58-2020) | ~3.6 | ~£13 | £16 | ~£29 |\n| [Tesla Model 3 SR+](/cars/tesla-model-3-srplus-2019) | ~3.7 | ~£13 | £16 | ~£29 |\n| [Tesla Model 3 LR](/cars/tesla-model-3-lr-2019) | ~3.5 | ~£13 | £16 | ~£29 |\n| [Hyundai Kona Electric](/cars/hyundai-kona-39-2019) | ~3.8 | ~£12 | £16 | ~£28 |\n\n*These figures use our physics model at 38 mph average speed, 10 degrees C. Actual costs vary with speed, temperature, payload and battery health. Click any car to see your personalised monthly cost.*\n\nOn a standard price-cap tariff (24.5p/kWh), the electricity portion roughly triples; on public rapids it can match or exceed petrol.\n\n## How does this compare to petrol?\n\nA 40 mpg petrol car at 8,000 miles a year costs roughly **£140 a month in fuel alone**, before road tax. Even adding VED and the future eVED charge, most home-charging EV drivers pay under half that. The gap narrows if you rely on public rapid chargers. Our [EV vs petrol cost guide](/guides/ev-vs-petrol-cost-uk) and [TCO comparison tool](/compare) let you model this side by side.\n\n## What about insurance, servicing and tyres?\n\n- **Insurance**: EV premiums vary widely by model. Some small EVs sit in groups as low as 8 to 12, while performance models reach group 48 to 50. See our [EV insurance guide](/guides/ev-insurance-costs-uk) for every model's group.\n- **Servicing**: No oil changes, no clutch, no exhaust. Budget roughly **£100 to £200 a year** for brake fluid, cabin filter, tyre rotation and a check-up.\n- **Tyres**: EV-rated tyres cost roughly the same as standard tyres but may wear faster on heavier cars. Budget around **£400 to £600 every 20,000 to 25,000 miles**.\n\n## How to cut your monthly EV costs\n\n1. **Switch to an off-peak EV tariff** like Octopus Go, Intelligent Go, or OVO Charge Anytime. Overnight rates of 7p/kWh or less cut your electricity bill by 60 to 70% compared with the standard rate. See our [EV tariffs compared guide](/guides/ev-tariffs-compared).\n2. **Charge at home whenever possible**. Even a standard-rate home charge is cheaper than any public network.\n3. **Precondition while plugged in**. Heating the cabin on mains power instead of battery can save 5 to 10% of winter range, which means less energy per mile.\n4. **Drive smoothly at moderate speeds**. Motorway driving at 70 mph uses roughly 30 to 40% more energy than 40 mph town driving.\n5. **Check whether you qualify for a home charger grant**. The OZEV grant covers up to £350 off installation. See our [EV grants guide](/guides/ev-grants-uk).\n\n## Get your personalised figure\n\nThe numbers above are representative. Your actual monthly cost depends on your car, your mileage, your tariff, and whether you have a heat pump or PTC heater. Enter your details on any [car page](/cars) and the physics model calculates your monthly cost to the penny, with a petrol comparator and an honest verdict on whether the EV saves you money. Every assumption is documented on the [methodology page](/methodology).",
    category: "cost",
    funnel: "tariff",
  },
  {
    slug: "do-you-need-a-home-charger-installed",
    question: "Do you need a home charger installed for an EV?",
    short_answer:
      "You don't strictly need one, but a home charger plus an off-peak tariff is what makes an EV genuinely cheap to run.",
    body_md:
      "You can technically charge from a normal socket, but it's slow and not intended for daily use. A proper **home charger** (typically 7 kW) charges most cars fully overnight and unlocks the cheap **off-peak tariffs** that make EVs so cheap per mile.\n\nWithout off-street parking, installation may not be straightforward — which is exactly the situation where public charging costs change the running-cost picture. It's worth checking your options before you buy.\n\nSee how much the charging choice matters by switching between *driveway*, *on-street* and *no home charging* on any [car page](/cars). If you'd like to find out whether your home can get a charger, use the installer enquiry. Costs feed straight into the [methodology](/methodology) model.",
    category: "charging",
    funnel: "installer",
  },
  {
    slug: "how-accurate-is-wltp-range",
    question: "How accurate is the WLTP range figure?",
    short_answer:
      "WLTP is a standardised lab cycle, not a promise — real range is usually lower, especially on the motorway and in winter.",
    body_md:
      "WLTP is a **laboratory test cycle**. It's useful for comparing cars on a level playing field, but it's run at gentle average speeds and mild temperatures, so it flatters real-world range — most at motorway speed and in the cold.\n\nRather than discount WLTP by a flat percentage, we don't use it to compute range at all. Our model works from each car's **physics** — drag, mass, efficiency, heater type, battery health — to estimate range at real speeds and temperatures.\n\nThat's why the [car pages](/cars) show separate mild, winter and motorway numbers instead of one badge figure. WLTP is shown only for reference. The full method is on the [methodology page](/methodology).",
    category: "practical",
    funnel: "none",
  },
  {
    slug: "should-i-buy-an-ev-if-i-can-only-charge-in-public",
    question: "Should I buy an EV if I can only charge in public?",
    short_answer:
      "Maybe not on cost alone — without home charging the running-cost advantage shrinks, and we'll tell you honestly when it doesn't add up.",
    body_md:
      "This is the case where we're most likely to say **an EV might not save you money**. The big EV savings come from cheap home charging; lean entirely on public rapids and your per-mile energy cost can approach petrol, before the convenience trade-offs.\n\nThat doesn't automatically mean \"don't\" — you might value the drive, the quiet, or local air quality. But you should go in with honest numbers, not a brochure figure.\n\nSet *no home charging* on any [car page](/cars) to see the real monthly cost against petrol, verdict included. If the sums don't work, the site will say so — that's the whole point of it. Method and sources: [methodology](/methodology).",
    category: "cost",
    funnel: "none",
  },
];
