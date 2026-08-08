import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

export const metadata: Metadata = {
  title: "EV Guides UK: Honest Advice on Range, Cost & Charging",
  description:
    "In-depth guides on electric car ownership in the UK: real range, running cost, charging, tariffs, grants and more. Physics-based, not marketing.",
};

const GUIDES = [
  {
    href: "/guides/ev-range-explained",
    title: "Real EV range explained",
    description: "What actually determines how far you’ll go on a charge: speed, temperature, battery age and driving style.",
    badge: "Range",
    badgeColor: "from-sky-500 to-sky-700",
  },
  {
    href: "/guides/ev-vs-petrol-cost-uk",
    title: "EV vs petrol running cost UK",
    description: "How much cheaper is an EV to run? It depends almost entirely on where you charge. Real numbers, not averages.",
    badge: "Cost",
    badgeColor: "from-emerald-500 to-emerald-700",
  },
  {
    href: "/guides/home-ev-charging-guide",
    title: "Home EV charging guide",
    description: "Installation, costs, tariffs and how to get the cheapest miles. The single biggest lever on EV running cost.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/ev-tariffs-compared",
    title: "Best EV tariffs UK 2026",
    description: "Compare off-peak EV charging rates from every major supplier: EDF, Octopus, E.ON, OVO and more.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/ev-grants-uk",
    title: "EV grants & incentives UK 2026",
    description: "Every discount available: plug-in grant, chargepoint grant, salary sacrifice, BIK and Clean Air Zones.",
    badge: "Cost",
    badgeColor: "from-emerald-500 to-emerald-700",
  },
  {
    href: "/guides/ev-insurance-costs-uk",
    title: "EV insurance costs UK",
    description: "Why EV insurance costs more, which models are cheapest to insure, and how to save.",
    badge: "Cost",
    badgeColor: "from-emerald-500 to-emerald-700",
  },
  {
    href: "/guides/best-used-evs-under-15k",
    title: "Best used EVs under £15,000",
    description: "Every popular used EV under £15k ranked by real range. Honest caveats and a buying checklist.",
    badge: "Practical",
    badgeColor: "from-violet-500 to-violet-700",
  },
  {
    href: "/guides/uk-charging-networks-compared",
    title: "UK charging networks compared",
    description: "Tesla, BP Pulse, InstaVolt, Ionity, Gridserve, Osprey. Real prices per kWh and what to expect.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/ev-road-trip-planning-uk",
    title: "EV road trip planning UK",
    description: "Practical guide to long EV journeys: route planning, the 10–80% rule, and what experienced drivers actually do.",
    badge: "Practical",
    badgeColor: "from-violet-500 to-violet-700",
  },
  {
    href: "/data/real-vs-wltp-range-gap",
    title: "Real vs WLTP range gap",
    description: "Every used EV ranked by how much the WLTP figure overstates real-world range. Live physics-computed data.",
    badge: "Data",
    badgeColor: "from-sky-500 to-sky-700",
  },
  {
    href: "/guides/best-ev-chargers-uk",
    title: "Best home EV chargers UK 2026",
    description: "Ohme, Zappi, Wallbox, Hypervolt and Pod Point compared. Real prices, smart tariff support, and which one saves you the most.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/ev-leasing-vs-buying-uk",
    title: "EV leasing vs buying UK",
    description: "Salary sacrifice, PCP, personal lease or buying used. Real cost comparisons with BIK rates and total four-year spend.",
    badge: "Cost",
    badgeColor: "from-emerald-500 to-emerald-700",
  },
] as const;

export default function GuidesIndex() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-5xl px-5 py-12 pt-24">
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
            Guides & data
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-500 leading-relaxed">
            In-depth articles on EV ownership in the UK. Range, cost, charging,
            tariffs and more. Explained honestly, backed by physics.
          </p>
        </div>
      </div>

      {/* Guide grid */}
      <div className="mx-auto max-w-5xl px-5 py-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition-all duration-200 hover:shadow-md hover:ring-gray-200"
            >
              <span
                className={`inline-flex w-fit items-center rounded-full bg-gradient-to-r ${g.badgeColor} px-2.5 py-0.5 text-[11px] font-semibold text-white`}
              >
                {g.badge}
              </span>
              <h2 className="mt-3 font-bold text-gray-900 leading-snug group-hover:text-emerald-700 transition-colors">
                {g.title}
              </h2>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                {g.description}
              </p>
              <div className="mt-auto flex items-center gap-1 pt-4 text-sm font-medium text-emerald-600 transition-colors group-hover:text-emerald-700">
                Read guide
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transition-transform duration-150 group-hover:translate-x-0.5">
                  <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mx-auto max-w-5xl px-5 pb-10">
        <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See the numbers for your car
          </h2>
          <p className="mt-2 text-emerald-100">
            Pick a model, set your situation, and see physics-based range and running cost.
          </p>
          <Link
            href="/cars"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            Browse models
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="mx-auto max-w-5xl px-5 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} HonestRange. Built on physics, not marketing.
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
