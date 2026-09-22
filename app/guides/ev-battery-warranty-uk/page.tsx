import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Guide: EV battery warranty comparison UK.
// Targets: "EV battery warranty UK", "electric car battery warranty",
// "does EV battery warranty transfer", "what happens when EV warranty expires",
// "EV battery warranty by manufacturer"

export const metadata: Metadata = {
  title: "EV Battery Warranty UK: Every Manufacturer Compared (2026)",
  description:
    "Battery warranty terms for every major EV manufacturer in the UK: years, mileage, SOH guarantees, and whether coverage transfers to a second owner. Essential reading before buying used.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long is an EV battery warranty in the UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most EV manufacturers offer 8 years or 100,000 miles on the battery, guaranteeing at least 70% state of health. Hyundai and Kia lead with 10 years or 100,000 miles. MG offers 7 years or 80,000 miles. BYD offers 8 years or 155,000 miles. The warranty typically transfers to subsequent owners automatically.",
      },
    },
    {
      "@type": "Question",
      name: "Does EV battery warranty transfer to a second owner in the UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, most EV battery warranties in the UK transfer automatically to the second owner. The warranty period starts from the car's original registration date, not the date of second-hand purchase. Always verify with the specific manufacturer, as terms can vary.",
      },
    },
    {
      "@type": "Question",
      name: "What happens when my EV battery warranty expires?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "When the warranty expires, you are responsible for any battery issues. However, most EV batteries last well beyond the warranty period — a typical modern EV battery retains 80-90% capacity after 8 years. Battery replacement costs have fallen significantly and continue to drop. The risk of needing a full replacement within 10-15 years of normal use is low.",
      },
    },
  ],
};

export default function EvBatteryWarrantyUk() {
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
            <span className="text-gray-700 font-medium">Battery Warranty</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-sky-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M10 2v16M2 10h16M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Data
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            EV battery warranty UK: every manufacturer compared
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            The battery is the most expensive component in an electric car, and
            the warranty is your safety net. Here&apos;s what every major
            manufacturer offers, whether it transfers to a second owner, and what
            happens when it expires.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Battery warranty by manufacturer</h2>
            <p>
              Almost every EV manufacturer offers a separate battery warranty that
              is longer than the standard vehicle warranty. The battery warranty
              typically guarantees a minimum state of health (SOH) — usually 70% —
              within a set period and mileage limit, whichever comes first.
            </p>
            <p>
              Here are the current UK battery warranty terms for the brands most
              commonly found in the used market:
            </p>
            <p>
              <strong>Hyundai</strong> — 10 years / 100,000 miles, 70% SOH
              guarantee. The longest warranty period of any mainstream brand. Covers
              the Kona Electric, Ioniq 5, Ioniq 6 and the original Ioniq Electric.
            </p>
            <p>
              <strong>Kia</strong> — 10 years / 100,000 miles, 70% SOH guarantee.
              Matches Hyundai (same group). Covers the e-Niro, EV6 and Soul EV.
              Kia&apos;s standard vehicle warranty is also an industry-leading 7
              years.
            </p>
            <p>
              <strong>Tesla</strong> — 8 years / 100,000 miles (Model 3 Standard
              Range), 8 years / 120,000 miles (Model 3 Long Range, Model Y), or
              8 years / 150,000 miles (Model S, Model X). 70% SOH guarantee.
              Higher-mileage limits on long-range and premium models make Tesla
              competitive for high-mileage buyers.
            </p>
            <p>
              <strong>Nissan</strong> — 8 years / 100,000 miles, 70% SOH guarantee.
              Covers the Leaf (all variants) and Ariya. Note that early Leafs
              (2011–2017) had shorter original warranties — check the specific
              model year. Nissan now offers a 6-year vehicle warranty on new models.
            </p>
            <p>
              <strong>BMW</strong> — 8 years / 100,000 miles, 70% SOH guarantee.
              Covers the i3, i4, iX and iX1. The i3 is particularly relevant in
              the used market, with early models now approaching the end of their
              warranty period.
            </p>
            <p>
              <strong>Volkswagen Group (VW, Audi, Skoda, Cupra)</strong> — 8 years
              / 100,000 miles, 70% SOH guarantee across the group. Covers the
              ID.3, ID.4, ID.5, Audi Q4 e-tron, Skoda Enyaq and Cupra Born. All
              built on the same MEB platform with the same battery supplier.
            </p>
            <p>
              <strong>Mercedes-Benz</strong> — 8 years / 100,000 miles on most
              models, with some premium models offering up to 10 years / 155,000
              miles. 70% SOH guarantee. Covers the EQA, EQB, EQC, EQE and EQS.
            </p>
            <p>
              <strong>Stellantis (Peugeot, Vauxhall, Fiat)</strong> — 8 years /
              100,000 miles, 70% SOH guarantee. Covers the Peugeot e-208 and
              e-2008, Vauxhall Corsa-e and Mokka-e, and Fiat 500e. All share
              the same e-CMP or STLA platform batteries.
            </p>
            <p>
              <strong>Renault</strong> — 8 years / 100,000 miles, 70% SOH
              guarantee. Covers the Zoe, Megane E-Tech and Renault 5 E-Tech. Note
              that some early Zoes had battery lease arrangements rather than
              outright ownership — check this carefully on used purchases as it
              affects the warranty position.
            </p>
            <p>
              <strong>MG</strong> — 7 years / 80,000 miles. MG offers a generous
              vehicle warranty but the battery warranty has the shortest mileage
              limit of any major brand. If you drive more than about 11,400 miles
              per year, you&apos;ll hit the mileage cap before the time limit.
              Covers the MG4, MG5 and ZS EV.
            </p>
            <p>
              <strong>BYD</strong> — 8 years / 155,000 miles. BYD&apos;s Blade
              Battery (LFP chemistry) has an exceptionally high mileage limit,
              making it one of the best warranties for high-mileage drivers. Covers
              the Dolphin, Atto 3 and Seal.
            </p>
            <p>
              <strong>MINI</strong> — 8 years / 100,000 miles, 70% SOH guarantee.
              Covers the MINI Electric (Cooper SE).
            </p>

            <h2>Does the battery warranty transfer to a second owner?</h2>
            <p>
              Yes, in almost all cases. Most manufacturers state that battery
              warranties transfer automatically to subsequent owners. The clock
              starts from the car&apos;s original registration date, not your
              purchase date. So if you buy a four-year-old car with an eight-year
              battery warranty, you have four years of coverage remaining.
            </p>
            <p>
              Always verify this with the specific manufacturer or dealer before
              buying. Some may require registration of the change of ownership.
              Keep the service records — a warranty claim is easier to process with
              a documented history.
            </p>

            <h2>What does the warranty actually cover?</h2>
            <p>
              Battery warranties typically cover manufacturing defects and capacity
              loss below the guaranteed SOH threshold (usually 70%). If your
              battery degrades below 70% within the warranty period, the
              manufacturer will repair or replace it.
            </p>
            <p>
              What they generally don&apos;t cover: damage from accidents, water
              immersion, unauthorised modifications, or use of non-approved charging
              equipment. Normal degradation above the 70% threshold is not covered
              — a battery at 72% SOH after seven years is within spec and would not
              qualify for a warranty claim.
            </p>

            <h2>What happens when the warranty expires?</h2>
            <p>
              When the battery warranty expires, you&apos;re responsible for any
              battery issues. But this is less alarming than it sounds. Most modern
              EV batteries are engineered to last well beyond the warranty period.
              Real-world data shows typical degradation of about 2% per year for
              liquid-cooled batteries (see{" "}
              <Link href="/questions/how-much-battery-degradation-is-normal-after-5-years" className="text-emerald-600 hover:text-emerald-700 font-medium">
                how much degradation is normal
              </Link>
              ), meaning a battery at the end of an 8-year warranty might still
              have 80 to 88% of its original capacity.
            </p>
            <p>
              Battery replacement costs have fallen significantly and continue to
              drop. A full pack replacement for a Nissan Leaf currently costs
              around £5,000 to £8,000; for larger batteries in premium cars, £10,000
              to £20,000. But full replacements are rare — individual cell or module
              replacement is more common and much cheaper. The risk of needing a
              full replacement within 10 to 15 years of normal use is low.
            </p>

            <h2>Battery warranty and used EV buying decisions</h2>
            <p>
              When buying used, remaining warranty is a real differentiator. A
              2020 Kia e-Niro has battery coverage until 2030 (10-year warranty).
              A 2019 Nissan Leaf has coverage until 2027 (8-year warranty). That
              gap matters if you plan to keep the car for several years.
            </p>
            <p>
              Use our{" "}
              <Link href="/guides/used-ev-buying-checklist" className="text-emerald-600 hover:text-emerald-700 font-medium">
                used EV buying checklist
              </Link>{" "}
              for everything else to inspect before committing, and check the
              individual model pages in our{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car catalogue
              </Link>{" "}
              for real-world range and efficiency at your speed and temperature.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/used-ev-buying-checklist" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Used EV buying checklist
            </Link>
            <Link href="/questions/is-a-used-nissan-leaf-battery-still-any-good" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Is a used Nissan Leaf battery still any good?
            </Link>
            <Link href="/questions/how-much-battery-degradation-is-normal-after-5-years" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much battery degradation is normal?
            </Link>
            <Link href="/guides/ev-depreciation-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV depreciation and resale value
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15,000
            </Link>
            <Link href="/guides/best-evs-low-mileage" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best EVs for low-mileage drivers
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Check the real range for any model
          </h2>
          <p className="mt-2 text-emerald-100">
            Battery health determines range. See physics-based estimates for your speed and conditions on any car in our catalogue.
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
