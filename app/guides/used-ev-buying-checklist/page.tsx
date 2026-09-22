import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Guide: Used EV buying checklist.
// Targets: "used electric car buying guide", "what to check before buying a used EV",
// "used EV checklist UK", "buying a second hand electric car",
// "used electric car inspection", "used EV battery check"

export const metadata: Metadata = {
  title: "Used EV Buying Checklist UK: What to Check Before You Buy",
  description:
    "A practical checklist for buying a used electric car in the UK. Battery health, warranty transfer, charging setup, service history, and everything else to inspect before committing.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What should I check before buying a used electric car?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Check battery state of health (SOH), remaining warranty, rapid charge history, service records, tyre condition, charging cable inclusion, 12V battery age, and whether the car supports the charging speed you need at home. Use a diagnostic tool or ask the dealer for an SOH reading before committing.",
      },
    },
    {
      "@type": "Question",
      name: "How do I check the battery health on a used EV?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most EVs show battery health in the dashboard or infotainment system. For Nissan Leafs, count the battery bars or use the LeafSpy app with an OBD2 dongle. For other brands, request a battery health report from the dealer or use brand-specific diagnostic tools. A state of health above 85% after 5 years is typical for a well-maintained EV.",
      },
    },
    {
      "@type": "Question",
      name: "Does the EV battery warranty transfer to a second owner?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most EV battery warranties in the UK transfer automatically to subsequent owners. The warranty clock starts from the original registration date, not the purchase date. Check the specific manufacturer's terms — most offer 8 years or 100,000 miles on the battery, with Hyundai and Kia offering 10 years.",
      },
    },
  ],
};

export default function UsedEvBuyingChecklist() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-3xl px-5 py-12 pt-24">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-sm text-gray-400"
          >
            <Link href="/" className="transition-colors hover:text-emerald-600">
              Home
            </Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <Link href="/guides" className="transition-colors hover:text-emerald-600">
              Guides
            </Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-gray-700 font-medium">Buying Checklist</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-violet-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M5 10l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Practical
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Used EV buying checklist: what to check before you commit
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Buying a used electric car is different from buying a used petrol car.
            The engine and gearbox worries disappear, but battery health, charging
            compatibility and warranty transfer take their place. Here&apos;s
            everything to inspect.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Battery health: the most important check</h2>
            <p>
              Battery state of health (SOH) is the single most important number
              on a used EV. It tells you what percentage of the original capacity
              remains. A car with 90% SOH and a 64 kWh battery effectively has
              57.6 kWh available — which directly determines your real-world range.
            </p>
            <p>
              How to get the number depends on the brand. On a Nissan Leaf, count
              the battery capacity bars on the dashboard (12 bars = 100%, 10 bars
              = roughly 85%) or use the{" "}
              <Link href="/questions/is-a-used-nissan-leaf-battery-still-any-good" className="text-emerald-600 hover:text-emerald-700 font-medium">
                LeafSpy app with an OBD2 dongle
              </Link>{" "}
              for a precise reading. Tesla shows degradation data in the app.
              Hyundai, Kia and most others display it in the infotainment system
              or can provide a dealer battery health certificate.
            </p>
            <p>
              What&apos;s normal? After five to six years, 85 to 92% SOH is
              typical for a liquid-cooled battery (most modern EVs). Air-cooled
              cars like the Nissan Leaf may show 78 to 88% depending on climate
              and rapid charging history. Below 75% SOH, expect noticeably reduced
              range and possible difficulty reselling. See{" "}
              <Link href="/questions/how-much-battery-degradation-is-normal-after-5-years" className="text-emerald-600 hover:text-emerald-700 font-medium">
                how much battery degradation is normal
              </Link>{" "}
              for the full picture.
            </p>

            <h2>Warranty: what transfers and what doesn&apos;t</h2>
            <p>
              Most EV battery warranties transfer automatically to the second
              owner. The warranty clock starts from the car&apos;s original
              registration date, not your purchase date — so a 2020 car with an
              eight-year warranty has coverage until 2028 regardless of how many
              owners it has had.
            </p>
            <p>
              The standard across most manufacturers is 8 years or 100,000 miles,
              guaranteeing at least 70% SOH. Hyundai and Kia offer a class-leading
              10 years. MG offers 7 years but with only 80,000 miles. Check the
              specific terms in our{" "}
              <Link href="/guides/ev-battery-warranty-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV battery warranty guide
              </Link>{" "}
              — the differences matter when you&apos;re buying a car that&apos;s
              already several years old.
            </p>
            <p>
              The vehicle warranty (covering everything except the battery) is
              separate and may not transfer. Some manufacturers offer it; others
              don&apos;t. Check before you buy, and consider an aftermarket
              warranty for older cars.
            </p>

            <h2>Rapid charging history</h2>
            <p>
              A car that spent its life as a taxi or private hire vehicle may have
              been rapid charged hundreds of times. Frequent DC rapid charging at
              50 kW or above generates more heat in the battery than slow home
              charging, and over time this accelerates degradation — particularly
              in air-cooled cars.
            </p>
            <p>
              You can&apos;t always see this in the service history, but some
              cars record the ratio of AC to DC charging sessions. On Teslas, the
              Supercharger count is visible in the app. For other brands, ask the
              seller about typical charging habits. A car that was primarily home
              charged on a 7 kW wallbox is a better bet for long-term battery
              health than one that was rapid charged daily.
            </p>

            <h2>Charging compatibility: check before you buy</h2>
            <p>
              Not all EVs charge at the same speed, and the connector type matters.
              Most modern EVs sold in the UK use CCS (Combined Charging System) for
              rapid charging. Older Nissan Leafs and some early Kia and Hyundai
              models use CHAdeMO, which is being phased out at many public chargers.
              The Renault Zoe uses a Type 2 connector for both AC and DC.
            </p>
            <p>
              For home charging, almost all EVs accept 7 kW AC through a Type 2
              connector, which is the UK standard. But check the car&apos;s maximum
              AC charging speed — some budget models are limited to 3.6 kW or 6.6 kW
              on AC, meaning a 7 kW home charger won&apos;t deliver its full speed.
              See our{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging guide
              </Link>{" "}
              for the full setup picture.
            </p>

            <h2>Service history and MOT</h2>
            <p>
              EVs have far fewer moving parts than petrol cars, so there&apos;s
              less to go wrong mechanically. But they still need servicing: brake
              fluid, cabin filters, coolant (on liquid-cooled models), and software
              updates. A full service history from a franchised or reputable
              independent dealer is a good sign. Gaps in service history should make
              you cautious, just as with any used car.
            </p>
            <p>
              Check the MOT history online at gov.uk. EVs still need an MOT from
              three years old. Look for advisories on suspension, tyres and brakes.
              Brake disc corrosion is common on EVs because regenerative braking
              means the physical brakes are used less often — this is cosmetic in
              most cases but worth checking.
            </p>

            <h2>Tyres: a hidden cost</h2>
            <p>
              EVs are heavier than equivalent petrol cars and deliver instant torque,
              which wears tyres faster. Many EVs use specific low-rolling-resistance
              tyres that cost more to replace. Check the tread depth and age of the
              current tyres, and factor replacement cost into your budget. A set of
              four EV-specific tyres typically costs £400 to £800 depending on size.
            </p>

            <h2>The 12V battery</h2>
            <p>
              Every EV has a small 12V battery that powers the auxiliary systems —
              lights, door locks, the computer that wakes up the main battery. When
              this dies, the car won&apos;t start, even with a fully charged main
              battery. It&apos;s a common failure point, especially on cars over
              four years old. Ask when it was last replaced or check the voltage.
              Replacement costs £100 to £250.
            </p>

            <h2>What to check on the test drive</h2>
            <p>
              Drive the car at a range of speeds: town, A-road and motorway if
              possible. Note the displayed efficiency (mi/kWh) and compare it to
              what you&apos;d expect from our{" "}
              <Link href="/guides/real-world-ev-efficiency-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                real-world efficiency data
              </Link>
              . A car showing significantly worse efficiency than expected may have
              a battery or drivetrain issue.
            </p>
            <p>
              Check that regenerative braking works smoothly across all settings.
              Listen for any unusual noises from the motor or suspension — EVs are
              quiet, so problems that would be masked by engine noise on a petrol
              car are easier to spot. Test the heater and air conditioning, which
              are the biggest auxiliary power draws. And verify that the charging
              port opens, the cable locks properly, and charging actually initiates
              if you can access a charger.
            </p>

            <h2>Cables and accessories</h2>
            <p>
              A used EV should come with at least one charging cable — typically a
              Type 2 to Type 2 cable for public AC chargers or home wallboxes.
              Some also include a three-pin granny cable for emergency charging
              from a domestic socket. If either is missing, budget £150 to £300 for
              a replacement. Check that any included cables are in good condition
              with no damage to the insulation or connectors.
            </p>

            <h2>Quick reference checklist</h2>
            <p>
              Before you sign: get a battery SOH reading, check the remaining
              warranty period and whether it transfers, ask about rapid charging
              history, verify the connector type suits your charging setup, review
              the full service and MOT history, inspect tyres for wear and age,
              check the 12V battery, test drive at multiple speeds, and confirm
              all cables are included. If the seller can&apos;t provide an SOH
              reading, treat that as a red flag.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15,000
            </Link>
            <Link href="/guides/ev-battery-warranty-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV battery warranty by manufacturer
            </Link>
            <Link href="/questions/is-a-used-nissan-leaf-battery-still-any-good" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Is a used Nissan Leaf battery still any good?
            </Link>
            <Link href="/guides/ev-depreciation-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV depreciation and resale value
            </Link>
            <Link href="/guides/home-ev-charging-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Home EV charging guide
            </Link>
            <Link href="/data/real-vs-wltp-range-gap" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Real vs WLTP range gap by model
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Found a car you like? Check the real range first
          </h2>
          <p className="mt-2 text-emerald-100">
            See physics-based range estimates for your speed, temperature and driving style — not the marketing number.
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
          &copy; {new Date().getFullYear()} HonestRange. Built on physics, not marketing.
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
