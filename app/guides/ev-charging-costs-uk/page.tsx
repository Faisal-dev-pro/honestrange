import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Guide: EV charging costs UK – home vs public vs rapid.
// Targets: "how much does it cost to charge an electric car UK",
// "EV charging cost per kWh", "cost to charge electric car at home",
// "public charging cost UK", "rapid charging cost per mile",
// "is it cheaper to charge an EV at home"

export const metadata: Metadata = {
  title: "EV Charging Costs UK 2026: Home vs Public vs Rapid (Real Prices)",
  description:
    "What it actually costs to charge an electric car in the UK in 2026. Home charging at 8p/kWh vs public at 54p/kWh vs rapid at 77p/kWh. Cost per mile, cost per full charge, and how to keep bills low.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does it cost to charge an electric car at home in the UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "On the standard energy price cap rate of about 26p per kWh, a full charge on a 60 kWh battery costs roughly £15.60 and gives you about 200 miles. On a dedicated EV tariff with off-peak rates of 8 to 9p per kWh, the same charge costs about £5 and works out at roughly 2 to 3p per mile. Home charging is by far the cheapest way to run an EV.",
      },
    },
    {
      "@type": "Question",
      name: "How much does public EV charging cost in the UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Public charging costs vary a lot by speed and network. Slow and fast chargers (up to 50 kW) average about 54p per kWh. Rapid and ultra-rapid chargers (50 kW and above) average about 77p per kWh. Tesla Superchargers cost about 46p per kWh for Tesla owners and 63p per kWh for everyone else. A full charge on a rapid charger costs £35 to £50.",
      },
    },
    {
      "@type": "Question",
      name: "Is it cheaper to charge an electric car at home or at a public charger?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Home charging is much cheaper. On an off-peak EV tariff at 8p per kWh, charging costs about 2 to 3p per mile. A rapid public charger at 77p per kWh costs about 20 to 25p per mile, which is close to petrol costs. The saving from home charging is the biggest financial advantage of owning an EV.",
      },
    },
  ],
};

export default function EvChargingCostsUk() {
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
            <span className="text-gray-700 font-medium">Charging Costs</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M10 2v6l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Charging
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            EV charging costs UK: home vs public vs rapid (real prices)
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            The cost of charging an electric car ranges from 2p per mile at
            home to 25p per mile on a rapid charger. That&apos;s a massive
            spread. Here&apos;s what you&apos;ll actually pay, and how to
            keep your bills as low as possible.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Home charging: the cheapest option by far</h2>
            <p>
              If you can charge at home, that&apos;s where you&apos;ll do 80 to
              90% of your charging. Plug in when you get home, wake up to a
              full battery. The cost depends on your electricity rate.
            </p>
            <p>
              On the standard energy price cap (about 26p per kWh as of late
              2026), charging a car with a 60 kWh battery from empty to full
              costs roughly <strong>£15.60</strong>. That gives you about 200
              miles of real-world range, working out at about{" "}
              <strong>8p per mile</strong>.
            </p>
            <p>
              But you can do much better. Dedicated EV tariffs from suppliers
              like Octopus, OVO and Scottish Power offer off-peak rates of{" "}
              <strong>8 to 9p per kWh</strong>, usually between midnight and
              5am. On these tariffs, the same 60 kWh charge costs about{" "}
              <strong>£5</strong>, which is roughly{" "}
              <strong>2 to 3p per mile</strong>. That&apos;s the number that
              makes EVs so cheap to run. See our{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging guide
              </Link>{" "}
              for how to set this up.
            </p>
            <p>
              You&apos;ll need a home wallbox (7 kW is the standard) to use
              these tariffs properly, because the charger needs a timer to
              start at the off-peak window. A wallbox costs about £800 to
              £1,200 installed, and there&apos;s a government grant of up to
              £500 for eligible installations. See our{" "}
              <Link href="/guides/ev-charger-installation-cost" className="text-emerald-600 hover:text-emerald-700 font-medium">
                charger installation cost guide
              </Link>{" "}
              for the details.
            </p>

            <h2>Public charging: the costs you need to know</h2>
            <p>
              Public charging is more expensive than home charging. How much
              more depends on the charger speed. The UK average prices as of
              mid-2026 (from Zapmap&apos;s charging price index) are:
            </p>
            <p>
              <strong>Slow and fast chargers (up to 50 kW):</strong> about{" "}
              <strong>54p per kWh</strong> on average. These are the chargers
              you find at supermarkets, car parks and on-street lamp post
              chargers. A full 60 kWh charge costs about £32. That works out
              at roughly <strong>16p per mile</strong>.
            </p>
            <p>
              <strong>Rapid and ultra-rapid chargers (50 kW+):</strong> about{" "}
              <strong>77p per kWh</strong> on average. These are the motorway
              services and dedicated charging hubs. A full charge costs about
              £46. That&apos;s roughly <strong>23p per mile</strong>, which is
              getting close to petrol territory.
            </p>
            <p>
              <strong>Tesla Superchargers:</strong> about{" "}
              <strong>46p per kWh</strong> for Tesla owners and{" "}
              <strong>63p per kWh</strong> for everyone else. Tesla&apos;s
              network is one of the cheapest rapid options and the most
              reliable.
            </p>
            <p>
              The trick is that you rarely charge from empty to full on a
              public charger. Most rapid charging sessions go from 20% to 80%,
              which is about 60% of the battery. On a 60 kWh car that&apos;s
              36 kWh, costing about £28 at rapid prices. Still expensive
              compared to home, but cheaper than the headline full-charge
              number suggests.
            </p>

            <h2>Cost per mile compared to petrol</h2>
            <p>
              Here&apos;s the honest comparison. A typical petrol car doing 40
              mpg at current fuel prices costs about{" "}
              <strong>17 to 20p per mile</strong> in fuel. An EV charged at
              home on an off-peak tariff costs{" "}
              <strong>2 to 3p per mile</strong>. That&apos;s an 85 to 90%
              saving on fuel.
            </p>
            <p>
              On the standard home rate (26p/kWh), it&apos;s about{" "}
              <strong>8p per mile</strong>, still less than half the petrol
              cost. On a public fast charger at 54p/kWh, it&apos;s about{" "}
              <strong>16p per mile</strong>, similar to a very efficient
              petrol car. On a rapid charger at 77p/kWh, it&apos;s about{" "}
              <strong>23p per mile</strong>, which matches or slightly exceeds
              petrol.
            </p>
            <p>
              The message is clear: EVs save you a fortune if you charge at
              home. If you rely entirely on public rapid chargers, the fuel
              saving mostly disappears. This is why we always recommend having{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging
              </Link>{" "}
              sorted before buying an EV. If you can&apos;t charge at home,
              read our guide on{" "}
              <Link href="/guides/charging-ev-without-driveway" className="text-emerald-600 hover:text-emerald-700 font-medium">
                charging without a driveway
              </Link>{" "}
              for alternatives.
            </p>

            <h2>How to keep charging costs low</h2>
            <p>
              <strong>Get an EV tariff.</strong> This is the single biggest
              thing you can do. An off-peak rate of 8 to 9p per kWh versus the
              standard 26p/kWh cuts your charging bill by two thirds. Most EV
              tariffs require a smart meter and a compatible charger with a
              built-in timer.
            </p>
            <p>
              <strong>Charge to 80% most of the time.</strong> Charging from
              80% to 100% is slow and puts more stress on the battery. For
              daily driving, 80% is plenty. Save 100% charges for the night
              before a long trip.
            </p>
            <p>
              <strong>Use free chargers when you can.</strong> Some
              supermarkets (Lidl, Tesco, Asda) and workplaces offer free
              charging. It&apos;s usually slow (7 to 22 kW), but if you&apos;re
              there for an hour doing your shopping, you can pick up 20 to 30
              miles of range for nothing.
            </p>
            <p>
              <strong>Get a charging subscription.</strong> Networks like
              Osprey, BP Pulse and Ionity offer monthly subscriptions that
              reduce per-kWh rates. If you do a lot of public charging (over
              100 kWh a month), these can save you 10 to 20%. If you rarely
              use public chargers, they&apos;re not worth it.
            </p>
            <p>
              <strong>Avoid motorway services chargers.</strong> These are
              almost always the most expensive. Charging hubs just off the
              motorway are often 10 to 20p per kWh cheaper for the same
              speed. Apps like Zapmap and A Better Routeplanner show prices
              before you arrive.
            </p>

            <h2>What about charging at work?</h2>
            <p>
              Workplace charging is tax-free. If your employer provides
              charging at work, it&apos;s not treated as a benefit in kind,
              so you pay no tax on the electricity. This makes workplace
              charging effectively free (to you). It&apos;s worth asking your
              employer about it, especially since the Workplace Charging
              Scheme gives them a grant of up to £500 per socket.
            </p>

            <h2>The full running cost picture</h2>
            <p>
              Charging is the biggest running cost for an EV, but it&apos;s
              not the only one. Road tax, insurance, servicing and
              depreciation all factor in. For the complete picture, including
              how charging costs compare to petrol across different models,
              use our{" "}
              <Link href="/compare" className="text-emerald-600 hover:text-emerald-700 font-medium">
                TCO comparison tool
              </Link>{" "}
              or read the{" "}
              <Link href="/guides/ev-vs-petrol-cost-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV vs petrol running cost guide
              </Link>
              .
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/home-ev-charging-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Home EV charging guide
            </Link>
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/guides/ev-charger-installation-cost" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV charger installation cost
            </Link>
            <Link href="/guides/charging-ev-without-driveway" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Charging without a driveway
            </Link>
            <Link href="/guides/ev-road-trip-planning-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV road trip planning UK
            </Link>
            <Link href="/guides/ev-salary-sacrifice-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV salary sacrifice explained
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See the real running cost for any model
          </h2>
          <p className="mt-2 text-emerald-100">
            Charging cost depends on efficiency. Check real-world kWh per mile for any EV in our catalogue, then compare total cost against petrol.
          </p>
          <Link
            href="/compare"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            Compare models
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
