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
import { CompareCalculator, type CompareCarData } from "@/components/compare/CompareCalculator";

export const revalidate = 604800;

export const metadata: Metadata = {
  title: "EV vs Petrol Total Cost Calculator UK | HonestRange",
  description:
    "Compare the total cost of owning a used electric car vs petrol over 3-5 years. Purchase price, fuel, insurance, maintenance and depreciation. Physics-based, not guesswork.",
};

async function computeAllCars(): Promise<CompareCarData[]> {
  const [vehicles, tariffRows, profiles] = await Promise.all([
    getVehicles(),
    getTariffs(),
    getDegradationProfiles(),
  ]);
  const tariffs = toTariffRates(tariffRows);

  const cars: CompareCarData[] = [];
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
      typical_used_price_gbp: row.typical_used_price_gbp,
      winter_range_mi: Math.round(winter),
      monthly_energy_gbp: d.costNow.monthly_energy_gbp,
      monthly_petrol_comparator_gbp: d.costNow.monthly_petrol_comparator_gbp,
    });
  }
  return cars;
}

export default async function ComparePage() {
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
            <span className="text-gray-700 font-medium">Compare</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            EV vs petrol: total cost of ownership
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-gray-500">
            Pick a used EV and see how it stacks up against a petrol car over 3 or
            5 years. Purchase price, fuel, insurance, maintenance and depreciation,
            all in one place.
          </p>
        </div>
      </div>

      {/* Calculator */}
      <div className="mx-auto max-w-6xl px-5 py-10">
        <CompareCalculator cars={cars} />
      </div>
    </div>
  );
}
