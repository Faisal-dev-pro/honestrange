import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";
import { getVehicles, getDegradationProfiles, getTariffs } from "@/lib/data/catalogue";
import { rangeMiles, stateOfHealth } from "@/lib/physics";
import type { VehicleParams, DegradationProfile } from "@/lib/physics";
import { toVehicleParams, matchProfile } from "@/lib/data/adapters";

export const revalidate = 604800;

export const metadata: Metadata = {
  title: "Real-World EV Range at Every Speed: WLTP vs Motorway vs Winter | HonestRange Data",
  description:
    "Physics-based real-world range for every popular used EV in the UK at motorway, suburban and winter speeds, alongside the official WLTP lab figure for comparison.",
};

interface ComputedRow {
  slug: string;
  name: string;
  wltp: number;
  mild: number;
  winter: number;
  motorway: number;
  gapMi: number;
  gapPct: number;
}

export default async function RealVsWltpRangeGap() {
  const [vehicles, profiles] = await Promise.all([
    getVehicles(),
    getDegradationProfiles(),
    getTariffs(),
  ]).then(([v, p, _t]) => [v, p] as const);

  const rows: ComputedRow[] = [];

  for (const vehicle of vehicles) {
    const params: VehicleParams = toVehicleParams(vehicle);
    const profile: DegradationProfile | null = matchProfile(
      profiles,
      vehicle.chemistry,
      vehicle.thermal_mgmt,
    );
    if (!profile) continue;

    const ageYears = Math.max(0, 2026 - vehicle.year_from);
    const odometerMi = ageYears * 8000;
    const soh = stateOfHealth(params, profile, ageYears, odometerMi, false);

    const mild = rangeMiles(params, soh, {
      speed_mph: 50,
      ambient_c: 15,
      rain: false,
      payload_kg: 80,
      preheated: false,
    });

    const winter = rangeMiles(params, soh, {
      speed_mph: 55,
      ambient_c: 2,
      rain: false,
      payload_kg: 80,
      preheated: false,
    });

    const motorway = rangeMiles(params, soh, {
      speed_mph: 70,
      ambient_c: 10,
      rain: false,
      payload_kg: 80,
      preheated: false,
    });

    const wltp = vehicle.wltp_miles;
    const gapMi = wltp - mild;
    const gapPct = wltp > 0 ? (gapMi / wltp) * 100 : 0;

    rows.push({
      slug: vehicle.slug,
      name: `${vehicle.make} ${vehicle.model} ${vehicle.variant}`,
      wltp: Math.round(wltp),
      mild: Math.round(mild),
      winter: Math.round(winter),
      motorway: Math.round(motorway),
      gapMi: Math.round(gapMi),
      gapPct,
    });
  }

  rows.sort((a, b) => b.gapPct - a.gapPct);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-5xl px-5 py-12 pt-24">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-sm text-gray-400"
          >
            <Link href="/" className="transition-colors hover:text-emerald-600">
              Home
            </Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 4L10 8L6 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-gray-700 font-medium">Data</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-sky-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                d="M3 17V7l3-4h8l3 4v10H3z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M7 17v-5h6v5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3 7h14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            Data
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Real-world EV range: every model at motorway, suburban and winter speeds
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Physics-based range for every popular used EV in the UK at real
            driving speeds and temperatures, shown alongside the official WLTP
            lab figure so you can see what to expect on actual roads.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-5xl px-5 py-10">
        {/* Intro prose */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <p>
              WLTP is a standardised laboratory test designed to give a
              repeatable, comparable figure across all cars. It includes speeds
              up to 131 km/h (81 mph), a loaded vehicle weight, and aerodynamic
              drag derived from real coast-down measurements. But its average
              speed is around 29 mph, so the resulting figure naturally sits
              above what most drivers see at sustained motorway pace or in cold
              weather. Neither number is wrong; they just answer different
              questions.
            </p>
            <p>
              The table below shows physics-computed range for each car at three
              real driving conditions: mild suburban (50 mph, 15&deg;C), cold
              winter (55 mph, 2&deg;C), and motorway cruise (70 mph, 10&deg;C),
              alongside the official WLTP figure for comparison. The
              &ldquo;Gap vs WLTP&rdquo; column shows the difference under mild
              real-world conditions, so you can calibrate your expectations for
              a used example with typical battery age.
            </p>
            <p>
              All data is computed live from the{" "}
              <Link
                href="/methodology"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                HonestRange physics model
              </Link>{" "}
              using actual vehicle parameters: mass, aerodynamic drag,
              battery chemistry, thermal management, and drivetrain efficiency.
              Each car assumes typical age and mileage for a used example
              (year of introduction to 2026, at 8,000 miles per year).
            </p>
          </article>
        </div>

        {/* Data table */}
        <div className="mt-8 rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 sm:px-6">
                    Car
                  </th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 sm:px-6">
                    WLTP (mi)
                  </th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 sm:px-6">
                    Mild (mi)
                  </th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 sm:px-6">
                    Winter (mi)
                  </th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 sm:px-6">
                    Motorway (mi)
                  </th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 sm:px-6">
                    Gap vs WLTP
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={row.slug}
                    className={`border-b border-gray-50 ${i % 2 === 1 ? "bg-gray-50" : ""}`}
                  >
                    <td className="px-4 py-3 sm:px-6">
                      <Link
                        href={`/cars/${row.slug}`}
                        className="font-medium text-gray-900 hover:text-emerald-600 transition-colors"
                      >
                        {row.name}
                      </Link>
                    </td>
                    <td className="text-right tabular-nums px-4 py-3 sm:px-6 text-gray-700">
                      {row.wltp}
                    </td>
                    <td className="text-right tabular-nums px-4 py-3 sm:px-6 text-gray-700">
                      {row.mild}
                    </td>
                    <td className="text-right tabular-nums px-4 py-3 sm:px-6 text-gray-700">
                      {row.winter}
                    </td>
                    <td className="text-right tabular-nums px-4 py-3 sm:px-6 text-gray-700">
                      {row.motorway}
                    </td>
                    <td
                      className={`text-right tabular-nums font-semibold px-4 py-3 sm:px-6 ${
                        row.gapPct >= 25
                          ? "text-red-600"
                          : row.gapPct >= 15
                            ? "text-amber-600"
                            : "text-emerald-600"
                      }`}
                    >
                      &minus;{Math.round(row.gapPct)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* What this means */}
        <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>What this means</h2>
            <p>
              Because WLTP averages across a mix of speeds, cars with high
              aerodynamic drag lose proportionally more range at sustained
              motorway pace than the lab figure alone would suggest. That
              doesn&apos;t make the WLTP number wrong; it just means the gap
              between the lab result and a 70 mph cruise varies a lot from car
              to car.
            </p>
            <p>
              Large, heavy SUVs with big frontal areas see the biggest
              difference at motorway speeds. Their WLTP figures are perfectly
              valid for the test they measure, but a sustained 70 mph cruise on
              the M1 in February is a much tougher ask than the mixed-speed lab
              cycle.
            </p>
            <p>
              Aerodynamically efficient cars, the Tesla Model 3 and the
              Hyundai Ioniq, hold up best. Their slippery shapes mean
              real-world range stays closer to the WLTP figure across a wider
              range of speeds and conditions.
            </p>
            <p>
              For the full details on how these numbers are calculated, see the{" "}
              <Link
                href="/methodology"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                methodology page
              </Link>
              .
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Related reading
          </h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link
              href="/guides/ev-range-explained"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Real EV range explained
            </Link>
            <Link
              href="/questions/how-accurate-is-wltp-range"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              How accurate is WLTP range?
            </Link>
            <Link
              href="/questions/how-far-can-an-electric-car-really-go-on-the-motorway"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              How far on the motorway?
            </Link>
            <Link
              href="/guides/ev-vs-petrol-cost-uk"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              EV vs petrol cost comparison
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See the full picture for any car
          </h2>
          <p className="mt-2 text-emerald-100">
            Set your own age, mileage, and driving conditions to see what range
            you&apos;ll really get.
          </p>
          <Link
            href="/cars"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            Browse models
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M6 4L10 8L6 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="mx-auto max-w-5xl px-5 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} HonestRange. Built on physics, not
          marketing.
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs text-gray-400">
            <a href="mailto:contact@honestrange.co.uk" className="hover:text-gray-600 transition-colors">contact@honestrange.co.uk</a>
            <Link href="/privacy" className="hover:text-gray-600 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-600 transition-colors">Terms</Link>
            <Link href="/cookies" className="hover:text-gray-600 transition-colors">Cookies</Link>
        </div>
      </footer>
    </div>
  );
}
