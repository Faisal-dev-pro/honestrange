import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Guide: EV road tax / VED in the UK.
// Targets: "electric vehicle tax", "EV road tax UK", "do electric cars pay road tax",
// "how much is road tax on an electric car", "VED electric car 2026"

export const metadata: Metadata = {
  title: "EV Road Tax UK 2026: How Much VED Do Electric Cars Pay?",
  description:
    "How much road tax (VED) electric cars pay in the UK from April 2025, including first-year rates, the annual standard rate, the expensive car supplement, and the eVED pay-per-mile scheme coming in 2028.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do electric cars pay road tax in the UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, since 1 April 2025 electric cars pay VED (road tax) in the UK. The first-year rate is £10, then £200 per year from the second year onwards. Cars with a list price over £50,000 also pay the expensive car supplement of £440 per year for five years.",
      },
    },
    {
      "@type": "Question",
      name: "How much is road tax on an electric car in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In 2026/27, a new electric car pays £10 in its first year then £200 per year. If the list price exceeded £50,000 when new, add £440 per year for years two through six, making it £640 per year. From April 2028, a pay-per-mile eVED charge of 3p per mile will be added on top.",
      },
    },
    {
      "@type": "Question",
      name: "What is the eVED pay-per-mile scheme?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "eVED launches in April 2028. Electric car owners will pay 3p per mile on top of the standard £200 annual VED. Plug-in hybrids pay 1.5p per mile. You estimate your annual mileage when renewing, then reconcile actual miles at year-end. There is no GPS tracking — mileage is verified through MOT readings.",
      },
    },
  ],
};

export default function EvRoadTaxUk() {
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
            <span className="text-gray-700 font-medium">Road Tax</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M4 10h12M10 4v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Cost
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            EV road tax UK: how much VED do electric cars pay in 2026?
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            The free ride ended in April 2025. Electric cars now pay road tax,
            and a pay-per-mile charge is coming in 2028. Here&apos;s exactly what
            you pay, what&apos;s changing, and how it affects total running cost.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Do electric cars pay road tax in the UK?</h2>
            <p>
              Yes. Since 1 April 2025, all electric cars registered in the UK pay
              Vehicle Excise Duty (VED), commonly known as road tax. Before that
              date, battery electric vehicles were exempt. The change was announced
              in the Autumn Statement 2022 and brought EVs into the same VED
              framework as petrol and diesel cars, though at lower rates.
            </p>

            <h2>Current EV road tax rates (2025/26 and 2026/27)</h2>
            <p>
              The rates are straightforward. In the first year of registration, a
              new zero-emission car pays <strong>£10</strong>. From the second year
              onwards, the annual rate is <strong>£200</strong>. That&apos;s the
              standard rate — the same flat amount regardless of the car&apos;s
              value, battery size or efficiency.
            </p>
            <p>
              Cars registered between 1 April 2017 and 31 March 2025, which
              previously paid nothing, now pay <strong>£195 per year</strong>.
              Older EVs registered between 1 March 2001 and 31 March 2017 pay
              just <strong>£20 per year</strong>. So if you&apos;re buying a used
              EV from before 2025, the annual bill depends on when it was first
              registered.
            </p>

            <h2>The expensive car supplement: does it apply to EVs?</h2>
            <p>
              Yes. If your electric car had a list price exceeding{" "}
              <strong>£50,000</strong> when new, you pay an additional{" "}
              <strong>£440 per year</strong> for five years, starting from the
              second year of registration. That makes the total{" "}
              <strong>£640 per year</strong> during that period.
            </p>
            <p>
              This catches quite a few popular EVs. A Tesla Model Y Long Range,
              a BMW iX, a Mercedes EQC, and any Porsche Taycan all had list prices
              above £50,000. When buying used, the supplement follows the car — if
              it was over £50,000 new and is within its first six years, the
              supplement still applies even though the used price may be far lower.
              Check the V5C or ask the dealer for the original list price.
            </p>

            <h2>What used EV buyers need to know about VED</h2>
            <p>
              If you&apos;re buying a used EV — which is what most of our readers
              are doing — the key points are simple. The car will already be
              registered, so you won&apos;t pay the £10 first-year rate. You&apos;ll
              pay the annual rate when you tax it, which is £195 or £200 depending
              on whether it was first registered before or after April 2025. Check
              whether the expensive car supplement applies.
            </p>
            <p>
              In the context of total running cost, VED is a relatively small line
              item compared to{" "}
              <Link href="/guides/ev-vs-petrol-cost-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                electricity versus petrol savings
              </Link>{" "}
              or{" "}
              <Link href="/guides/ev-depreciation-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                depreciation
              </Link>
              . But it&apos;s no longer zero, and the{" "}
              <Link href="/compare" className="text-emerald-600 hover:text-emerald-700 font-medium">
                TCO comparison tool
              </Link>{" "}
              now factors it in.
            </p>

            <h2>eVED: the pay-per-mile scheme coming in April 2028</h2>
            <p>
              The government confirmed in July 2026 that a new mileage-based
              charge called eVED will launch on <strong>1 April 2028</strong>.
              Electric cars will pay <strong>3p per mile</strong> on top of the
              existing £200 annual VED. Plug-in hybrids will pay 1.5p per mile.
              The rates will rise with CPI inflation from 2029/30.
            </p>
            <p>
              At average UK mileage of around 8,500 miles per year, that&apos;s
              roughly <strong>£255</strong> in eVED charges, making the total
              annual bill about <strong>£455</strong> (or £895 if the expensive
              car supplement applies). That&apos;s still well below the VED paid
              by most petrol and diesel cars, but it&apos;s a meaningful addition
              to running costs.
            </p>
            <p>
              The system works on estimated mileage: you declare your expected
              annual mileage when renewing VED, pay accordingly (monthly,
              six-monthly or annually), then reconcile against actual mileage at
              year-end. There is <strong>no GPS tracking</strong> — mileage is
              verified through MOT readings for cars over three years old and
              anniversary checks for newer cars. Low-mileage drivers benefit;
              high-mileage drivers pay more.
            </p>

            <h2>How EV road tax compares to petrol and diesel</h2>
            <p>
              Even with the new charges, EVs remain cheaper on VED than most
              conventional cars. A new petrol car emitting 130 g/km of CO₂ pays
              around £240 in its first year and then the same £200 standard rate.
              Higher-emission cars pay significantly more in year one — up to
              £2,745 for the most polluting vehicles. Over a typical ownership
              period, an EV owner pays less in VED than an equivalent petrol owner.
            </p>
            <p>
              When you add the eVED charge from 2028, the gap narrows for
              high-mileage drivers. But VED is only one component of running cost.
              The electricity-versus-fuel saving on a cheap{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging tariff
              </Link>{" "}
              dwarfs the VED difference. Our{" "}
              <Link href="/guides/ev-vs-petrol-cost-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV versus petrol running cost guide
              </Link>{" "}
              puts all the numbers together.
            </p>

            <h2>Timeline: what&apos;s already changed and what&apos;s coming</h2>
            <p>
              <strong>April 2025:</strong> EVs started paying VED. First-year rate
              £10, standard rate £200, expensive car supplement threshold raised
              from £40,000 to £50,000.
            </p>
            <p>
              <strong>April 2028:</strong> eVED pay-per-mile launches. 3p/mile for
              BEVs, 1.5p/mile for PHEVs, on top of the existing annual VED. No
              GPS tracking.
            </p>
            <p>
              <strong>2029/30 onwards:</strong> eVED rates rise with CPI inflation
              annually. The government has committed to maintaining EV tax
              advantages over ICE vehicles, but the gap will continue to narrow as
              the fleet electrifies.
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
            <Link href="/guides/ev-depreciation-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV depreciation and resale value
            </Link>
            <Link href="/guides/home-ev-charging-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Home EV charging guide
            </Link>
            <Link href="/guides/ev-leasing-vs-buying-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Leasing vs buying an EV
            </Link>
            <Link href="/guides/zev-mandate-explained" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              ZEV mandate explained
            </Link>
            <Link href="/compare" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              TCO comparison tool
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See the full running cost picture
          </h2>
          <p className="mt-2 text-emerald-100">
            VED is one line item. Compare total cost of ownership — charging, tax, insurance and depreciation — for any model.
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
