import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Cost cluster.
// Targets: "EV vs petrol cost UK", "is an electric car cheaper to run",
// "electric car running cost comparison", "EV monthly cost UK 2026"

export const metadata: Metadata = {
  title: "EV vs Petrol Running Cost UK (2026): Honest Comparison",
  description:
    "How much cheaper is an electric car to run than petrol in the UK? It depends on your tariff. Real numbers from the physics model, not marketing.",
};

export default function EvVsPetrolCostUk() {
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
            EV vs petrol running cost in the UK: an honest comparison
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            The answer isn&apos;t always &ldquo;yes, an EV is cheaper.&rdquo; It depends
            almost entirely on where you charge. Here&apos;s the real breakdown.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>The tariff decides everything</h2>
            <p>
              If you charge at home on a cheap overnight{" "}
              <Link href="/guides/ev-tariffs-compared" className="text-emerald-600 hover:text-emerald-700 font-medium">EV tariff</Link>,
              an electric car is
              dramatically cheaper per mile than petrol. A typical EV on off-peak home rates
              costs a few pence per mile for energy; a 40 mpg petrol car at current pump prices
              costs several times that.
            </p>
            <p>
              But switch to public rapid charging and the picture changes. Rapid chargers are
              the most expensive way to fuel an EV. Per mile, they can approach petrol territory.
              That&apos;s why we refuse to print one &ldquo;average cost&rdquo; figure: it would
              be wrong for most readers.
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
              <strong>Home off-peak</strong>: by far the cheapest. A driveway with a 7 kW home
              charger and a dedicated EV tariff makes the cost per mile trivial. This is where
              the headlines about EVs being cheap come from, and they&apos;re true, <em>for
              this scenario</em>.
            </p>
            <p>
              <strong>Home standard rate</strong>: still cheaper than petrol for most cars, but
              the gap narrows substantially. Without an EV tariff you&apos;re paying the
              price-cap standard rate, which is several times the off-peak figure.
            </p>
            <p>
              <strong>Public rapid only</strong>: the honest uncomfortable truth. If you rely
              entirely on public rapids, the savings versus petrol can shrink to the point where
              an EV may not save you much at all. We will tell you that plainly, because no one
              else does.{" "}
              <Link href="/questions/should-i-buy-an-ev-if-i-can-only-charge-in-public" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Should you buy an EV if you can only charge in public?
              </Link>
            </p>

            <h2>Monthly cost: energy + VED + the 2028 road charge</h2>
            <p>
              Monthly running cost is your energy bill plus road tax. EVs currently pay
              standard-rate VED (about £16 a month). From the 2028/29 tax year, a per-mile
              charge of around 3p is expected to apply on top. At 10,000 miles a year that
              adds roughly £25 a month.
            </p>
            <p>
              Our cost model includes both, with a toggle for the 2028 charge so you can see
              the before-and-after. For the full breakdown, see the{" "}
              <Link href="/2028-mileage-tax" className="text-emerald-600 hover:text-emerald-700 font-medium">
                2028 mileage tax explainer
              </Link>.
            </p>

            <h2>The home charger payback</h2>
            <p>
              A home charger costs in the region of £800–£1,200 installed. But the savings from
              off-peak rates versus standard rates or public charging can pay that back in under
              a year for a higher-mileage driver. It&apos;s the single biggest lever on EV
              running cost, bigger than which car you buy.
            </p>
            <p>
              Our{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging guide
              </Link>{" "}
              covers what you need, what it costs, and how to get a cheap tariff.
            </p>

            <h2>When an EV doesn&apos;t save you money</h2>
            <p>
              We are unusual in being willing to say this. If you have no home charging and
              rely on public rapids, an EV can end up barely cheaper per mile than a
              fuel-efficient petrol car. If you drive very low mileage, the savings may not
              cover a higher purchase price. And if you mainly do short urban trips but
              occasionally need to tow or do long-distance, range anxiety and charging time
              become real costs.
            </p>
            <p>
              Set your real-life mileage and charging situation on any{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>{" "}
              and the model gives an honest verdict, including &ldquo;this may not save
              you money&rdquo; when that&apos;s what the numbers say.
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
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Run the numbers for your car
          </h2>
          <p className="mt-2 text-emerald-100">
            Set your mileage and charging situation. See monthly cost now and from 2028, against a petrol comparator.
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
