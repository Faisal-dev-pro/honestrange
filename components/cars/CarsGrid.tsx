"use client";

import { useState } from "react";
import Link from "next/link";
import { gbp, gbp2, miles } from "@/lib/format";

// Category classification by slug.
// City cars: superminis, small hatches, urban-focused EVs.
// Family: crossovers, SUVs, estates, sedans with room for 4–5 adults + luggage.
const CITY_SLUGS = new Set([
  "nissan-leaf-40-2018",
  "renault-zoe-ze50-2019",
  "bmw-i3-42-2018",
  "peugeot-e208-50-2019",
  "vauxhall-corsa-e-50-2020",
  "vw-e-golf-36-2017",
  "byd-dolphin-60-2023",
  "dacia-spring-25-2024",
]);

const FAMILY_SLUGS = new Set([
  "kia-e-niro-64-2019",
  "hyundai-kona-electric-64-2018",
  "mg-zs-ev-44-2019",
  "mg5-ev-lr-61-2021",
  "vw-id3-pro-58-2020",
  "tesla-model-3-srplus-2019",
  "tesla-model-3-lr-2019",
  "nissan-leaf-eplus-62-2019",
  "kia-soul-ev-64-2020",
  "byd-atto3-60-2022",
]);

const SUV_SLUGS = new Set([
  "kia-e-niro-64-2019",
  "hyundai-kona-electric-64-2018",
  "mg-zs-ev-44-2019",
  "kia-soul-ev-64-2020",
  "byd-atto3-60-2022",
]);

type FilterKey = "all" | "budget" | "range" | "family" | "city" | "suv";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All EVs" },
  { key: "budget", label: "Under £200/mo" },
  { key: "range", label: "150+ mi range" },
  { key: "suv", label: "SUVs" },
  { key: "family", label: "Family size" },
  { key: "city", label: "City cars" },
];

// Brand gradient map for card headers
const BRAND_GRADIENTS: Record<string, string> = {
  Tesla: "from-red-500 to-red-700",
  BMW: "from-blue-500 to-blue-700",
  Nissan: "from-gray-500 to-gray-700",
  Renault: "from-amber-500 to-amber-700",
  Kia: "from-rose-500 to-rose-700",
  Hyundai: "from-sky-500 to-sky-700",
  MG: "from-orange-500 to-orange-700",
  Volkswagen: "from-indigo-500 to-indigo-700",
  VW: "from-indigo-500 to-indigo-700",
  Peugeot: "from-blue-600 to-blue-800",
  Vauxhall: "from-red-600 to-red-800",
  BYD: "from-teal-500 to-teal-700",
  Dacia: "from-cyan-600 to-cyan-800",
};
const FALLBACK_GRADIENT = "from-emerald-500 to-emerald-700";

export interface ComputedCar {
  slug: string;
  make: string;
  model: string;
  variant: string;
  year_from: number;
  battery_usable_kwh: number;
  wltp_miles: number;
  typical_used_price_gbp: number | null;
  winter_range_mi: number;
  monthly_cost_gbp: number;
}

function CarImage({ slug }: { slug: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/cars/${slug}.png`}
      alt=""
      aria-hidden
      className="absolute bottom-0 right-2 h-32 w-auto opacity-90 drop-shadow-lg"
    />
  );
}

function matchesFilter(car: ComputedCar, filter: FilterKey): boolean {
  switch (filter) {
    case "all":
      return true;
    case "budget":
      return car.monthly_cost_gbp < 200;
    case "range":
      return car.winter_range_mi >= 150;
    case "family":
      return FAMILY_SLUGS.has(car.slug);
    case "city":
      return CITY_SLUGS.has(car.slug);
    case "suv":
      return SUV_SLUGS.has(car.slug);
  }
}

export function CarsGrid({ cars }: { cars: ComputedCar[] }) {
  const [active, setActive] = useState<FilterKey>("all");

  const filtered = cars.filter((c) => matchesFilter(c, active));

  return (
    <>
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTERS.map((f) => {
          const isActive = active === f.key;
          const count = cars.filter((c) => matchesFilter(c, f.key)).length;
          return (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                isActive
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-white text-gray-600 ring-1 ring-gray-200 hover:ring-gray-300 hover:bg-gray-50"
              }`}
            >
              {f.label}
              <span
                className={`ml-1.5 text-xs ${
                  isActive ? "text-emerald-200" : "text-gray-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results count */}
      <p className="mb-4 text-sm text-gray-400">
        Showing {filtered.length} of {cars.length} models
      </p>

      {/* Card grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => {
          const gradient = BRAND_GRADIENTS[c.make] || FALLBACK_GRADIENT;
          const rangePct = Math.min(100, (c.winter_range_mi / 250) * 100);

          return (
            <Link
              key={c.slug}
              href={`/cars/${c.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-200 hover:shadow-md hover:ring-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              {/* Branded gradient header */}
              <div
                className={`relative h-36 overflow-hidden bg-gradient-to-br ${gradient}`}
              >
                <CarImage slug={c.slug} />
                {/* Car image fills the gradient area */}
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-gray-700 backdrop-blur-sm">
                  {c.year_from}
                </span>
                {c.typical_used_price_gbp && (
                  <span className="absolute right-3 top-3 rounded-full bg-black/30 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
                    from {gbp(c.typical_used_price_gbp)}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                {/* Make & model */}
                <p className="text-sm font-medium text-gray-500">{c.make}</p>
                <p className="mt-0.5 text-lg font-bold tracking-tight text-gray-900">
                  {c.model}
                </p>
                <p className="text-xs text-gray-400">{c.variant}</p>

                {/* Specs row */}
                <div className="mt-4 flex gap-4 text-xs text-gray-400">
                  <span>{c.battery_usable_kwh} kWh</span>
                  <span>{miles(c.wltp_miles)} WLTP</span>
                </div>

                {/* Winter range bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold uppercase tracking-wider text-gray-400">
                      Winter range
                    </span>
                    <span className="font-bold text-gray-900">
                      {miles(c.winter_range_mi)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500"
                      style={{ width: `${rangePct}%` }}
                    />
                  </div>
                </div>

                {/* Cost + arrow */}
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                      Monthly cost
                    </p>
                    <p className="text-xl font-extrabold tabular-nums text-emerald-600">
                      {gbp2(c.monthly_cost_gbp)}
                      <span className="text-xs font-medium text-gray-400">
                        /mo
                      </span>
                    </p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-400 transition-colors duration-150 group-hover:bg-emerald-50 group-hover:text-emerald-600">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M6 4L10 8L6 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center">
          <p className="text-gray-500">No cars match this filter yet.</p>
          <button
            onClick={() => setActive("all")}
            className="mt-3 text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            Show all EVs
          </button>
        </div>
      )}
    </>
  );
}
