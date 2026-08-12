import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";
import { getVehicles } from "@/lib/data/catalogue";
import { efficiencyMiPerKwh } from "@/lib/physics";
import type { VehicleParams } from "@/lib/physics";
import { toVehicleParams } from "@/lib/data/adapters";

export const revalidate = 604800;

export const metadata: Metadata = {
  title:
    "Model Versus Owner-Reported Efficiency: Assessing the Accuracy of Physics-Based Predictions | HonestRange Data",
  description:
    "We compare our physics-based efficiency predictions with real-world figures reported by UK electric vehicle owners on Reddit. All results, including discrepancies, are transparently presented.",
};

/**
 * Reddit owner-reported efficiency data, matched to catalogue slugs.
 * All figures are mi/kWh, summer/mild conditions unless noted.
 * Source: r/ElectricVehiclesUK community thread, 2024-2025.
 */
interface OwnerData {
  slug: string;
  reported_low: number;
  reported_high: number;
  data_points: number;
  notes: string;
}

const OWNER_DATA: OwnerData[] = [
  {
    slug: "kia-e-niro-64-2019",
    reported_low: 3.8,
    reported_high: 4.3,
    data_points: 6,
    notes: "Mixed driving, summer. Multiple owners reporting 3.8-4.3 consistently.",
  },
  {
    slug: "hyundai-kona-electric-64-2018",
    reported_low: 4.5,
    reported_high: 5.0,
    data_points: 4,
    notes: "Summer driving. Some owners report 5+ mi/kWh on gentle routes.",
  },
  {
    slug: "tesla-model-3-lr-2019",
    reported_low: 3.7,
    reported_high: 4.5,
    data_points: 7,
    notes: "Wide spread depending on motorway vs mixed. 4.0-4.2 typical in summer.",
  },
  {
    slug: "tesla-model-3-srplus-2019",
    reported_low: 4.0,
    reported_high: 4.5,
    data_points: 3,
    notes: "Mixed summer driving. LFP variant.",
  },
  {
    slug: "bmw-i3-42-2018",
    reported_low: 4.2,
    reported_high: 5.2,
    data_points: 2,
    notes: "Light weight helps efficiency. High end at lower speeds.",
  },
  {
    slug: "vw-id3-pro-58-2020",
    reported_low: 4.0,
    reported_high: 4.2,
    data_points: 2,
    notes: "Mixed driving including some motorway.",
  },
  {
    slug: "mg5-ev-lr-61-2021",
    reported_low: 3.8,
    reported_high: 5.5,
    data_points: 3,
    notes: "Very wide spread. Estate body; 3.8 at motorway, 5+ urban.",
  },
  {
    slug: "renault-zoe-ze50-2019",
    reported_low: 4.1,
    reported_high: 4.1,
    data_points: 1,
    notes: "Single owner report, mixed summer.",
  },
  {
    slug: "peugeot-e208-50-2019",
    reported_low: 3.5,
    reported_high: 4.0,
    data_points: 1,
    notes: "Owner reports 3.5 mixed, up to 4.0 in summer.",
  },
  {
    slug: "vauxhall-corsa-e-50-2020",
    reported_low: 4.6,
    reported_high: 4.6,
    data_points: 1,
    notes: "Single owner report, summer.",
  },
  {
    slug: "nissan-leaf-eplus-62-2019",
    reported_low: 3.6,
    reported_high: 3.6,
    data_points: 1,
    notes: "Single owner report. Air-cooled pack.",
  },
  {
    slug: "kia-soul-ev-64-2020",
    reported_low: 5.3,
    reported_high: 5.3,
    data_points: 1,
    notes: "Owner reports 5.3 at 30 mph average. Boxy body penalised at speed.",
  },
  {
    slug: "dacia-spring-25-2024",
    reported_low: 6.0,
    reported_high: 6.0,
    data_points: 1,
    notes: "Urban summer driving. Very light car, low speeds.",
  },
  {
    slug: "byd-dolphin-60-2023",
    reported_low: 3.3,
    reported_high: 5.0,
    data_points: 1,
    notes: "5+ urban, 3.3 motorway. Large speed-dependent spread.",
  },
];

interface ComputedRow {
  slug: string;
  name: string;
  model_eff: number; // mi/kWh from physics model at reference conditions
  owner_low: number;
  owner_high: number;
  owner_mid: number;
  data_points: number;
  notes: string;
  error_pct: number; // how far model is from owner midpoint, as %
  within_range: boolean; // is model prediction within reported range?
}

export default async function ModelVsOwnerEfficiency() {
  const vehicles = await getVehicles();

  const rows: ComputedRow[] = [];

  for (const ownerEntry of OWNER_DATA) {
    const vehicle = vehicles.find((v) => v.slug === ownerEntry.slug);
    if (!vehicle) continue;

    const params: VehicleParams = toVehicleParams(vehicle);

    // Reference conditions: 40 mph, 15C, no rain, 80 kg driver, not preheated.
    // This represents "mixed summer driving" -- the closest match to what
    // owners typically report as their summer/mild efficiency.
    const modelEff = efficiencyMiPerKwh(params, {
      speed_mph: 40,
      ambient_c: 15,
      rain: false,
      payload_kg: 80,
      preheated: false,
    });

    const ownerMid = (ownerEntry.reported_low + ownerEntry.reported_high) / 2;
    const errorPct =
      ownerMid > 0 ? ((modelEff - ownerMid) / ownerMid) * 100 : 0;

    rows.push({
      slug: vehicle.slug,
      name: `${vehicle.make} ${vehicle.model} ${vehicle.variant}`,
      model_eff: modelEff,
      owner_low: ownerEntry.reported_low,
      owner_high: ownerEntry.reported_high,
      owner_mid: ownerMid,
      data_points: ownerEntry.data_points,
      notes: ownerEntry.notes,
      error_pct: errorPct,
      within_range:
        modelEff >= ownerEntry.reported_low &&
        modelEff <= ownerEntry.reported_high,
    });
  }

  // Sort by absolute error so the best matches are at the top.
  rows.sort((a, b) => Math.abs(a.error_pct) - Math.abs(b.error_pct));

  const withinCount = rows.filter((r) => r.within_range).length;
  const avgAbsError =
    rows.length > 0
      ? rows.reduce((sum, r) => sum + Math.abs(r.error_pct), 0) / rows.length
      : 0;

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
            Model versus owner-reported efficiency: assessing the accuracy of physics-based predictions
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            We compare our physics-based efficiency predictions with real-world figures reported by UK electric vehicle owners on Reddit. All results, including discrepancies, are transparently presented.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-5xl px-5 py-10">
        {/* Summary stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm text-center">
            <p className="text-3xl font-extrabold text-emerald-600">
              {withinCount}/{rows.length}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              predictions within reported range
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm text-center">
            <p className="text-3xl font-extrabold text-sky-600">
              {avgAbsError.toFixed(1)}%
            </p>
            <p className="mt-1 text-sm text-gray-500">
              mean absolute error vs midpoint
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm text-center">
            <p className="text-3xl font-extrabold text-gray-700">
              {rows.reduce((sum, r) => sum + r.data_points, 0)}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              owner data points across {rows.length} models
            </p>
          </div>
        </div>

        {/* Intro prose */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <p>
              While any physics model can generate numerical predictions, the critical question is whether these predictions align with real-world observations. We collected over {rows.reduce((sum, r) => sum + r.data_points, 0)} owner-reported efficiency figures from a UK electric vehicle community thread on Reddit, matched them to our catalogue vehicles, and compared the model&rsquo;s predictions with these reported values.
            </p>
            <p>
              The model operates at 40 mph and 15 degrees Celsius with an 80 kg driver payload, under dry conditions and without preheating. These parameters represent mixed summer driving, which most owners reference when reporting &lsquo;good weather&rsquo; efficiency. No state-of-health adjustment is applied, as efficiency (mi/kWh) is determined by the powertrain and driving conditions rather than remaining battery capacity.
            </p>
            <p>
              When the model prediction falls within the owner-reported range, the corresponding cell is marked green. If it falls outside this range, the magnitude and direction of the discrepancy are indicated. No model parameters have been adjusted to fit these data points. The physics model was constructed using manufacturer specifications and first principles prior to the collection of any owner data.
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
                    Model (mi/kWh)
                  </th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 sm:px-6">
                    Owners (mi/kWh)
                  </th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 sm:px-6">
                    Error
                  </th>
                  <th className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 sm:px-6">
                    n
                  </th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3 sm:px-6 hidden lg:table-cell">
                    Notes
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
                    <td className="text-right tabular-nums px-4 py-3 sm:px-6 text-gray-700 font-medium">
                      {row.model_eff.toFixed(1)}
                    </td>
                    <td className="text-right tabular-nums px-4 py-3 sm:px-6 text-gray-700">
                      {row.owner_low === row.owner_high
                        ? row.owner_low.toFixed(1)
                        : `${row.owner_low.toFixed(1)}-${row.owner_high.toFixed(1)}`}
                    </td>
                    <td
                      className={`text-right tabular-nums font-semibold px-4 py-3 sm:px-6 ${
                        row.within_range
                          ? "text-emerald-600"
                          : Math.abs(row.error_pct) <= 10
                            ? "text-amber-600"
                            : "text-red-600"
                      }`}
                    >
                      {row.within_range ? (
                        <span className="inline-flex items-center gap-1">
                          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          in range
                        </span>
                      ) : (
                        `${row.error_pct > 0 ? "+" : ""}${row.error_pct.toFixed(0)}%`
                      )}
                    </td>
                    <td className="text-center tabular-nums px-4 py-3 sm:px-6 text-gray-500">
                      {row.data_points}
                    </td>
                    <td className="px-4 py-3 sm:px-6 text-gray-500 text-xs hidden lg:table-cell max-w-[240px]">
                      {row.notes}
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
            <h2>What this tells us</h2>
            <p>
              The physics model operates independently of owner-reported data. It calculates efficiency based on each vehicle&rsquo;s mass, drag coefficient, frontal area, tyre rolling resistance, drivetrain efficiency, and heater type. The model&rsquo;s alignment with owner-reported ranges for {withinCount} out of {rows.length} matched vehicles suggests that the underlying physics accurately represent real-world relationships.
            </p>
            <p>
              When the model overestimates efficiency, it is often because the reference speed of 40 mph does not reflect the owner&rsquo;s typical driving conditions. Owners who primarily drive on motorways tend to report lower efficiency than the model predicts at 40 mph. Conversely, when the model underestimates efficiency, it is likely that the owner engages in predominantly urban driving at lower average speeds, where efficiency is generally higher.
            </p>
            <p>
              The broad range observed in owner-reported data (for example, 3.8 to 5.5 mi/kWh for the MG5) aligns with the model&rsquo;s prediction that efficiency is highly dependent on speed. A single &lsquo;lifetime average&rsquo; reported by an owner aggregates various driving conditions into one value, whereas the model enables the separation of these factors.
            </p>
            <h2>Limitations</h2>
            <p>
              This analysis does not constitute a controlled study. Owner-reported figures are self-selected, frequently rounded, and measured using various methods, including trip computers, mobile applications, and manual calculations. Some owners report lifetime averages that include winter conditions, while others report summer peak values. Sample sizes for certain models are limited, and the Reddit community may be biased toward enthusiast drivers who are more attentive to efficiency than the general population.
            </p>
            <p>
              We present this comparison as a meaningful real-world validation: rather than a laboratory test, it assesses whether the model generates results that owners recognise from their own vehicles. For the full details on how the physics model works, see the{" "}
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
              href="/data/real-vs-wltp-range-gap"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Real-world range vs WLTP at every speed
            </Link>
            <Link
              href="/methodology"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              How the physics model works
            </Link>
            <Link
              href="/guides/ev-range-explained"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Real EV range explained
            </Link>
            <Link
              href="/guides/ev-vs-petrol-cost-uk"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              EV vs petrol cost comparison
            </Link>
            <Link
              href="/guides/real-world-ev-efficiency-uk"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Real-world EV efficiency UK
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Explore the model&rsquo;s performance for any vehicle
          </h2>
          <p className="mt-2 text-emerald-100">
            Adjust speed, temperature, and payload parameters to observe how efficiency varies for a specific car.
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
