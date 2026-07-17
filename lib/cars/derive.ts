// Model-page derivation. PURE. Turns a user's personalise inputs into every
// figure the /cars/[slug] page shows, using ONLY the physics engine + catalogue
// data. No page/component may compute a range or cost itself — they call this.

import {
  monthlyCost,
  rangeMiles,
  stateOfHealth,
  type CostResult,
  type DegradationProfile,
  type DriveConditions,
  type TariffRates,
  type VehicleParams,
} from "@/lib/physics";

export type Charging = "driveway" | "on_street" | "none";

export interface PersonaliseInput {
  ageYears: number;
  odometerMi: number;
  annualMiles: number;
  charging: Charging;
  fastChargeHeavy: boolean;
}

/** Which tariff a charging situation implies, plus a human label. */
export const CHARGING_TARIFF: Record<
  Charging,
  { key: string; label: string }
> = {
  driveway: { key: "ev_offpeak", label: "home off-peak" },
  on_street: { key: "public_slow", label: "public AC" },
  none: { key: "public_rapid", label: "public rapid" },
};

/**
 * The four range scenarios shown as cards (SPEC §6). A single driver (80 kg),
 * dry, not preheated — an honest "what you'll actually see" baseline.
 */
export const RANGE_CARD_CONDITIONS: Record<
  "mild" | "winter" | "motorway",
  { label: string; description: string; cond: Omit<DriveConditions, "preheated"> }
> = {
  mild: {
    label: "Mild real-world",
    description: "50 mph mixed, 15 °C",
    cond: { speed_mph: 50, ambient_c: 15, rain: false, payload_kg: 80 },
  },
  winter: {
    label: "Winter",
    description: "55 mph, 2 °C",
    cond: { speed_mph: 55, ambient_c: 2, rain: false, payload_kg: 80 },
  },
  motorway: {
    label: "Motorway",
    description: "70 mph, 10 °C",
    cond: { speed_mph: 70, ambient_c: 10, rain: false, payload_kg: 80 },
  },
};

export interface RangeCard {
  key: "mild" | "winter" | "motorway";
  label: string;
  description: string;
  miles: number;
}

export interface CurvePoint {
  ambient_c: number;
  miles: number;
}

export interface DerivedModel {
  soh: number; // 0..1
  rangeCards: RangeCard[];
  curve: CurvePoint[];
  tariffKey: string;
  tariffLabel: string;
  costNow: CostResult;
  cost2028: CostResult;
}

/** Speed at which the range-vs-temperature curve is swept (motorway-ish). */
const CURVE_SPEED_MPH = 60;
/** Temperature sweep for the curve, °C. */
const CURVE_TEMPS = [-10, -5, 0, 5, 10, 15, 20, 25, 30];

export function derive(
  vehicle: VehicleParams,
  profile: DegradationProfile,
  tariffs: TariffRates,
  input: PersonaliseInput,
): DerivedModel {
  const soh = stateOfHealth(
    vehicle,
    profile,
    input.ageYears,
    input.odometerMi,
    input.fastChargeHeavy,
  );

  const rangeCards: RangeCard[] = (
    Object.keys(RANGE_CARD_CONDITIONS) as RangeCard["key"][]
  ).map((key) => {
    const { label, description, cond } = RANGE_CARD_CONDITIONS[key];
    return {
      key,
      label,
      description,
      miles: rangeMiles(vehicle, soh, { ...cond, preheated: false }),
    };
  });

  const curve: CurvePoint[] = CURVE_TEMPS.map((ambient_c) => ({
    ambient_c,
    miles: rangeMiles(vehicle, soh, {
      speed_mph: CURVE_SPEED_MPH,
      ambient_c,
      rain: false,
      payload_kg: 80,
      preheated: false,
    }),
  }));

  const { key: tariffKey, label: tariffLabel } = CHARGING_TARIFF[input.charging];

  const costNow = monthlyCost(vehicle, soh, input.annualMiles, tariffs, tariffKey, {
    includePayPerMile2028: false,
  });
  const cost2028 = monthlyCost(vehicle, soh, input.annualMiles, tariffs, tariffKey, {
    includePayPerMile2028: true,
  });

  return { soh, rangeCards, curve, tariffKey, tariffLabel, costNow, cost2028 };
}

/** A sensible default profile for first render, derived from the model year. */
export function defaultInput(yearFrom: number): PersonaliseInput {
  const CURRENT_YEAR = 2026;
  const ageYears = Math.max(0, CURRENT_YEAR - yearFrom);
  return {
    ageYears,
    odometerMi: ageYears * 8000, // ~UK average annual mileage
    annualMiles: 8000,
    charging: "driveway",
    fastChargeHeavy: false,
  };
}
