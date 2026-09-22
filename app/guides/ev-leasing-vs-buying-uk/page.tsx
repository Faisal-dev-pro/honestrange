import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Cost cluster.
// Targets: "EV leasing vs buying UK", "salary sacrifice EV UK",
// "PCP vs buying EV", "should I lease or buy an electric car UK"

export const metadata: Metadata = {
  title: "EV Leasing vs Buying UK 2026: Salary Sacrifice, PCP & Lease Comparison",
  description:
    "Electric car lease comparison: should you salary sacrifice, PCP, lease, or buy a used EV? Real cost comparisons for UK drivers including BIK rates to 2030.",
};

export default function EvLeasingVsBuyingUk() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is salary sacrifice better than PCP for an electric car?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For most higher-rate taxpayers, salary sacrifice saves significantly more than PCP because you avoid income tax and National Insurance on the salary you give up, and the benefit-in-kind rate on EVs is very low (currently 2-3%). PCP can make sense if you are a basic-rate taxpayer or your employer does not offer a scheme."
        }
      },
      {
        "@type": "Question",
        "name": "Should I lease or buy an electric car in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It depends on your tax situation and how long you plan to keep the car. Salary sacrifice is usually cheapest for employed drivers. Buying a used EV outright avoids monthly payments and gives the best long-term value if you keep it for several years."
        }
      },
      {
        "@type": "Question",
        "name": "How much does it cost to lease an electric car in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Personal lease (PCH) deals for popular EVs typically start from around £250 to £400 per month depending on the model. Salary sacrifice is often cheaper because of the tax savings, with effective monthly costs sometimes 30 to 40 percent lower than an equivalent personal lease."
        }
      },
      {
        "@type": "Question",
        "name": "What are the current BIK rates for electric cars?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The benefit-in-kind rate for fully electric company cars is 2% in 2024/25, rising to 3% in 2025/26 and 4% in 2026/27. Even at these levels, salary sacrifice EVs remain substantially cheaper than petrol company cars."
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
            <Link href="/guides" className="transition-colors hover:text-emerald-600">Guides</Link>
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
            EV leasing vs buying UK: which way actually costs less?
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Salary sacrifice, personal lease, PCP, hire purchase, or buying used outright.
            Five ways to get an EV, each with different trade-offs. Here&apos;s what each
            one really costs, with real UK numbers instead of dealer spin.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Five ways to get an EV in the UK</h2>
            <p>
              Every route to an EV involves a different combination of monthly cost, total
              cost, and whether you own the car at the end. The right choice depends on your
              tax situation, how much cash you have, and how long you plan to keep the car.
            </p>

            <h2>1. Salary sacrifice</h2>
            <p>
              If your employer offers a salary sacrifice scheme, this is almost certainly the
              cheapest way to drive a new EV. You give up a portion of your gross salary in
              exchange for a leased car, and because the payments come before tax and National
              Insurance, the real cost is dramatically lower than it looks.
            </p>
            <p>
              The Benefit in Kind (BIK) rate for electric cars is 4% in 2026/27. It rises to
              5% in 2027/28, 6% in 2028/29, and 7% in 2029/30. Even at 7%, that&apos;s far
              below the petrol BIK rate of 37%. For a 40% taxpayer on a car with a list price
              of £45,000, the BIK tax works out to roughly £75 per month at the 4% rate.
            </p>
            <p>
              A gross lease payment of £500 per month effectively costs a 40% taxpayer around
              £300 after tax and NI relief. Insurance, servicing, and road tax are typically
              included in the package. That makes salary sacrifice the biggest saving of any
              option on this page.
            </p>
            <p>
              The catch: you don&apos;t own the car. You need an employer who offers a scheme.
              And if you leave your job, the lease terms transfer or you may need to return the
              car. For most employed people who plan to change cars every three to four years,
              it&apos;s still the obvious winner.
            </p>

            <h2>2. Personal lease (PCH)</h2>
            <p>
              A personal contract hire gives you fixed monthly payments with no option to buy
              the car at the end. Typical terms are 48 months with an 8,000 miles per year
              allowance. You hand the car back at the end and walk away.
            </p>
            <p>
              The main drawback is that you pay from net (after-tax) salary, so there&apos;s
              no tax advantage. Running costs like insurance, tyres, and servicing are separate.
              Monthly payments are predictable, which some people value, but per pound spent
              this is more expensive than salary sacrifice for the same car.
            </p>
            <p>
              PCH makes sense if you want a new car, don&apos;t want the hassle of selling
              it later, and your employer doesn&apos;t offer salary sacrifice. Beyond that,
              the numbers rarely favour it.
            </p>

            <h2>3. PCP (personal contract purchase)</h2>
            <p>
              PCP is the most common way people finance new cars. Monthly payments are lower
              than hire purchase because you&apos;re only paying off part of the car&apos;s
              value. At the end of the term, you face a balloon payment (typically 40% to 50%
              of the car&apos;s original price) if you want to keep it.
            </p>
            <p>
              You&apos;ll need a deposit, usually 10% or more, and you&apos;ll go through a
              credit check. Interest rates vary, but expect 6% to 9% APR on most EV PCP deals
              in 2026. The optional final payment gives you flexibility: you can buy the car,
              hand it back, or use any equity as a deposit on your next PCP.
            </p>
            <p>
              PCP works well if you want flexibility and lower monthly payments, but over four
              years the total cost (including interest) is higher than buying outright. And if
              you do pay the balloon, you&apos;ve paid significantly more than the cash price.
            </p>

            <h2>4. Buying used outright</h2>
            <p>
              No monthly payments. No interest. No mileage limits. You own the car from day
              one and can sell it whenever you like. For many people, this is the lowest total
              cost option over four or more years.
            </p>
            <p>
              A three-year-old EV with 24,000 miles on the clock typically still has 90% to
              95% of its original battery health. The steepest depreciation has already
              happened in the first three years, so you lose less value going forward. A used
              Nissan Leaf or MG4 can be found for well under £15,000.
            </p>
            <p>
              The trade-off is you need the cash upfront (or a personal loan, which adds
              interest). You also take on maintenance and warranty risk, though EVs have
              far fewer moving parts than petrol cars.{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                HonestRange shows you real range and cost for used models
              </Link>
              , so you know exactly what you&apos;re getting.
            </p>

            <h2>5. Hire purchase (HP)</h2>
            <p>
              Hire purchase spreads the full cost of the car over monthly instalments. Unlike
              PCP, there&apos;s no balloon payment. You own the car once you&apos;ve made the
              final payment.
            </p>
            <p>
              Monthly payments are higher than PCP because you&apos;re paying off the entire
              value, not just the depreciation. Interest applies throughout. HP makes sense if
              you want to own the car at the end but can&apos;t pay the full amount upfront.
              Over four years, the total cost sits between buying outright (cheapest) and PCP
              (most expensive due to the balloon and interest structure).
            </p>

            <h2>The honest comparison table</h2>
            <p>
              Based on a £35,000 new EV or a £14,000 used equivalent. Salary sacrifice
              figures assume a 40% taxpayer. All figures are approximate monthly net cost
              to you after tax effects, over a 48-month term.
            </p>

            <div className="overflow-x-auto -mx-2">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-left">
                    <th className="py-3 pr-4 font-semibold text-gray-900">Option</th>
                    <th className="py-3 pr-4 font-semibold text-gray-900">Monthly net cost</th>
                    <th className="py-3 pr-4 font-semibold text-gray-900">4-year total</th>
                    <th className="py-3 font-semibold text-gray-900">Own it?</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-4 font-medium text-gray-900">Salary sacrifice</td>
                    <td className="py-3 pr-4">~£300</td>
                    <td className="py-3 pr-4">~£14,400</td>
                    <td className="py-3">No</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-4 font-medium text-gray-900">Personal lease</td>
                    <td className="py-3 pr-4">~£450</td>
                    <td className="py-3 pr-4">~£21,600</td>
                    <td className="py-3">No</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-4 font-medium text-gray-900">PCP</td>
                    <td className="py-3 pr-4">~£350 + balloon</td>
                    <td className="py-3 pr-4">~£31,000</td>
                    <td className="py-3">Optional</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 pr-4 font-medium text-gray-900">Used outright</td>
                    <td className="py-3 pr-4">£0</td>
                    <td className="py-3 pr-4">~£14,000</td>
                    <td className="py-3">Yes</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-gray-900">Hire purchase</td>
                    <td className="py-3 pr-4">~£500</td>
                    <td className="py-3 pr-4">~£24,000</td>
                    <td className="py-3">Yes</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-400 mt-2">
              Salary sacrifice and personal lease figures are for a £35,000 new car.
              Used outright is a £14,000 three-year-old car. PCP total includes the
              balloon payment if you choose to buy. Figures exclude insurance and
              running costs unless noted.
            </p>

            <h2>When salary sacrifice is the obvious choice</h2>
            <p>
              If all three of these apply, salary sacrifice is almost certainly your best
              option: you&apos;re employed and your employer offers a scheme, you&apos;re a
              higher-rate (40%) or additional-rate (45%) taxpayer, and you plan to change
              cars every three to four years.
            </p>
            <p>
              The tax savings are substantial. A 40% taxpayer saves roughly 40% on the gross
              lease cost through income tax relief, plus around 12% through National Insurance
              savings. That turns a £500 per month car into something closer to £300. Even a
              20% taxpayer saves meaningfully, though the gap between salary sacrifice and
              other options is smaller.
            </p>
            <p>
              Check whether your employer offers a scheme. If they don&apos;t, it&apos;s
              worth asking. The employer saves on NI contributions too, so it costs them
              nothing to set one up. For more on the tax side, see our{" "}
              <Link href="/guides/ev-grants-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV grants and incentives guide
              </Link>.
            </p>

            <h2>When buying used wins</h2>
            <p>
              Buying a used EV outright is the lowest total cost option if you have the cash
              and plan to keep the car for five years or more. You avoid interest entirely,
              and the depreciation curve flattens after year three. A £14,000 used EV that
              you keep for five years might cost you £8,000 in depreciation total. A salary
              sacrifice scheme over the same period costs £14,400 or more, and you hand the
              car back.
            </p>
            <p>
              The used market has matured significantly. Cars like the Nissan Leaf, Renault
              Zoe, MG4, Hyundai Kona Electric, and Volkswagen ID.3 are readily available
              with decent range and battery health.{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Browse used EVs on HonestRange
              </Link>{" "}
              to see real-world range figures based on physics, not WLTP optimism.
            </p>

            <h2>BIK rates roadmap: 2026 to 2030</h2>
            <p>
              The government has published BIK rates for electric cars through to 2029/30.
              Here&apos;s the trajectory:
            </p>
            <ul>
              <li>2026/27: 4%</li>
              <li>2027/28: 5%</li>
              <li>2028/29: 6%</li>
              <li>2029/30: 7%</li>
            </ul>
            <p>
              For comparison, a typical petrol car sits at 37% BIK. Even at 7%, electric
              cars are taxed at a fraction of the petrol rate. That gap makes salary sacrifice
              and company car schemes exceptionally attractive for EVs. The rates are locked
              in by legislation, so there&apos;s no risk of a sudden jump before 2030.
            </p>

            <h2>The comparison people miss: used Leaf vs salary sacrifice Tesla</h2>
            <p>
              This is the one that surprises people. Compare a £14,000 used Nissan Leaf
              bought outright with home charging against a £500 per month salary sacrifice
              Tesla Model 3 (net cost around £300 per month for a 40% taxpayer).
            </p>
            <p>
              Over four years, the salary sacrifice Tesla costs roughly £14,400 in net
              payments, plus BIK tax of about £75 per month (£3,600 over four years).
              That&apos;s around £18,000 total, and you hand the car back.
            </p>
            <p>
              The used Leaf costs £14,000 upfront. Home charging on an off-peak EV tariff
              might add £40 per month for a typical driver, so £1,920 over four years.
              Insurance and road tax add perhaps £1,500 over the period. Total: roughly
              £17,400, and you still own a car worth maybe £8,000 to £9,000.
            </p>
            <p>
              The out-of-pocket totals are remarkably close. But with the Leaf, you end up
              with an asset. With the Tesla, you get a nicer car for the same period but
              nothing at the end. Neither answer is wrong. It depends on whether you value
              driving a new, longer-range car or keeping costs as low as possible over the
              long term.
            </p>
            <p>
              For the full picture on charging costs and tariffs, see our{" "}
              <Link href="/guides/ev-vs-petrol-cost-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV vs petrol running cost comparison
              </Link>.
            </p>

            <h2>What about the EV grant?</h2>
            <p>
              The plug-in car grant for new vehicles ended in 2022 and hasn&apos;t returned.
              But there are still grants for home charger installation (up to £350 through
              OZEV for eligible applicants), workplace charging schemes, and local authority
              incentives. These apply regardless of how you finance the car. See the full
              list in our{" "}
              <Link href="/guides/ev-grants-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV grants and incentives guide
              </Link>.
            </p>

            <h2>The bottom line</h2>
            <p>
              Salary sacrifice is the cheapest way to drive a new EV if you&apos;re eligible.
              Buying used outright is the cheapest way overall if you have the cash and plan
              to keep the car. PCP and personal lease sit in between, with PCP offering
              flexibility and personal lease offering simplicity. Hire purchase makes sense
              if you want to own the car but need to spread payments.
            </p>
            <p>
              Whatever route you choose, the running cost depends mostly on how and where
              you charge. That matters more than the finance method. Start with the{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car pages
              </Link>{" "}
              to see what each model really costs to run.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/guides/ev-grants-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV grants and incentives UK
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15k
            </Link>
            <Link href="/guides/best-small-evs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best small electric cars UK
            </Link>
            <Link href="/data/real-vs-wltp-range-gap" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Real vs WLTP range gap data
            </Link>
            <Link href="/guides/ev-depreciation-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV depreciation and resale value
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
            See what each EV really costs to run
          </h2>
          <p className="mt-2 text-emerald-100">
            Set your mileage and charging situation. Compare real range and monthly cost across models.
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
