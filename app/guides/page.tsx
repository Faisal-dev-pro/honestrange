import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

export const metadata: Metadata = {
  title: "EV Guides UK: Honest Advice on Range, Cost & Charging",
  description:
    "Detailed guides on owning an electric car in the UK, covering real range, running costs, charging, tariffs, grants, and more. All information is based on science, not marketing.",
};

const GUIDES = [
  {
    href: "/guides/ev-range-explained",
    title: "Real EV range explained",
    description: "Find out what really affects how far you can drive on a charge, including speed, temperature, battery age, and how you drive.",
    badge: "Range",
    badgeColor: "from-sky-500 to-sky-700",
  },
  {
    href: "/guides/ev-vs-petrol-cost-uk",
    title: "EV vs petrol running cost UK",
    description: "How much can you actually save with an EV? It mostly depends on where you charge. We use real numbers, not just averages.",
    badge: "Cost",
    badgeColor: "from-emerald-500 to-emerald-700",
  },
  {
    href: "/guides/home-ev-charging-guide",
    title: "Home EV charging guide",
    description: "Learn about installation, costs, tariffs, and how to get the lowest price per mile. Charging at home is the biggest factor in EV running costs.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/ev-tariffs-compared",
    title: "Best EV tariffs UK 2026",
    description: "Compare off-peak charging rates from all major suppliers, including EDF, Octopus, E.ON, OVO, and others.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/ev-grants-uk",
    title: "EV grants & incentives UK 2026",
    description: "See all available discounts, including plug-in grants, chargepoint grants, salary sacrifice, BIK, and Clean Air Zones.",
    badge: "Cost",
    badgeColor: "from-emerald-500 to-emerald-700",
  },
  {
    href: "/guides/ev-insurance-costs-uk",
    title: "EV insurance costs UK",
    description: "Find out why EV insurance can be higher, which models are cheapest to insure, and tips to save money.",
    badge: "Cost",
    badgeColor: "from-emerald-500 to-emerald-700",
  },
  {
    href: "/guides/best-used-evs-under-15k",
    title: "Best used EVs under £15,000",
    description: "We rank every popular used EV under £15,000 by real range, with honest notes and a helpful buying checklist.",
    badge: "Practical",
    badgeColor: "from-violet-500 to-violet-700",
  },
  {
    href: "/guides/uk-charging-networks-compared",
    title: "UK charging networks compared",
    description: "Compare Tesla, BP Pulse, InstaVolt, Ionity, Gridserve, and Osprey. See real prices per kWh and what you can expect.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/ev-road-trip-planning-uk",
    title: "EV road trip planning UK",
    description: "A practical guide for long EV journeys, including route planning, the 10-80% rule, and real tips from experienced drivers.",
    badge: "Practical",
    badgeColor: "from-violet-500 to-violet-700",
  },
  {
    href: "/data/real-vs-wltp-range-gap",
    title: "Real vs WLTP range gap",
    description: "We rank every used EV by how much the WLTP figure overstates real-world range, using live data based on physics.",
    badge: "Data",
    badgeColor: "from-sky-500 to-sky-700",
  },
  {
    href: "/data/model-vs-owner-efficiency",
    title: "Model vs owner-reported efficiency",
    description: "Our physics model predictions compared side by side with real-world efficiency figures reported by UK EV owners on Reddit.",
    badge: "Data",
    badgeColor: "from-sky-500 to-sky-700",
  },
  {
    href: "/guides/real-world-ev-efficiency-uk",
    title: "Real-world EV efficiency UK",
    description: "What UK owners actually get: summer vs winter, motorway vs urban, heat pump vs PTC, and aerodynamic cars vs SUVs.",
    badge: "Efficiency",
    badgeColor: "from-sky-500 to-sky-700",
  },
  {
    href: "/guides/best-ev-chargers-uk",
    title: "Best home EV chargers UK 2026",
    description: "Compare Ohme, Zappi, Wallbox, Hypervolt, and Pod Point. See real prices, smart tariff support, and which charger saves you the most.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/ev-leasing-vs-buying-uk",
    title: "EV leasing vs buying UK",
    description: "Compare salary sacrifice, PCP, personal leasing, or buying used. We show real cost comparisons, including BIK rates and total four-year costs.",
    badge: "Cost",
    badgeColor: "from-emerald-500 to-emerald-700",
  },
  {
    href: "/guides/best-small-evs-uk",
    title: "Best small electric cars UK",
    description: "The best small EVs you can buy new and used in the UK, with prices, real range figures, and running costs compared.",
    badge: "Practical",
    badgeColor: "from-violet-500 to-violet-700",
  },
  {
    href: "/guides/chinese-evs-uk",
    title: "Chinese electric cars UK",
    description: "Every Chinese EV on sale in the UK: BYD, MG, Leapmotor, and more. Prices, range, safety ratings, and warranty compared.",
    badge: "Practical",
    badgeColor: "from-violet-500 to-violet-700",
  },
  {
    href: "/guides/octopus-energy-ev-guide",
    title: "Octopus Energy EV guide",
    description: "Everything Octopus offers EV drivers: Intelligent Go, Octopus Go, Electroverse, compatible chargers, and whether it's worth switching.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/ev-charger-installation-cost",
    title: "EV charger installation cost UK",
    description: "How much does it cost to install a home EV charger? Typical prices from £800 to £1,500 fitted, plus grants and requirements.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/ev-charging-cables-guide",
    title: "EV charging cables guide",
    description: "Type 1 vs Type 2, tethered vs untethered, and what cable you actually need. A plain-English guide to EV charging connectors.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/charging-ev-without-driveway",
    title: "How to charge an EV without a driveway",
    description: "Every charging option for UK drivers without off-street parking: on-street chargers, workplace charging, public networks, and the honest cost comparison.",
    badge: "Charging",
    badgeColor: "from-amber-500 to-amber-700",
  },
  {
    href: "/guides/best-evs-low-mileage",
    title: "Best EVs for low mileage drivers",
    description: "Is an EV worth it if you don't drive much? The best picks for low mileage, and the honest maths on when switching saves money.",
    badge: "Practical",
    badgeColor: "from-violet-500 to-violet-700",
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
            Clear articles about owning an electric vehicle in the UK. We cover range, costs, charging, tariffs, and other key topics. Every explanation is open and based on science.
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
            Choose a model, enter your details, and see range and running costs based on real physics.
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
