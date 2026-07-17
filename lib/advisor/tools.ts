// Server-side advisor tools (SPEC §7.3). Plain functions — NOT model-side
// tool_use in v1. Each one runs the pure physics engine over catalogue data and
// returns computed figures. The advisor narrates these; it never computes them.

import {
  getDegradationProfiles,
  getTariffs,
  getVehicles,
  type VehicleRow,
} from "@/lib/data/catalogue";
import {
  matchProfile,
  toTariffRates,
  toVehicleParams,
} from "@/lib/data/adapters";
import { CHARGING_TARIFF, defaultInput, derive, type Charging } from "@/lib/cars/derive";
import { deriveJourney, type JourneyTwinInput } from "@/lib/cars/journeyTwin";
import { monthByKey } from "@/lib/cars/climate";
import type { TariffRates } from "@/lib/physics";
import { isExcluded } from "./makes";
import type { UserProfile, VehicleResult, WeekResult } from "./types";

const AVG_WEEKS_PER_YEAR = 52;

function chargingFromProfile(p: UserProfile): Charging {
  switch (p.home_charging) {
    case "on_street":
      return "on_street";
    case "none":
      return "none";
    // 'driveway' and 'unknown' both assume home charging (the common case); the
    // charging_risk caveat flags the assumption when it's uncertain.
    default:
      return "driveway";
  }
}

function chargingRisk(
  p: UserProfile,
  winterRange: number,
  weeklyNeed: number | null,
): string | null {
  if (p.home_charging === "none") {
    return "Relies on public rapid charging, which sharply narrows the savings versus petrol.";
  }
  if (weeklyNeed !== null && winterRange < weeklyNeed) {
    return "Winter range is below the weekly need — expect to charge more than once a week in cold weather.";
  }
  if (p.home_charging === "unknown" || p.home_charging === undefined) {
    return "Figures assume home charging; on public charging the running cost is higher.";
  }
  return null;
}

/** Build a full VehicleResult (all engine-computed) for one vehicle + profile. */
async function evaluateVehicle(
  row: VehicleRow,
  p: UserProfile,
  tariffs: TariffRates,
  profiles: Awaited<ReturnType<typeof getDegradationProfiles>>,
): Promise<VehicleResult | null> {
  const profile = matchProfile(profiles, row.chemistry, row.thermal_mgmt);
  if (!profile) return null; // no degradation data → don't guess (SPEC §11)

  const vp = toVehicleParams(row);
  const input = defaultInput(row.year_from);
  input.charging = chargingFromProfile(p);
  // Prefer a stated annual figure over weekly×52 — avoids a lossy round-trip
  // through the rounded weekly value.
  const annual =
    p.annual_miles && p.annual_miles > 0
      ? p.annual_miles
      : p.weekly_miles && p.weekly_miles > 0
        ? p.weekly_miles * AVG_WEEKS_PER_YEAR
        : null;
  if (annual) input.annualMiles = Math.round(annual);

  const d = derive(vp, profile, tariffs, input);
  const winter = d.rangeCards.find((c) => c.key === "winter")?.miles ?? 0;
  const mild = d.rangeCards.find((c) => c.key === "mild")?.miles ?? 0;
  const weeklyNeed = p.weekly_miles ?? null;

  return {
    slug: row.slug,
    make: row.make,
    model: row.model,
    variant: row.variant,
    soh_pct: Math.round(d.soh * 100),
    winter_range_mi: Math.round(winter),
    mild_range_mi: Math.round(mild),
    weekly_need_mi: weeklyNeed,
    score: weeklyNeed && weeklyNeed > 0 ? winter / weeklyNeed : null,
    monthly_cost_gbp: round2(d.costNow.monthly_total_gbp),
    petrol_comparator_gbp: round2(d.costNow.monthly_petrol_comparator_gbp),
    cost_delta_gbp: round2(
      d.costNow.monthly_petrol_comparator_gbp - d.costNow.monthly_total_gbp,
    ),
    tariff_label: CHARGING_TARIFF[input.charging].label,
    charging_risk: chargingRisk(p, winter, weeklyNeed),
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * recommendVehicles (SPEC §7.3): filter by budget/needs, score by
 * (winter range ÷ weekly need), return the top 3 with computed figures.
 */
export async function recommendVehicles(
  p: UserProfile,
): Promise<{ top: VehicleResult | null; alternatives: VehicleResult[] }> {
  const [vehicles, tariffRows, profiles] = await Promise.all([
    getVehicles(),
    getTariffs(),
    getDegradationProfiles(),
  ]);
  const tariffs = toTariffRates(tariffRows);

  let candidates = vehicles;

  // Makes the user ruled out are removed before scoring. Applied first and
  // unconditionally — if it empties the shortlist we return nothing rather than
  // silently recommending a car they've already rejected.
  if (p.exclude_makes?.length) {
    candidates = candidates.filter((v) => !isExcluded(v.make, p.exclude_makes));
  }

  if (p.budget_gbp && p.budget_gbp > 0) {
    const affordable = candidates.filter(
      (v) => !v.typical_used_price_gbp || v.typical_used_price_gbp <= p.budget_gbp!,
    );
    if (affordable.length > 0) candidates = affordable;
  }
  if (p.household?.includes("caravan") || p.household?.includes("tow")) {
    const towable = candidates.filter((v) => v.tow_rated);
    if (towable.length > 0) candidates = towable; // else keep all + caveat elsewhere
  }

  const evaluated = (
    await Promise.all(
      candidates.map((v) => evaluateVehicle(v, p, tariffs, profiles)),
    )
  ).filter((r): r is VehicleResult => r !== null);

  // Score by (winter range ÷ weekly need) when we know the need; otherwise by
  // winter range alone. Higher is better.
  evaluated.sort((a, b) => {
    const av = a.score ?? a.winter_range_mi;
    const bv = b.score ?? b.winter_range_mi;
    return bv - av;
  });

  return {
    top: evaluated[0] ?? null,
    alternatives: evaluated.slice(1, 3),
  };
}

/** Parse a journey_pattern token like 'school_run_6mi' → miles (best effort). */
function milesFromToken(token: string): number {
  const m = token.match(/(\d+(?:\.\d+)?)\s*mi/i);
  return m ? Number(m[1]) : 0;
}

/**
 * simulateWeek (SPEC §7.3): expand journey_pattern into legs and run the
 * journey engine. Assumes one round trip per named journey on 5 days a week
 * (a v1 approximation, stated as such).
 */
export async function simulateWeek(
  p: UserProfile,
  vehicleSlug: string,
): Promise<WeekResult | null> {
  const [vehicles, tariffRows, profiles] = await Promise.all([
    getVehicles(),
    getTariffs(),
    getDegradationProfiles(),
  ]);
  const row = vehicles.find((v) => v.slug === vehicleSlug);
  if (!row) return null;
  const profile = matchProfile(profiles, row.chemistry, row.thermal_mgmt);
  if (!profile) return null;

  const vp = toVehicleParams(row);
  const tariffs = toTariffRates(tariffRows);
  const input = defaultInput(row.year_from);
  // State of health at the same typical used age used for recommendations.
  const soh = derive(vp, profile, tariffs, input).soh;

  const patternMiles = (p.journey_pattern ?? []).map(milesFromToken);
  const dailyMiles = patternMiles.reduce((a, b) => a + b, 0) * 2; // there and back
  const weekMiles = dailyMiles * 5; // weekday pattern
  const monthKey = p.season_concern === "winter" ? "jan" : "may";

  // Model the week as one long mixed-road leg starting near full.
  const twin: JourneyTwinInput = {
    origin: "home",
    destination: "your week",
    distance_mi: weekMiles,
    road: "mixed",
    monthKey,
    startSoc: 1.0,
    occupants: 1,
    preheated: false,
  };
  const out = deriveJourney(vp, soh, tariffs, twin);

  return {
    vehicle_slug: vehicleSlug,
    total_week_miles: Math.round(weekMiles),
    feasible: out.result.feasible,
    charging_stops: out.result.stops.length,
    week_energy_kwh: round2(out.result.total_energy_kwh),
    week_cost_home_offpeak_gbp: round2(out.homeOffpeakCost ?? 0),
    week_cost_public_rapid_gbp: round2(out.publicRapidCost ?? 0),
    note: `Approximates a 5-day week at ${monthByKey(monthKey).mean_c}°C from a full charge.`,
  };
}

/**
 * costCompare (SPEC §7.3): monthly running cost of a vehicle vs the user's
 * current (petrol) car. Reuses evaluateVehicle's figures — the petrol
 * comparator stands in for "their current car" in v1.
 */
export async function costCompare(
  p: UserProfile,
  vehicleSlug: string,
): Promise<VehicleResult | null> {
  const [vehicles, tariffRows, profiles] = await Promise.all([
    getVehicles(),
    getTariffs(),
    getDegradationProfiles(),
  ]);
  const row = vehicles.find((v) => v.slug === vehicleSlug);
  if (!row) return null;
  return evaluateVehicle(row, p, toTariffRates(tariffRows), profiles);
}
