import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Charging cluster.
// Targets: "home EV charging UK guide", "do I need a home charger for EV",
// "EV charger installation cost UK", "best EV tariff UK", "7kW home charger"

export const metadata: Metadata = {
  title: "Home EV Charging Guide UK: Costs, Tariffs & What You Need",
  description:
    "Everything you need to know about charging an EV at home in the UK: requirements, installation costs, tariffs, 7 kW vs 22 kW, and how to charge without a driveway. Honest advice.",
};

export default function HomeEvChargingGuide() {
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

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M11 2L3 12h7l-1 6 8-10h-7l1-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Charging
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Home EV charging in the UK: what you need, what it costs, and how to get the cheapest miles
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            A home charger plus a cheap tariff is the single biggest lever on EV running cost.
            Here&apos;s the honest breakdown of installation, equipment and electricity rates.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Do you need a home charger?</h2>
            <p>
              You don&apos;t strictly <em>need</em> one. You can technically charge from a
              three-pin socket. But a dedicated 7 kW home charger charges most cars fully
              overnight and, critically, unlocks the cheap off-peak EV tariffs that make
              electric driving genuinely cheap. Without one, you lose the biggest financial
              advantage of owning an EV.
            </p>
            <p>
              See{" "}
              <Link href="/questions/do-you-need-a-home-charger-installed" className="text-emerald-600 hover:text-emerald-700 font-medium">
                do you need a home charger installed?
              </Link>{" "}
              for the full picture.
            </p>

            <h2>Home EV charger requirements: what you need before installation</h2>
            <p>
              Before you book an installer, there are a few things your property needs.
              Most homes tick every box, but it&apos;s worth checking upfront so there
              are no surprises on installation day.
            </p>
            <p>
              <strong>Off-street parking.</strong> You need a driveway, garage, or
              allocated parking bay where the charger can be wall-mounted within cable
              reach of the car. A charging cable trailing across a public pavement is
              not permitted under the Highways Act.
            </p>
            <p>
              <strong>Adequate electrical supply.</strong> A 7 kW charger draws about
              32 amps. Most UK homes have a 60 A or 80 A main fuse. If your home is
              on an older 60 A supply, the installer may need to request an upgrade
              from your distribution network operator (DNO) — this is free but can
              take a few weeks.
            </p>
            <p>
              <strong>Consumer unit with space for a dedicated circuit.</strong> The
              charger needs its own MCB (miniature circuit breaker) in your consumer
              unit. If the board is full, the installer can add a small secondary
              board. Older fuse boxes may need replacing entirely, which adds to the
              cost.
            </p>
            <p>
              <strong>Wi-Fi signal at the charger location.</strong> All new home
              chargers sold in the UK must be &ldquo;smart&rdquo; under the Electric
              Vehicles (Smart Charge Points) Regulations 2021. They need a Wi-Fi
              connection to schedule charging for off-peak hours and to comply with
              the regulations. If your Wi-Fi doesn&apos;t reach the driveway, a
              plug-in range extender usually solves it.
            </p>
            <p>
              <strong>Certified installer.</strong> Home charger installation is
              notifiable electrical work under Part P of the Building Regulations.
              Your installer must be registered with a competent person scheme such
              as NICEIC, NAPIT, or ELECSA. They&apos;ll handle the DNO notification
              and issue you an electrical installation certificate.
            </p>
            <p>
              For a detailed breakdown of what each of these costs, see our{" "}
              <Link href="/guides/ev-charger-installation-cost" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV charger installation cost guide
              </Link>.
            </p>

            <h2>Installation: what it costs and what&apos;s involved</h2>
            <p>
              A typical 7 kW home charger installation costs between £800 and £1,200 fully
              fitted. The{" "}
              <Link href="/guides/ev-grants-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">EV chargepoint grant</Link>{" "}
              can knock up to £350 off that if you qualify. The main variable is cable routing: a simple run from your consumer
              unit to a driveway wall is the cheapest. If the charger needs to go further or
              the supply needs upgrading, costs rise.
            </p>
            <p>
              Most installations take half a day. You&apos;ll need off-street parking: a
              driveway, garage or allocated bay. The installer will check your electrical
              supply is adequate and register the charger with your distribution network
              operator.
            </p>

            <h2>The right tariff: where the savings actually come from</h2>
            <p>
              The cheapest EV miles come from a dedicated overnight tariff, sometimes called
              an &ldquo;EV tariff&rdquo; or an off-peak rate. See our{" "}
              <Link href="/guides/ev-tariffs-compared" className="text-emerald-600 hover:text-emerald-700 font-medium">EV tariffs comparison</Link>{" "}
              for a full side-by-side of the main UK options. These give you several hours of
              electricity at a significantly lower rate than the standard price cap, timed to
              charge the car while you sleep.
            </p>
            <p>
              The difference is large. On a cheap EV tariff, charging a 60 kWh car from empty
              costs a few pounds. On the standard rate it costs several times more. And on
              public rapid chargers it costs more again. This is the single biggest variable
              in EV running cost, bigger than which car you buy, and it&apos;s why we built
              the tariff comparison into every{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>.
            </p>

            <h2>7 kW vs 22 kW: which speed do you need?</h2>
            <p>
              Almost every UK home has a single-phase supply, which limits a home charger to
              7 kW. That&apos;s plenty. It adds roughly 25 to 30 miles of range per hour,
              meaning a full charge overnight is easy for any car up to about 80 kWh.
              For help choosing hardware, see our{" "}
              <Link href="/guides/best-ev-chargers-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">best EV chargers guide</Link>.
            </p>
            <p>
              Three-phase 22 kW chargers exist but require a three-phase supply (rare in UK
              homes) and a car that can accept three-phase AC (also uncommon in the used
              market). For the vast majority of buyers, 7 kW is the right choice.
            </p>

            <h2>How to charge an EV without a driveway</h2>
            <p>
              Without off-street parking, a home wallbox is not an option. But you can still
              run an EV — plenty of people do. Your main alternatives are workplace charging,
              on-street lamppost chargers (councils across the UK are rolling these out),
              supermarket destination chargers, and community charging hubs. Some local
              authorities also offer grants for on-street residential charging points.
            </p>
            <p>
              The running cost depends heavily on which of these you can access regularly.
              Workplace and destination AC chargers are the next best thing to home charging.
              Relying solely on public rapid chargers changes the cost equation significantly
              and may erode the financial advantage of an EV.
            </p>
            <p>
              We cover this honestly in{" "}
              <Link href="/questions/can-i-charge-an-electric-car-without-a-driveway" className="text-emerald-600 hover:text-emerald-700 font-medium">
                can I charge without a driveway?
              </Link>{" "}
              and{" "}
              <Link href="/questions/should-i-buy-an-ev-if-i-can-only-charge-in-public" className="text-emerald-600 hover:text-emerald-700 font-medium">
                should I buy an EV if I can only charge in public?
              </Link>
            </p>

            <h2>Overnight charging and battery health</h2>
            <p>
              Charging slowly at 7 kW overnight is the gentlest thing you can do for an EV
              battery. It generates less heat than rapid charging and keeps the pack in the
              moderate state-of-charge range that maximises long-term health. Cars with
              active liquid cooling handle all charging well; air-cooled cars like the early
              Nissan Leaf benefit most from slow, overnight sessions.
            </p>
            <p>
              For more on how charging affects battery life, see{" "}
              <Link href="/questions/how-much-battery-degradation-is-normal-after-5-years" className="text-emerald-600 hover:text-emerald-700 font-medium">
                how much degradation is normal after 5 years
              </Link>.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/questions/how-much-does-it-cost-to-charge-an-electric-car-at-home" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much does it cost to charge at home?
            </Link>
            <Link href="/questions/whats-the-cheapest-way-to-charge-an-ev-overnight" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Cheapest way to charge an EV overnight
            </Link>
            <Link href="/questions/how-long-does-it-take-to-rapid-charge-from-20-to-80-percent" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How long does a rapid charge take?
            </Link>
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/guides/best-ev-chargers-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best EV chargers UK
            </Link>
            <Link href="/guides/ev-tariffs-compared" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV tariffs compared
            </Link>
            <Link href="/guides/ev-grants-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV grants guide
            </Link>
            <Link href="/compare" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              TCO comparison tool
            </Link>
            <Link href="/guides/ev-road-tax-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV road tax UK guide
            </Link>
            <Link href="/guides/used-ev-buying-checklist" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Used EV buying checklist
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See how charging choice affects your cost
          </h2>
          <p className="mt-2 text-emerald-100">
            Switch between driveway, on-street and no home charging on any car page to see the real monthly difference.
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
