import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Cost cluster.
// Targets: "EV vs petrol cost UK", "is an electric car cheaper to run",
// "electric car running cost comparison", "EV monthly cost UK 2026"

export const metadata: Metadata = {
  title: "EV vs Petrol Running Cost UK (2026): Honest Comparison",
  description:
    "EV vs petrol running costs compared: cost per mile, monthly bills, and total ownership. The answer depends on your tariff. Real UK figures from our physics model, not marketing claims.",
};

export default function EvVsPetrolCostUk() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much cheaper is an electric car to run than petrol in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "On a cheap overnight EV tariff (around 7p per kWh), an electric car costs roughly 1 to 2 pence per mile to run, compared to 12 to 18 pence per mile for a typical petrol car. That is an annual saving of around £1,000 to £1,500 for an average driver doing 8,000 miles per year."
        }
      },
      {
        "@type": "Question",
        "name": "What are the running costs of an EV compared to a petrol car?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "EV running costs include electricity, road tax (VED), insurance, and servicing. Electricity is the biggest variable: home charging on an off-peak tariff is far cheaper than public charging. Servicing costs are lower because EVs have fewer moving parts. Road tax for EVs increases from 2025."
        }
      },
      {
        "@type": "Question",
        "name": "Is it worth switching from petrol to electric in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For most UK drivers who can charge at home on an off-peak tariff, an EV will save money compared to a petrol car. The savings are largest if you drive 8,000 or more miles per year. If you rely entirely on public rapid chargers, the cost advantage is smaller and may disappear for some models."
        }
      },
      {
        "@type": "Question",
        "name": "How much does it cost to charge an electric car at home in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "On a dedicated EV tariff with off-peak rates of around 7p per kWh, charging a typical 60 kWh battery from 10 to 80 percent costs about £3. On a standard domestic tariff at around 24p per kWh, the same charge costs about £10. Smart chargers can automatically schedule charging during the cheapest hours."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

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

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M10 2v16M14 5H8a3 3 0 000 6h4a3 3 0 010 6H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Cost
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            EV vs petrol running cost in the UK: an honest comparison
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            The answer is not always that an EV is cheaper. It mostly depends on where
            you charge. Here is the real breakdown.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>The tariff decides everything</h2>
            <p>
              If you charge your car at home using a cheap overnight{" "}
              <Link href="/guides/ev-tariffs-compared" className="text-emerald-600 hover:text-emerald-700 font-medium">EV tariff</Link>,
              running an electric car costs much less per mile than petrol. On off-peak home
              rates, a typical EV costs just a few pence per mile for energy, while a 40 mpg
              petrol car at current pump prices costs several times more.
            </p>
            <p>
              However, if you use public rapid chargers, the situation changes. Rapid chargers
              are the most expensive way to charge an EV, and the cost per mile can get close
              to that of petrol. This is why we do not give a single &apos;average cost&apos;
              figure, as it would not be accurate for most people.
            </p>

            <h2>Cost per mile: electric car vs petrol</h2>
            <p>
              On a cheap overnight EV tariff at around 7p/kWh, a typical electric car
              costs roughly 2 to 3p per mile for energy. A 40 mpg petrol car at current
              pump prices of around 140p per litre costs about 16p per mile. That&apos;s a
              five-to-one difference in the best case.
            </p>
            <p>
              On a standard electricity rate at 24.50p/kWh, the EV cost rises to about
              7 to 8p per mile, still half the cost of petrol. On public rapid chargers at
              around 79p/kWh, the EV costs over 20p per mile, at which point it&apos;s not
              far from petrol and the financial case for switching gets much weaker.
            </p>

            <h2>Three charging scenarios compared</h2>
            <p>
              Every{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>{" "}
              on HonestRange computes your monthly running cost against a petrol comparator
              across three scenarios:
            </p>
            <p>
              <strong>Home off-peak</strong>: This is by far the cheapest option. If you have a
              driveway with a 7 kW home charger and a dedicated EV tariff, your cost per mile
              is very low. The headlines about EVs being cheap are true in this situation.
            </p>
            <p>
              <strong>Home standard rate</strong>: This is still cheaper than petrol for most
              cars, but the difference is much smaller. Without an EV tariff, you pay the
              standard rate set by the price cap, which is several times higher than the
              off-peak rate.
            </p>
            <p>
              <strong>Public rapid only</strong>: Here is the honest truth. If you rely only on
              public rapid chargers, the savings compared to petrol can become so small that an
              EV might not save you much money. We are upfront about this, as most sources are
              not.{" "}
              <Link href="/questions/should-i-buy-an-ev-if-i-can-only-charge-in-public" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Should you buy an EV if you can only use public charging?
              </Link>
            </p>

            <h2>Monthly cost: energy + VED + the 2028 road charge</h2>
            <p>
              Your monthly running cost includes your energy bill and road tax. Right now,
              EVs pay the standard-rate VED, which is about £16 per month. Starting in the
              2028/29 tax year, a per-mile charge of about 3p is expected to be added. For
              someone driving 10,000 miles a year, this adds about £25 per month.
            </p>
            <p>
              Our cost model includes both charges, and you can use a toggle to see the
              effect of the 2028 charge. For a full breakdown, see our{" "}
              <Link href="/2028-mileage-tax" className="text-emerald-600 hover:text-emerald-700 font-medium">
                2028 mileage tax explainer
              </Link>.
            </p>

            <h2>The home charger payback</h2>
            <p>
              A home charger costs about £800 to £1,200 installed. However, the savings from
              using off-peak rates instead of standard rates or public charging can pay for the
              charger in less than a year if you drive a lot. This has a bigger impact on your
              EV running costs than the choice of car.
            </p>
            <p>
              Our{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging guide
              </Link>{" "}
              explains what you need, how much it costs, and how to find a cheap tariff.
            </p>

            <h2>EV running costs: what you actually pay each month</h2>
            <p>
              Beyond the electricity bill, EV running costs include road tax, insurance,
              servicing and tyres. Road tax is currently the standard VED rate of about
              £190 per year. Insurance tends to be slightly higher than petrol equivalents
              for the same car size, though this varies by model. Servicing is cheaper:
              no oil changes, no exhaust, no clutch, and far fewer brake pad replacements
              thanks to regenerative braking.
            </p>
            <p>
              For a driver doing 10,000 miles a year on a cheap overnight tariff, the total
              monthly running cost for a typical EV comes in at £60 to £100, compared to
              £150 to £250 for a comparable petrol car. You can see the exact breakdown
              for any model on our{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car pages
              </Link>.
            </p>

            <h2>When an EV doesn&apos;t save you money</h2>
            <p>
              We are one of the few sources willing to say this. If you cannot charge at home
              and rely on public rapid chargers, an EV may only be slightly cheaper per mile
              than a fuel-efficient petrol car. If you drive very few miles, the savings might
              not make up for the higher purchase price. Also, if you mostly drive short urban
              trips but sometimes need to tow or travel long distances, range anxiety and
              charging time can become real concerns.
            </p>
            <p>
              Enter your actual mileage and charging situation on any{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>
              , and our model will give you an honest answer. If the numbers show that you
              may not save money, we will tell you that.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/questions/is-an-electric-car-cheaper-than-petrol-in-the-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Is an EV cheaper than petrol in the UK?
            </Link>
            <Link href="/questions/how-much-does-it-cost-to-run-an-ev-per-month" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much does it cost to run an EV per month?
            </Link>
            <Link href="/questions/what-is-the-3p-per-mile-ev-road-tax-coming-in-2028" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              What is the 3p/mile EV road tax?
            </Link>
            <Link href="/guides/ev-range-explained" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Real EV range explained
            </Link>
            <Link href="/compare" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              TCO comparison tool
            </Link>
            <Link href="/guides/ev-grants-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV grants guide
            </Link>
            <Link href="/guides/ev-leasing-vs-buying-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Leasing vs buying an EV
            </Link>
            <Link href="/guides/ev-insurance-costs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV insurance costs UK
            </Link>
            <Link href="/guides/ev-tariffs-compared" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV tariffs compared
            </Link>
            <Link href="/guides/best-evs-low-mileage" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best EVs for low mileage drivers
            </Link>
            <Link href="/guides/charging-ev-without-driveway" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How to charge an EV without a driveway
            </Link>
            <Link href="/data/real-vs-wltp-range-gap" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Real vs WLTP range gap data
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15,000
            </Link>
            <Link href="/guides/ev-road-tax-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV road tax UK guide
            </Link>
            <Link href="/guides/ev-depreciation-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV depreciation and resale value
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Run the numbers for your car
          </h2>
          <p className="mt-2 text-emerald-100">
            Enter your mileage and charging details. See your monthly cost now and from 2028, compared to a petrol car.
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
