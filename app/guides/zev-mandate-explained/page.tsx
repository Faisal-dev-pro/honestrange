import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Guide: ZEV mandate explained for UK car buyers.
// Targets: "ZEV mandate UK", "zero emission vehicle mandate",
// "ZEV mandate explained", "ZEV mandate 2026 target",
// "what does ZEV mandate mean for car buyers"

export const metadata: Metadata = {
  title: "ZEV Mandate UK Explained: What It Means for EV Buyers in 2026",
  description:
    "The UK's Zero Emission Vehicle mandate forces manufacturers to sell more EVs every year. Here's how it works, the 2026 targets, and why it's creating bargains for used and new EV buyers.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the ZEV mandate in the UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Zero Emission Vehicle (ZEV) mandate requires car manufacturers to ensure a minimum percentage of their UK sales are zero-emission vehicles. The target rises from 22% in 2024 to 33% in 2026, 52% in 2028, and 80% by 2030. Manufacturers who miss their targets face fines of £15,000 per non-compliant vehicle.",
      },
    },
    {
      "@type": "Question",
      name: "How does the ZEV mandate affect car prices?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The ZEV mandate creates downward pressure on new EV prices as manufacturers discount electric models to hit their sales targets. EV discounts have risen over 200% since the mandate took effect. At the same time, manufacturers may increase petrol and diesel prices to cross-subsidise EV sales. This makes new EVs cheaper and increases the supply of used EVs as more enter the market.",
      },
    },
    {
      "@type": "Question",
      name: "What is the ZEV mandate target for 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In 2026, 33% of each manufacturer's new car sales in the UK must be zero-emission vehicles. This is up from 28% in 2025 and rises to 38% in 2027. Manufacturers can borrow up to 25% of their annual target from future years if they fall short.",
      },
    },
  ],
};

export default function ZevMandateExplained() {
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
            <span className="text-gray-700 font-medium">ZEV Mandate</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-violet-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M5 10l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Practical
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            ZEV mandate UK explained: what it means for EV buyers
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            The government is forcing manufacturers to sell more electric cars
            every year. That&apos;s creating discounts on new EVs and flooding
            the used market with bargains. Here&apos;s how the mandate works
            and what it means for you.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>What is the ZEV mandate?</h2>
            <p>
              The Zero Emission Vehicle (ZEV) mandate is a UK government policy
              that requires car manufacturers to ensure a minimum percentage of
              their new car sales are zero-emission — which in practice means
              battery electric. The mandate was introduced in January 2024 and
              sets escalating annual targets through to 2030.
            </p>
            <p>
              It applies to every manufacturer selling cars in the UK. If a
              manufacturer falls short of its target, it faces a fine of{" "}
              <strong>£15,000 per non-compliant vehicle</strong>. That&apos;s a
              significant penalty — a manufacturer selling 100,000 cars and
              missing a 33% target by 5 percentage points would face a potential
              fine of £75 million.
            </p>

            <h2>The targets: how fast does it ramp up?</h2>
            <p>
              The ZEV mandate targets rise steeply:
            </p>
            <p>
              <strong>2024:</strong> 22% of sales must be zero-emission.{" "}
              <strong>2025:</strong> 28%.{" "}
              <strong>2026:</strong> 33%.{" "}
              <strong>2027:</strong> 38%.{" "}
              <strong>2028:</strong> 52%.{" "}
              <strong>2030:</strong> 80%.
            </p>
            <p>
              The jump from 38% to 52% in 2028 is the steepest single-year
              increase and will put the most pressure on manufacturers. By 2030,
              only one in five new cars sold will be allowed to have an internal
              combustion engine.
            </p>

            <h2>Are manufacturers hitting the targets?</h2>
            <p>
              It&apos;s mixed. Some brands — Tesla, MG, BYD and Polestar — sell
              exclusively or predominantly electric and exceed targets easily.
              They can bank surplus credits or sell them to other manufacturers.
            </p>
            <p>
              Traditional manufacturers are struggling more. Electric vehicles
              represented around 20 to 23% of new sales through 2024 and 2025,
              which meant many brands needed to use the flexibility mechanisms
              (borrowing from future years) to avoid fines. Ford, Honda and Mazda
              have faced particular challenges due to their smaller EV ranges.
            </p>
            <p>
              The industry response has been aggressive discounting. EV discounts
              have risen over 200% since the mandate took effect, significantly
              outpacing discounts on petrol and diesel cars. Manufacturers are
              willing to sell EVs at or below cost rather than pay £15,000 per
              car in fines.
            </p>

            <h2>The flexibility mechanisms</h2>
            <p>
              The mandate includes some breathing room. Manufacturers can borrow
              credits from future years — up to 75% of their annual target in
              2024, declining to 25% by 2026. This lets them smooth out shortfalls
              but creates a debt they must repay through higher EV sales later.
            </p>
            <p>
              They can also trade credits. A manufacturer that exceeds its target
              (like Tesla) can sell surplus credits to one that falls short (like
              a traditional brand with few EV models). This credit trading is a
              significant revenue stream for pure-EV manufacturers and a real cost
              for laggards.
            </p>

            <h2>What this means for new EV buyers</h2>
            <p>
              The mandate is good news if you&apos;re buying a new EV. Manufacturers
              need to shift electric cars to hit their targets, which means
              competitive pricing, generous finance deals and better part-exchange
              values. The government has also extended EV purchase grants of up to
              £3,750 as part of a £3.6 billion support package.
            </p>
            <p>
              The flipside: new petrol and diesel cars may get more expensive.
              Manufacturers are cross-subsidising EV discounts by increasing ICE
              prices, and the £15,000 fine effectively puts a floor under the cost
              of selling a non-electric car. If you&apos;re considering switching,
              the financial case for going electric is getting stronger every year.
            </p>

            <h2>What this means for used EV buyers</h2>
            <p>
              The mandate&apos;s biggest impact on the used market is supply. As
              manufacturers push more new EVs out the door — many on two-to-three-year
              lease deals — those cars return to the used market in waves. This is
              exactly what happened in 2023–2024, when a flood of lease returns
              drove used EV prices down sharply (see our{" "}
              <Link href="/guides/ev-depreciation-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV depreciation guide
              </Link>
              ).
            </p>
            <p>
              For used buyers, this is excellent. The mandate ensures a steady and
              growing supply of relatively young used EVs at competitive prices.
              A three-year-old EV that was originally discounted to hit the mandate
              target, then returned from a lease, represents tremendous value —
              modern technology, good battery health, and a price well below what
              someone originally paid.
            </p>
            <p>
              The used EV market is already responding: sales surged 67%
              year-on-year in 2026, and used EVs are now selling faster than the
              wider used car market. As awareness grows and charging infrastructure
              improves, this trend should continue.
            </p>

            <h2>The bigger picture</h2>
            <p>
              The ZEV mandate is part of the UK&apos;s broader net-zero strategy.
              Whether you agree with the policy or not, it&apos;s creating a
              market dynamic that benefits EV buyers — particularly used buyers.
              New EVs are being discounted, used supply is growing, and the
              economics of running an EV on a cheap{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging tariff
              </Link>{" "}
              continue to improve relative to petrol.
            </p>
            <p>
              For a practical comparison of what running an EV actually costs
              versus a petrol car, see our{" "}
              <Link href="/guides/ev-vs-petrol-cost-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV versus petrol running cost guide
              </Link>
              . Or jump straight to the{" "}
              <Link href="/compare" className="text-emerald-600 hover:text-emerald-700 font-medium">
                TCO comparison tool
              </Link>{" "}
              to see the numbers for specific models.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/ev-depreciation-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV depreciation and resale value
            </Link>
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/guides/ev-road-tax-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV road tax UK guide
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15,000
            </Link>
            <Link href="/guides/best-small-evs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best small EVs UK
            </Link>
            <Link href="/guides/chinese-evs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Chinese EVs in the UK
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Ready to see the numbers?
          </h2>
          <p className="mt-2 text-emerald-100">
            Compare total cost of ownership for any EV against a petrol equivalent — charging, tax, insurance and depreciation all included.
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
