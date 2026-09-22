import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Guide: EV depreciation and resale value UK.
// Targets: "electric car depreciation UK", "EV depreciation", "do electric cars lose value",
// "which electric cars hold value best", "used EV prices UK 2026",
// "best value used electric car"

export const metadata: Metadata = {
  title: "EV Depreciation UK 2026: Which Electric Cars Hold Their Value?",
  description:
    "How fast do electric cars depreciate in the UK? Which models hold value and which don't? Real market data on used EV prices, depreciation curves, and why 2026 is a buyer's window.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do electric cars depreciate faster than petrol cars?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Historically yes — EVs depreciated faster than petrol equivalents, losing up to 60% of value in three years during the 2022–2024 period. But the trend is reversing: three-year-old EVs posted 9.4% price growth in mid-2026, and used EV sales surged 67% year-on-year. The worst depreciation hit early adopters; today's used buyers benefit from it.",
      },
    },
    {
      "@type": "Question",
      name: "Which electric cars hold their value best in the UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tesla Model 3 and Model Y hold value best among mainstream EVs, followed by the Hyundai Ioniq 5 and Kia EV6. Popular, well-known models with good charging networks and software support tend to depreciate least. Niche or discontinued models like the Jaguar I-PACE and Mercedes EQC have seen the steepest drops.",
      },
    },
  ],
};

export default function EvDepreciationUk() {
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
            <span className="text-gray-700 font-medium">Depreciation</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M4 10h12M10 4v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Cost
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            EV depreciation UK: which electric cars hold their value, and why used buyers benefit
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Heavy depreciation on new EVs created the best used car bargains in
            a generation. But the market is turning. Here&apos;s what&apos;s
            happening to used EV prices and which models offer the best value now.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>The big picture: EVs depreciated fast, but the market is turning</h2>
            <p>
              Between 2022 and 2024, used EV prices fell sharply. Average used EV
              prices dropped from around £39,000 to roughly £20,000 — a decline
              driven by a flood of lease returns, falling new EV prices, and buyer
              uncertainty about battery life. Premium models were hit hardest, with
              some losing over £20,000 in value.
            </p>
            <p>
              That trend is now reversing. By mid-2026, three-year-old EVs posted
              9.4% price growth, used EV sales surged 67% year-on-year, and used
              EVs were selling faster than the wider used car market for three
              consecutive months. The supply of five-to-six-year-old used EVs is
              projected to fall 25 to 30% through 2026 as Covid-era production
              shortfalls work through the system, further supporting prices.
            </p>

            <h2>Which EVs have lost the most value?</h2>
            <p>
              Premium and niche models depreciated most severely. The Jaguar
              I-PACE, Mercedes EQC and early Porsche Taycan models lost the most
              in absolute terms — some Taycans shed up to £40,000 from their peak
              values. These cars were expensive when new, sold in relatively small
              numbers, and faced competition from newer models with better range
              and technology.
            </p>
            <p>
              The pattern is clear: cars from manufacturers who moved on quickly
              (Jaguar abandoned the I-PACE, Mercedes replaced the EQC with the
              EQA/EQB) depreciate fastest because parts, software updates and
              dealer expertise become uncertain. This is the same dynamic that
              affects discontinued petrol models, just amplified by the speed of
              EV development.
            </p>

            <h2>Which EVs hold their value best?</h2>
            <p>
              The Tesla Model 3 and Model Y lead the pack for value retention.
              Tesla&apos;s over-the-air updates, Supercharger network and brand
              recognition give buyers confidence that a used Tesla will continue
              to be supported. Three-year-old Model 3s typically sell for £18,000
              to £26,000 depending on variant, representing more moderate
              depreciation than most competitors.
            </p>
            <p>
              Among non-Tesla models, the Hyundai Ioniq 5 and Kia EV6 hold value
              well — strong reviews, 800V architecture for fast charging, and
              generous warranties help. At the budget end, the Nissan Leaf and
              Renault Zoe have already depreciated heavily and are now stabilising,
              making them excellent value at £9,000 to £14,000. See our{" "}
              <Link href="/guides/best-used-evs-under-15k" className="text-emerald-600 hover:text-emerald-700 font-medium">
                best used EVs under £15,000
              </Link>{" "}
              for specific recommendations.
            </p>

            <h2>What drives EV depreciation?</h2>
            <p>
              Several factors are specific to electric cars. <strong>Battery
              degradation anxiety</strong> has been the biggest drag — buyers
              worry about paying full price for a car with a diminished battery.
              In reality, most modern EVs retain 85 to 92% battery health after
              five years (see{" "}
              <Link href="/questions/how-much-battery-degradation-is-normal-after-5-years" className="text-emerald-600 hover:text-emerald-700 font-medium">
                how much degradation is normal
              </Link>
              ), but the perception has suppressed prices more than the reality
              warrants.
            </p>
            <p>
              <strong>Rapid model improvement</strong> also plays a role. A 2020
              EV with 200 miles of WLTP range competes against a 2024 model with
              300 miles, faster charging and newer technology — the older car has
              to drop its price significantly to compete. And <strong>fleet
              and lease returns</strong> created a supply glut in 2023–2024 as
              early corporate EV leases ended simultaneously.
            </p>
            <p>
              On the other hand, EVs have lower maintenance costs, no timing belt
              or clutch to worry about, and a simpler drivetrain that should last
              longer. As buyer understanding improves and battery health data
              becomes more transparent, the depreciation gap with petrol cars is
              narrowing.
            </p>

            <h2>Why 2026 is a buyer&apos;s window</h2>
            <p>
              The market is in an unusual sweet spot. Prices have already crashed
              from their 2022 peaks, creating genuine bargains. But the
              fundamentals are improving: used EV demand is surging, supply of
              older models is tightening, and buyer confidence is growing as EVs
              become mainstream. Industry analysts expect used EV prices to
              stabilise through 2026 before beginning a gradual recovery.
            </p>
            <p>
              For a used buyer, the depreciation that hurt original owners is your
              gain. A three-year-old EV that cost £40,000 new and now sells for
              £20,000 gives you the same battery, the same efficiency, and the same
              running cost advantage — at half the price. Combined with cheap{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging
              </Link>{" "}
              and lower{" "}
              <Link href="/guides/ev-road-tax-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                road tax
              </Link>
              , the total cost of ownership picture is compelling.
            </p>

            <h2>Depreciation and total cost of ownership</h2>
            <p>
              Depreciation is typically the largest single cost of car ownership —
              bigger than fuel, insurance and tax combined. But it cuts both ways.
              If you buy a new EV, heavy depreciation works against you. If you
              buy used, it works for you: someone else absorbed the biggest loss,
              and your ongoing costs (electricity, VED, maintenance) are lower than
              a petrol equivalent.
            </p>
            <p>
              This is why our{" "}
              <Link href="/compare" className="text-emerald-600 hover:text-emerald-700 font-medium">
                TCO comparison tool
              </Link>{" "}
              factors in depreciation alongside energy cost, tax and insurance. The
              cheapest car to buy is not always the cheapest car to own. A used EV
              with moderate depreciation and 2p-per-mile home charging often beats
              a cheap petrol car over three years.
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
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/guides/ev-road-tax-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV road tax UK guide
            </Link>
            <Link href="/guides/used-ev-buying-checklist" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Used EV buying checklist
            </Link>
            <Link href="/guides/ev-leasing-vs-buying-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Leasing vs buying an EV
            </Link>
            <Link href="/guides/zev-mandate-explained" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              ZEV mandate explained
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Find the best value used EV for your needs
          </h2>
          <p className="mt-2 text-emerald-100">
            Compare total cost of ownership — not just the sticker price — across every model in our catalogue.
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
