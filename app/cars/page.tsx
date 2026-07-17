import type { Metadata } from "next";
import Link from "next/link";
import { getVehicles } from "@/lib/data/catalogue";
import { gbp } from "@/lib/format";

// Minimal model index. The filterable version arrives with later milestones;
// M2 needs it only so the model pages are reachable.

export const revalidate = 604800;

export const metadata: Metadata = {
  title: "Used electric cars — real range & running cost | HonestRange",
  description:
    "Physics-based real-world range and personalised running cost for popular used EVs.",
};

export default async function CarsIndex() {
  const vehicles = await getVehicles();
  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <h1 className="font-display text-3xl font-bold text-gray-900">
        Used electric cars
      </h1>
      <p className="mt-2 text-gray-600">
        Real range and running cost, computed by the physics engine and adjusted
        for age and mileage.
      </p>

      <ul className="mt-6 divide-y divide-gray-200 rounded-xl border border-gray-200">
        {vehicles.map((v) => (
          <li key={v.slug}>
            <Link
              href={`/cars/${v.slug}`}
              className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-gray-50"
            >
              <span>
                <span className="font-display text-lg font-semibold text-gray-900">
                  {v.year_from} {v.make} {v.model}
                </span>
                <span className="ml-2 text-sm text-gray-500">{v.variant}</span>
              </span>
              <span className="shrink-0 text-sm text-gray-500">
                {v.typical_used_price_gbp
                  ? `from ${gbp(v.typical_used_price_gbp)}`
                  : ""}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
