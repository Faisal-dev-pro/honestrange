import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Road trip / long-distance EV driving cluster.
// Targets: "EV road trip planning UK", "long distance electric car UK",
// "how to drive an EV long distance", "EV motorway range trip planning"

export const metadata: Metadata = {
  title: "EV Road Trip Planning UK: How to Drive Long Distance in an Electric Car",
  description:
    "Practical guide to long EV journeys in the UK: route planning, charging stops, motorway range, and what experienced EV drivers actually do. No sugar-coating.",
};

export default function EvRoadTripPlanningUk() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-3xl px-5 py-12 pt-24">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-emerald-600">Home</Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-gray-700 font-medium">Guide</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-violet-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 4v2M10 14v2M4 10h2M14 10h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M10 10l3-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Practical
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            EV road trip planning UK: how to drive long distance in an electric car
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            A 300-mile trip in an EV needs planning that a petrol car doesn&apos;t. But the
            planning takes five minutes, and the stops add 30&ndash;45 minutes. Here&apos;s
            what actually works, from people who do it regularly.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>The honest truth about long EV journeys</h2>
            <p>
              They&apos;re different, not impossible. A 300-mile trip needs planning that a
              petrol car doesn&apos;t. You&apos;ll stop at least once to charge, you need to
              know where that stop is, and you need to know your car&apos;s real motorway range
              , not the WLTP number on the sticker.
            </p>
            <p>
              But the planning takes five minutes, and the stops add 30&ndash;45 minutes to a
              journey that was already going to take four or five hours. Most people adapt fast.
              After two or three trips, it becomes as routine as filling up with petrol, just
              with a coffee break built in.
            </p>

            <h2>Plan your stops before you leave</h2>
            <p>
              Use <strong>Zap-Map</strong> or <strong>A Better Routeplanner (ABRP)</strong>.
              Both let you enter your car model, your starting state of charge, and your
              destination. They&apos;ll tell you where to stop, how long to charge, and what
              you&apos;ll arrive with.
            </p>
            <p>
              Set your car&apos;s real range, not WLTP. Target an arrival state of charge of
              15&ndash;20%, enough to reach an alternative charger if your planned one is
              broken or busy. Plan to charge from 10&ndash;80% at each stop, which is the
              fastest charging window. On motorways, aim for a stop every 100&ndash;150 miles
              depending on your car&apos;s real range.
            </p>

            <h2>The 10&ndash;80% rule and why it matters</h2>
            <p>
              Charging slows dramatically above 80%. A 20&ndash;80% charge on a modern EV
              might take 25 minutes at a 150 kW rapid charger. Going from 80&ndash;100% can
              take another 30 minutes or more, because the battery management system throttles
              the power to protect the cells.
            </p>
            <p>
              The maths is clear: <strong>two short stops beat one long one</strong>. Charge
              to 80%, drive another leg, charge to 80% again. You&apos;ll spend less total
              time charging and cover the same distance. For detailed charge-time figures, see{" "}
              <Link href="/questions/how-long-does-it-take-to-rapid-charge-from-20-to-80-percent" className="text-emerald-600 hover:text-emerald-700 font-medium">
                how long does it take to rapid charge from 20 to 80 percent
              </Link>.
            </p>

            <h2>Motorway range: the number that matters</h2>
            <p>
              At 70 mph, most EVs achieve 60&ndash;70% of their WLTP range. A car rated at
              250 miles WLTP might realistically do 160&ndash;175 miles at motorway speed in
              winter. This is the figure you need to plan from, not the headline number.
            </p>
            <p>
              Aerodynamic drag rises with the cube of speed, so the difference between 60 and
              70 mph is larger than you&apos;d expect. Add a headwind and it gets worse. Our{" "}
              <Link href="/guides/ev-range-explained" className="text-emerald-600 hover:text-emerald-700 font-medium">
                real EV range explained
              </Link>{" "}
              guide covers the physics in detail, and every car page on HonestRange shows a
              separate motorway range figure.
            </p>

            <h2>Which chargers to use on a long trip</h2>
            <p>
              Stick to rapid chargers rated at <strong>50 kW or above</strong> on motorways.
              The main networks you&apos;ll encounter are:
            </p>
            <p>
              <strong>Tesla Superchargers</strong> (now open to non-Tesla cars at most UK
              sites), <strong>Gridserve Electric Highway</strong> (most motorway services),{" "}
              <strong>Ionity</strong> (up to 350 kW at selected locations),{" "}
              <strong>BP Pulse</strong> (widespread, variable speeds), and{" "}
              <strong>InstaVolt</strong> (contactless, no app needed).
            </p>
            <p>
              Check charger availability before setting off. Zap-Map shows live status for most
              networks. Having a backup stop in mind is always wise: broken chargers are the
              main frustration on long trips, not range itself. For a deeper comparison, see{" "}
              <Link href="/guides/uk-charging-networks-compared" className="text-emerald-600 hover:text-emerald-700 font-medium">
                UK charging networks compared
              </Link>.
            </p>

            <h2>Winter road trips</h2>
            <p>
              Cold weather drops range further and slows charging slightly. The battery needs
              to warm up before it can accept full charging power, so your first rapid charge
              on a cold morning may be slower than expected.
            </p>
            <p>
              <strong>Preheat the car while still plugged in</strong>. This uses grid
              electricity instead of battery range to warm both the cabin and the battery.
              Allow 10&ndash;15% more stops or shorter legs in winter compared to summer.
              For specific figures, see{" "}
              <Link href="/questions/how-much-range-do-you-lose-in-an-ev-in-winter" className="text-emerald-600 hover:text-emerald-700 font-medium">
                how much range do EVs lose in winter
              </Link>.
            </p>

            <h2>What experienced EV drivers actually do</h2>
            <p>
              Most combine the charging stop with a coffee or loo break. You were going to stop
              anyway on a four-hour drive. The difference is that now the stop has a purpose
              and a predictable duration. After a few trips, it becomes routine.
            </p>
            <p>
              The anxiety is almost always worse than the reality. The main frustration
              experienced drivers report is <strong>broken chargers</strong>, not range.
              That&apos;s why checking Zap-Map status before arriving at a charger is the
              single most useful habit to build. If a charger shows as out of service, move
              to your backup. It&apos;s five minutes of replanning, not a crisis.
            </p>

            <h2>When a long trip genuinely isn&apos;t practical</h2>
            <p>
              If your car has sub-120 mile real motorway range, think early Nissan Leaf
              (24 kWh or 30 kWh), Renault ZE, or Smart EQ, trips over 200 miles become
              genuinely tedious. You&apos;ll need three or four stops, some of them on
              50 kW chargers that aren&apos;t fast enough to make the maths work comfortably.
            </p>
            <p>
              Be honest with yourself about how often you make these trips. If it&apos;s
              twice a year, hiring a petrol car might be cheaper and simpler than buying a
              bigger-battery EV you don&apos;t need the rest of the time. If it&apos;s every
              week, you need a car with at least 150 miles of real motorway range and access
              to 100 kW+ chargers on your route.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/questions/how-far-can-an-electric-car-really-go-on-the-motorway" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How far can an EV go on the motorway?
            </Link>
            <Link href="/guides/ev-range-explained" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Real EV range explained
            </Link>
            <Link href="/guides/uk-charging-networks-compared" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              UK charging networks compared
            </Link>
            <Link href="/questions/is-it-worth-preheating-your-ev-in-winter" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Is it worth preheating in winter?
            </Link>
            <Link href="/data/real-vs-wltp-range-gap" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Real vs WLTP range gap data
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15,000
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Check your car&apos;s real motorway range
          </h2>
          <p className="mt-2 text-emerald-100">
            See physics-based range at 70 mph, the number that actually matters for road trip planning.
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
        <div className="mx-auto max-w-3xl px-5 text-center text-sm text-gray-400">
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
