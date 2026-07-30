// Hero component-zone content (design-system/MASTER.md §Content rules).
//
// CLAUDE.md rule 3: every constant shown to a visitor is IMPORTED from the engine,
// never transcribed. If a constant changes in lib/physics/constants.ts, the hero
// panel changes with it — there is no second copy to drift.
//
// The equations here are the ones actually implemented in lib/physics/power.ts and
// lib/physics/degradation.ts. Where the engine does not model something (regen), the
// zone says so rather than inventing a formula — inventing one would breach
// non-negotiables 1 and 3.

import {
  BASE_AUX_W,
  DEGRADATION_AGE_WEIGHT,
  G,
  HEAT_PUMP_FRACTION,
  HVAC_SETPOINT_C,
  PTC_MAX_W,
  PTC_WATTS_PER_DEG,
  R_SPECIFIC_AIR,
  RAIN_ROLLING_MULTIPLIER,
  REFERENCE_ANNUAL_MILES,
  SEA_LEVEL_PRESSURE_PA,
} from "@/lib/physics/constants";

export type ZoneKey =
  | "battery"
  | "motor"
  | "cabin"
  | "aero"
  | "tyres"
  | "regen";

/** Accent maps to what the energy is doing, not to decoration (MASTER.md). */
export type ZoneAccent = "energy" | "amber" | "orange" | "dim";

export interface ZoneConstant {
  symbol: string;
  value: string;
  note: string;
  /** True where the source comment in constants.ts says PROVISIONAL. */
  provisional?: boolean;
}

export interface Zone {
  key: ZoneKey;
  label: string;
  /** Plain-English claim — what this component does to your range. */
  claim: string;
  /** The equation as implemented. Empty string ⇒ not modelled. */
  equation: string;
  constants: ZoneConstant[];
  accent: ZoneAccent;
  /** Hotspot centre in SVG user units (viewBox 0 0 900 380). */
  x: number;
  y: number;
  /** Where the part travels in explode view, in SVG user units. */
  explode: { x: number; y: number };
  source: string;
  /** Set where the engine deliberately does not model this. */
  notModelled?: string;
}

/** Trim float noise without pretending to more precision than the constant has. */
const n = (v: number) => String(v);

export const ZONES: Zone[] = [
  {
    key: "battery",
    label: "Battery pack",
    claim:
      "Capacity fades with age and mileage. We model the fade, then compute range from what's left — not from the day it was new.",
    equation: "SoH = floor + (1 − floor)·e^(−k·age_eff)",
    constants: [
      {
        symbol: "age weight",
        value: n(DEGRADATION_AGE_WEIGHT),
        note: "Age/mileage blend, 70/30 (SPEC §5.2)",
      },
      {
        symbol: "mi/yr ref",
        value: `${REFERENCE_ANNUAL_MILES.toLocaleString("en-GB")} mi`,
        note: "Converts odometer to equivalent age. UK DfT NTS ≈ 7,400 mi/yr, rounded",
        provisional: true,
      },
    ],
    accent: "energy",
    x: 465,
    y: 285,
    explode: { x: 0, y: 96 },
    source: "lib/physics/degradation.ts",
  },
  {
    key: "motor",
    label: "Motor & drivetrain",
    claim:
      "Nothing converts for free. The losses between the pack and the tarmac are charged against the tractive power, not hand-waved.",
    equation: "P_drivetrain = (P_aero + P_roll)·(1/η_dt − 1)",
    constants: [
      {
        symbol: "η_dt",
        value: "per vehicle",
        note: "drivetrain_eff from the catalogue — provisional pending author review",
        provisional: true,
      },
    ],
    accent: "energy",
    x: 620,
    y: 250,
    explode: { x: 118, y: 40 },
    source: "lib/physics/power.ts",
  },
  {
    key: "cabin",
    label: "Cabin heating",
    claim:
      "This is why February hurts. Heating is a constant electrical draw that doesn't care how far you're going — so it costs you most on short, cold trips.",
    equation: `P_hvac = clamp((${HVAC_SETPOINT_C} − T)·${PTC_WATTS_PER_DEG}, 0, ${PTC_MAX_W}) W`,
    constants: [
      {
        symbol: "setpoint",
        value: `${HVAC_SETPOINT_C} °C`,
        note: "Reference for the demand ramp (SPEC §5.1)",
        provisional: true,
      },
      {
        symbol: "PTC ramp",
        value: `${PTC_WATTS_PER_DEG} W/°C`,
        note: "Resistive heater draw per °C below setpoint",
        provisional: true,
      },
      {
        symbol: "PTC ceiling",
        value: `${PTC_MAX_W.toLocaleString("en-GB")} W`,
        note: "Heater electrical ceiling",
        provisional: true,
      },
      {
        symbol: "heat pump",
        value: `×${HEAT_PUMP_FRACTION}`,
        note: "Fraction of PTC demand above −5 °C",
        provisional: true,
      },
      {
        symbol: "base aux",
        value: `${BASE_AUX_W} W`,
        note: "Lights, pumps, electronics — always on",
        provisional: true,
      },
    ],
    accent: "amber",
    x: 421,
    y: 207,
    explode: { x: -30, y: -104 },
    source: "lib/physics/power.ts",
  },
  {
    key: "aero",
    label: "Aerodynamic drag",
    claim:
      "Drag rises with the cube of speed, and cold air is denser than warm air. That's why motorway range in winter falls further than you'd expect.",
    equation: "P_aero = ½·ρ(T)·Cd·A·v³",
    constants: [
      {
        symbol: "ρ(T)",
        value: `P / (${R_SPECIFIC_AIR}·T)`,
        note: `Ideal gas law at sea level, P₀ = ${SEA_LEVEL_PRESSURE_PA.toLocaleString("en-GB")} Pa (ISO 2533)`,
      },
      {
        symbol: "R_air",
        value: `${R_SPECIFIC_AIR} J/(kg·K)`,
        note: "Specific gas constant, dry air (CIPM-2007)",
      },
      {
        symbol: "Cd·A",
        value: "per vehicle",
        note: "drag_cd × frontal_area_m2 from the catalogue — provisional",
        provisional: true,
      },
    ],
    accent: "orange",
    x: 175,
    y: 152,
    explode: { x: -128, y: -30 },
    source: "lib/physics/power.ts",
  },
  {
    key: "tyres",
    label: "Tyres & rolling resistance",
    claim:
      "Rolling resistance scales with everything you're carrying — and with the weather. Wet roads cost you before you've touched the accelerator.",
    equation: "P_roll = Crr·(m + payload)·g·v",
    constants: [
      {
        symbol: "g",
        value: `${G} m/s²`,
        note: "Standard gravity (CODATA / ISO 80000)",
      },
      {
        symbol: "rain",
        value: `×${RAIN_ROLLING_MULTIPLIER}`,
        note: "Wet-road Crr uplift ≈ 10% (SPEC §5.1)",
        provisional: true,
      },
      {
        symbol: "Crr",
        value: "per vehicle",
        note: "rolling_crr from the catalogue — provisional",
        provisional: true,
      },
    ],
    accent: "orange",
    x: 290,
    y: 302,
    explode: { x: -96, y: 84 },
    source: "lib/physics/power.ts",
  },
  {
    key: "regen",
    label: "Regenerative braking",
    claim:
      "We don't model it, so we don't credit you for it. The steady-state model holds a constant speed — there's no deceleration to recover energy from.",
    equation: "",
    constants: [
      {
        symbol: "regen_eff",
        value: "held, unused",
        note: "Stored per vehicle, reserved for the future drive-cycle model",
      },
    ],
    accent: "dim",
    x: 655,
    y: 302,
    explode: { x: 140, y: 96 },
    source: "lib/physics/journey.ts",
    notModelled:
      "Not modelled in the steady-state engine. Our numbers are conservative here: any regen you do get is upside we haven't counted.",
  },
];

/** Tailwind classes per accent — kept out of the JSX so the map stays static and
 *  Tailwind's content scanner can see every literal. */
export const ACCENT: Record<
  ZoneAccent,
  { text: string; ring: string; glow: string; dot: string; stroke: string }
> = {
  energy: {
    text: "text-hr-energy",
    ring: "border-hr-energy/50",
    glow: "shadow-[0_0_40px_-4px_rgba(20,224,160,0.45)]",
    dot: "bg-hr-energy",
    stroke: "#14E0A0",
  },
  amber: {
    text: "text-hr-amber",
    ring: "border-hr-amber/50",
    glow: "shadow-[0_0_40px_-4px_rgba(251,191,36,0.45)]",
    dot: "bg-hr-amber",
    stroke: "#FBBF24",
  },
  orange: {
    text: "text-hr-orange",
    ring: "border-hr-orange/50",
    glow: "shadow-[0_0_40px_-4px_rgba(251,146,60,0.45)]",
    dot: "bg-hr-orange",
    stroke: "#FB923C",
  },
  dim: {
    text: "text-hr-dim",
    ring: "border-hr-dim/40",
    glow: "shadow-[0_0_40px_-4px_rgba(147,164,188,0.30)]",
    dot: "bg-hr-dim",
    stroke: "#93A4BC",
  },
};
