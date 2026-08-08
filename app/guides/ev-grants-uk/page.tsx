import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Cost cluster.
// Targets: "EV grants UK 2026", "electric car grant UK", "EV incentives UK",
// "chargepoint grant", "salary sacrifice EV", "company car BIK EV",
// "EV tax benefits UK", "electric car scheme through work", "EV BIK rates"

export const metadata: Metadata = {
  title: "EV Grants & Incentives UK 2026: Every Discount Still Available",
  description:
    "Complete list of UK electric car grants, tax breaks and incentives for 2026. Chargepoint grants, BIK rates by year, salary sacrifice savings, Clean Air Zone exemptions and Scotland loans.",
};

export default function EvGrantsUk() {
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

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M10 2v16M14 5H8a3 3 0 000 6h4a3 3 0 010 6H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Cost
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Electric car grants, tax breaks and incentives UK 2026: every discount still available
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            There is more financial help for going electric than most people realise.
            Here is everything currently available, from the new vehicle grant to salary sacrifice
            BIK savings, chargepoint grants, Clean Air Zone exemptions and Scotland interest-free
            loans, in one honest, up-to-date list.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            {/* At-a-glance summary table */}
            <div className="mb-8 overflow-x-auto rounded-xl border border-gray-100">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Incentive</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Worth up to</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Who qualifies</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">EV purchase grant</td>
                    <td className="px-4 py-3 text-gray-700">£3,750 off</td>
                    <td className="px-4 py-3 text-gray-500">New BEVs under £37,000 list price</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Home chargepoint grant</td>
                    <td className="px-4 py-3 text-gray-700">£500 off install</td>
                    <td className="px-4 py-3 text-gray-500">Renters and flat owners only</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Workplace Charging Scheme</td>
                    <td className="px-4 py-3 text-gray-700">£500 per socket (up to 40)</td>
                    <td className="px-4 py-3 text-gray-500">Businesses, charities, public sector</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">BIK company car tax</td>
                    <td className="px-4 py-3 text-gray-700">3% rate (vs 20%+ petrol)</td>
                    <td className="px-4 py-3 text-gray-500">Company car drivers</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Salary sacrifice</td>
                    <td className="px-4 py-3 text-gray-700">30 to 40% saving vs private lease</td>
                    <td className="px-4 py-3 text-gray-500">Employees (salary must stay above NMW)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Clean Air Zone exemption</td>
                    <td className="px-4 py-3 text-gray-700">£8 to £50/day saved</td>
                    <td className="px-4 py-3 text-gray-500">EV drivers entering CAZ cities</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Scotland interest-free loan</td>
                    <td className="px-4 py-3 text-gray-700">Up to £28,000 (0% APR)</td>
                    <td className="px-4 py-3 text-gray-500">Scottish residents (new and used EVs)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Electric car grant</h2>
            <p>
              The UK government&apos;s electric car grant gives you up to £3,750 off a new
              battery electric vehicle priced under £37,000. The discount is applied
              automatically by the dealer or leasing company. You don&apos;t need to apply
              separately. The scheme covers orders placed from July 2025 onwards.
            </p>
            <p>
              This is the most straightforward incentive: if the car qualifies, the price you
              pay already has the grant deducted. Check the list price carefully though: cars
              priced even a pound over £37,000 before the grant don&apos;t qualify.
            </p>

            <h2>EV Chargepoint Grant (home)</h2>
            <p>
              From April 2026 the home chargepoint grant provides up to £500 towards the cost
              of installing a home EV charger, covering 75% of total installation costs. But
              there&apos;s a catch most people miss: it&apos;s only available to renters and
              flat owners. Standard homeowners with a house are no longer eligible. That ended
              in 2022 and hasn&apos;t come back.
            </p>
            <p>
              To qualify you need off-street parking (a driveway or allocated bay), you must
              own or have ordered an eligible EV, and your landlord must consent to the
              installation if you&apos;re renting. For what a home charger actually costs and
              why it&apos;s worth it regardless, see our{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home EV charging guide
              </Link>.
            </p>

            <h2>Workplace Charging Scheme</h2>
            <p>
              The Workplace Charging Scheme (WCS) covers up to 75% of the cost of installing
              EV chargepoints at workplaces, capped at £500 per socket and a maximum of 40
              sockets per applicant. It&apos;s open to businesses, charities and public-sector
              organisations, and has been extended to March 2027.
            </p>
            <p>
              If your employer hasn&apos;t installed workplace chargers yet, pointing them at
              this scheme is worth doing. Workplace charging on a business electricity rate is
              one of the cheapest ways to charge an EV outside of a home off-peak tariff.
            </p>

            <h2>Company car tax (BIK rates by year)</h2>
            <p>
              This is the biggest incentive for anyone with a company car. The benefit-in-kind
              (BIK) tax rate for fully electric cars remains far below petrol and diesel. Here
              are the confirmed rates:
            </p>

            <div className="my-4 overflow-x-auto rounded-xl border border-gray-100">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Tax year</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">EV BIK rate</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Typical petrol BIK</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr><td className="px-4 py-3 text-gray-900">2025/26</td><td className="px-4 py-3 text-emerald-600 font-semibold">3%</td><td className="px-4 py-3 text-gray-500">20 to 37%</td></tr>
                  <tr><td className="px-4 py-3 text-gray-900">2026/27</td><td className="px-4 py-3 text-emerald-600 font-semibold">4%</td><td className="px-4 py-3 text-gray-500">20 to 37%</td></tr>
                  <tr><td className="px-4 py-3 text-gray-900">2027/28</td><td className="px-4 py-3 text-emerald-600 font-semibold">5%</td><td className="px-4 py-3 text-gray-500">20 to 37%</td></tr>
                  <tr><td className="px-4 py-3 text-gray-900">2028/29</td><td className="px-4 py-3 text-emerald-600 font-semibold">7%</td><td className="px-4 py-3 text-gray-500">20 to 37%</td></tr>
                  <tr><td className="px-4 py-3 text-gray-900">2029/30</td><td className="px-4 py-3 text-emerald-600 font-semibold">9%</td><td className="px-4 py-3 text-gray-500">20 to 37%</td></tr>
                </tbody>
              </table>
            </div>

            <p>
              On a car with a P11D value of £35,000, the 3% EV rate means a 20% taxpayer
              pays just £210 a year in BIK tax. A petrol car at 28% BIK on the same value
              costs £1,960 a year. Even at the planned 9% rate in 2029/30, the EV driver
              pays £630 versus the petrol driver&apos;s £1,960.
            </p>
            <p>
              This makes salary sacrifice hugely attractive and is the reason so many new EVs
              are entering the used market on three- and four-year-old lease returns.
            </p>

            <h2>Salary sacrifice</h2>
            <p>
              Salary sacrifice lets you lease an EV through your employer before income tax
              and National Insurance are deducted. Combined with the low BIK rate, savings
              can reach up to 40% compared to leasing privately, depending on your tax
              bracket. The package typically covers the car, insurance, servicing, breakdown
              cover and sometimes a home charger.
            </p>
            <p>
              The main restriction: your salary can&apos;t drop below the National Minimum
              Wage after the sacrifice. For higher earners this is rarely an issue. For
              lower earners, check the numbers carefully. The savings are real, but the
              eligibility threshold matters.
            </p>
            <p>
              To see what those savings look like in practice alongside your energy costs,
              run the numbers on a{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>{" "}
              with your real mileage.
            </p>

            <h2>Clean Air Zone exemptions</h2>
            <p>
              Electric vehicles are exempt from most Clean Air Zone charges across the UK.
              In London, EVs get a 25% discount on the congestion charge (not a full
              exemption; the old 100% discount ended in 2025). In Birmingham, Bristol and
              Bradford, fully electric cars are completely exempt from CAZ daily charges
              that can cost non-compliant vehicles up to £50 a day.
            </p>
            <p>
              If you drive into a CAZ regularly, the savings add up quickly. For a daily
              commuter into central Birmingham, CAZ exemption alone is worth over £1,000 a
              year.
            </p>

            <h2>Scotland-specific support</h2>
            <p>
              The Energy Saving Trust Scotland offers interest-free loans for purchasing
              new and used electric vehicles. These aren&apos;t grants (you pay the money
              back), but zero interest on a car loan is a meaningful saving over typical
              dealer finance rates. Eligibility and loan limits change periodically, so
              check the current terms on the Energy Saving Trust website before committing.
            </p>

            <h2>What&apos;s NOT available</h2>
            <p>
              It&apos;s worth being clear about what&apos;s gone. The Homeowner Chargepoint
              Grant for standard houses (not flats) ended in March 2022. The old Plug-in Car
              Grant, which offered up to £5,000 off any EV regardless of price, was scrapped
              in June 2022 before being replaced by the current, more targeted scheme.
            </p>
            <p>
              If you see articles mentioning these, and plenty still rank in Google, they&apos;re
              out of date. The incentives listed above are what&apos;s actually live as of 2026.
            </p>

            <h2>The bigger picture: total cost of ownership</h2>
            <p>
              Grants and tax breaks reduce the upfront or monthly cost. But the largest
              ongoing saving is still the{" "}
              <Link href="/guides/ev-vs-petrol-cost-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                difference in running cost between electric and petrol
              </Link>,{" "}
              and that depends almost entirely on how and where you charge. Factor in VED,
              the expected{" "}
              <Link href="/2028-mileage-tax" className="text-emerald-600 hover:text-emerald-700 font-medium">
                2028 mileage tax
              </Link>
              , and your real-world energy costs to get the full picture.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/guides/ev-leasing-vs-buying-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV leasing vs buying UK
            </Link>
            <Link href="/guides/home-ev-charging-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Home EV charging guide
            </Link>
            <Link href="/guides/ev-insurance-costs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV insurance costs by model
            </Link>
            <Link href="/questions/how-much-does-it-cost-to-run-an-ev-per-month" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much does it cost to run an EV per month?
            </Link>
            <Link href="/compare" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol TCO comparison tool
            </Link>
            <Link href="/2028-mileage-tax" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              2028 mileage tax explainer
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15k
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See your real running cost with all incentives
          </h2>
          <p className="mt-2 text-emerald-100">
            Set your mileage, charging situation and tax bracket. The model shows your true monthly cost, grants and all.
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
