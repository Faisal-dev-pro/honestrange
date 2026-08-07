import type { Metadata } from "next";
import Link from "next/link";
import {
  getDegradationProfiles,
  getTariffs,
  getVehicles,
} from "@/lib/data/catalogue";
import {
  matchProfile,
  toTariffRates,
  toVehicleParams,
} from "@/lib/data/adapters";
import { defaultInput, derive } from "@/lib/cars/derive";
import { Navbar } from "@/components/home/Navbar";
import { CarsGrid, type ComputedCar } from "@/components/cars/CarsGrid";

// Full model index with card grid, computed range and cost.
// Every figure computed by the physics model (CLAUDE.md rule 1).

export const revalidate = 604800;

export const metadata: Metadata = {
  title: "Used Electric Cars UK: Real Range & Cost Compared",
  description:
    "Compare 18 popular used EVs by real winter range and monthly running cost. Filter by budget, range, SUV or size. Physics, not guesswork.",
};

async function computeAllCars(): Promise<ComputedCar[]> {
  const [vehicles, tariffRows, profiles] = await Promise.all([
    getVehicles(),
    getTariffs(),
    getDegradationProfiles(),
  ]);
  const tariffs = toTariffRates(tariffRows);

  const cars: ComputedCar[] = [];
  for (const row of vehicles) {
    const profile = matchProfile(profiles, row.chemistry, row.thermal_mgmt);
    if (!profile) continue;

    const input = defaultInput(row.year_from);
    input.charging = "driveway";
    const d = derive(toVehicleParams(row), profile, tariffs, input);
    const winter = d.rangeCards.find((c) => c.key === "winter")?.miles ?? 0;

    cars.push({
      slug: row.slug,
      make: row.make,
      model: row.model,
      variant: row.variant,
      year_from: row.year_from,
      battery_usable_kwh: row.battery_usable_kwh,
      wltp_miles: row.wltp_miles,
      typical_used_price_gbp: row.typical_used_price_gbp,
      winter_range_mi: winter,
      monthly_cost_gbp: d.costNow.monthly_total_gbp,
    });
  }
  return cars;
}

export default async function CarsIndex() {
  const cars = await computeAllCars();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 py-12 pt-24">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-emerald-600">
              Home
            </Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-gray-700 font-medium">Electric cars</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Used electric cars: real range &amp; running cost compared
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-gray-500">
            Real range and running cost, computed by the physics model and
            adjusted for age and mileage. Every number you see is calculated,
            not copied from a brochure.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {cars.length} models
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Physics-based range
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Degradation-adjusted
            </span>
          </div>
        </div>
      </div>

      {/* Filterable card grid */}
      <div className="mx-auto max-w-6xl px-5 py-10">
        <CarsGrid cars={cars} />
      </div>
    </div>
  );
}
