// Journey-twin derivation (F3, SPEC §5.3 + §6). PURE. Turns the twin's form
// inputs into a JourneyResult via the engine, plus a plain-English verdict. No
// component computes journey figures itself — it calls this.

import {
  simulateJourney,
  type JourneyLeg,
  type JourneyResult,
  type TariffRates,
  type VehicleParams,
} from "@/lib/physics";
import { monthByKey } from "./climate";

export type RoadType = "motorway" | "a_road" | "mixed" | "urban";

export const ROAD_TYPES: Record<RoadType, { label: string; speed_mph: number }> = {
  motorway: { label: "Mostly motorway", speed_mph: 70 },
  a_road: { label: "A-roads", speed_mph: 55 },
  mixed: { label: "Mixed roads", speed_mph: 45 },
  urban: { label: "Town / urban", speed_mph: 30 },
};

/** Average occupant mass used to turn a headcount into payload. Source: modelling
 *  assumption ~75 kg/person; luggage not separately modelled in the simple twin. */
const KG_PER_OCCUPANT = 75;

export interface JourneyTwinInput {
  origin: string;
  destination: string;
  distance_mi: number;
  road: RoadType;
  monthKey: string;
  startSoc: number; // 0..1
  occupants: number; // includes driver
  preheated: boolean;
}

export interface JourneyTwinResult {
  result: JourneyResult;
  ambient_c: number;
  arrivalSoc: number; // 0..1, engine's end-of-trip SoC (may be < 0 if stranded)
  verdict: string;
  homeOffpeakCost?: number;
  publicRapidCost?: number;
}

export function deriveJourney(
  vehicle: VehicleParams,
  soh: number,
  tariffs: TariffRates,
  input: JourneyTwinInput,
): JourneyTwinResult {
  const ambient_c = monthByKey(input.monthKey).mean_c;
  const speed = ROAD_TYPES[input.road].speed_mph;

  const legs: JourneyLeg[] = [
    {
      distance_mi: input.distance_mi,
      avg_speed_mph: speed,
      ambient_c,
      rain: false,
      payload_kg: Math.max(0, input.occupants) * KG_PER_OCCUPANT,
      preheated: input.preheated,
    },
  ];

  const result = simulateJourney(vehicle, soh, legs, input.startSoc, tariffs);
  const arrivalSoc = result.soc_trace[result.soc_trace.length - 1]?.soc ?? 0;

  const verdict = buildVerdict(result, arrivalSoc, input);

  return {
    result,
    ambient_c,
    arrivalSoc,
    verdict,
    homeOffpeakCost: result.cost_by_tariff["ev_offpeak"],
    publicRapidCost: result.cost_by_tariff["public_rapid"],
  };
}

function pct(frac: number): number {
  return Math.round(frac * 100);
}

function buildVerdict(
  result: JourneyResult,
  arrivalSoc: number,
  input: JourneyTwinInput,
): string {
  const to = input.destination?.trim() || "your destination";

  if (!result.feasible) {
    return `On these numbers this trip to ${to} can't be done in a single rapid-charge hop — the leg is longer than one 20→80% charge covers. Break it into shorter legs, or start with more charge.`;
  }
  if (result.stops.length === 0) {
    return `You'd reach ${to} with about ${pct(arrivalSoc)}% left — no charging stop needed.`;
  }
  const n = result.stops.length;
  const mins = Math.round(result.charge_minutes);
  return `You'd need ${n} rapid charging ${n === 1 ? "stop" : "stops"} (about ${mins} min charging) and arrive with roughly ${pct(arrivalSoc)}%.`;
}
