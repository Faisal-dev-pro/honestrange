"use client";

import { useMemo, useState } from "react";
import type { TariffRates, VehicleParams } from "@/lib/physics";
import {
  deriveJourney,
  ROAD_TYPES,
  type JourneyTwinInput,
  type RoadType,
} from "@/lib/cars/journeyTwin";
import { MONTHS } from "@/lib/cars/climate";
import { gbp2, miles, pct } from "@/lib/format";

// Journey twin (SPEC §6 item 5): origin/destination + distance + month + start
// charge → arrival SoC, charging-stop verdict, door-to-door energy cost. Collapsed
// by default. Uses the personalised SoH from the parent so the estimate reflects
// this car's battery health. Every number comes from deriveJourney() → the engine.
//
// NOTE (M3, "simple" twin per SPEC §3): distance is entered directly and month
// maps to a UK mean temperature. Automatic distance (geocoding/routing) and live
// per-location weather (Open-Meteo, SPEC §2) are planned refinements.

export function JourneyTwin({
  vehicle,
  soh,
  tariffs,
}: {
  vehicle: VehicleParams;
  soh: number;
  tariffs: TariffRates;
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState<JourneyTwinInput>({
    origin: "",
    destination: "",
    distance_mi: 120,
    road: "motorway",
    monthKey: "jan",
    startSoc: 0.9,
    occupants: 1,
    preheated: false,
  });

  const out = useMemo(
    () => deriveJourney(vehicle, soh, tariffs, input),
    [vehicle, soh, tariffs, input],
  );
  const set = (patch: Partial<JourneyTwinInput>) =>
    setInput({ ...input, ...patch });

  return (
    <section className="rounded-xl border border-gray-200">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <span className="font-display text-xl font-semibold text-gray-900">
          Will it do your journey?
        </span>
        <span className="text-2xl leading-none text-gray-400">
          {open ? "−" : "+"}
        </span>
      </button>

      {open ? (
        <div className="border-t border-gray-200 p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">From</span>
              <input
                type="text"
                value={input.origin}
                placeholder="e.g. Leeds"
                onChange={(e) => set({ origin: e.target.value })}
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-gray-700">To</span>
              <input
                type="text"
                value={input.destination}
                placeholder="e.g. Edinburgh"
                onChange={(e) => set({ destination: e.target.value })}
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              />
            </label>

            <label className="block">
              <span className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Distance
                </span>
                <span className="text-sm font-semibold text-gray-900">
                  {miles(input.distance_mi)}
                </span>
              </span>
              <input
                type="range"
                min={5}
                max={400}
                step={5}
                value={input.distance_mi}
                onChange={(e) => set({ distance_mi: Number(e.target.value) })}
                className="mt-1 w-full accent-primary"
              />
            </label>

            <label className="block">
              <span className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Start charge
                </span>
                <span className="text-sm font-semibold text-gray-900">
                  {pct(input.startSoc)}
                </span>
              </span>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={input.startSoc}
                onChange={(e) => set({ startSoc: Number(e.target.value) })}
                className="mt-1 w-full accent-primary"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">Roads</span>
              <select
                value={input.road}
                onChange={(e) => set({ road: e.target.value as RoadType })}
                className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                {(Object.keys(ROAD_TYPES) as RoadType[]).map((k) => (
                  <option key={k} value={k}>
                    {ROAD_TYPES[k].label} ({ROAD_TYPES[k].speed_mph} mph)
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">Month</span>
              <select
                value={input.monthKey}
                onChange={(e) => set({ monthKey: e.target.value })}
                className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
              >
                {MONTHS.map((m) => (
                  <option key={m.key} value={m.key}>
                    {m.label} (~{m.mean_c}°C)
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-4 flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={input.preheated}
              onChange={(e) => set({ preheated: e.target.checked })}
              className="accent-primary"
            />
            Preheated on charge before leaving
          </label>

          {/* Verdict + figures */}
          <div
            className={`mt-5 rounded-md px-4 py-3 text-sm font-medium ${
              !out.result.feasible
                ? "bg-risk/10 text-risk"
                : out.result.stops.length === 0
                  ? "bg-primary/10 text-primary"
                  : "bg-caveat/10 text-caveat"
            }`}
          >
            {out.verdict}
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Arrival charge" value={`${pct(out.arrivalSoc)}`} />
            <Stat
              label="Charging stops"
              value={`${out.result.stops.length}`}
            />
            <Stat
              label="Energy (home off-peak)"
              value={
                out.homeOffpeakCost !== undefined
                  ? gbp2(out.homeOffpeakCost)
                  : "—"
              }
            />
            <Stat
              label="Energy (public rapid)"
              value={
                out.publicRapidCost !== undefined
                  ? gbp2(out.publicRapidCost)
                  : "—"
              }
            />
          </dl>
          <p className="mt-3 text-xs text-gray-500">
            Door-to-door drive energy {miles(input.distance_mi)} at{" "}
            {out.ambient_c}°C. Energy cost shown if you charged it all at each
            tariff; en-route rapid stops are priced separately at rapid rates.
          </p>
        </div>
      ) : null}
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3">
      <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
        {label}
      </dt>
      <dd className="mt-1 font-display text-xl font-bold text-gray-900">
        {value}
      </dd>
    </div>
  );
}
