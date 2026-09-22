import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Buying advice cluster.
// Targets: "low mileage evs", "best ev for low mileage",
// "electric car low mileage drivers", "is an ev worth it for low mileage"

export const metadata: Metadata = {
  title: "Best EVs for Low Mileage Drivers UK (2026): When an EV Makes Sense",
  description:
    "Is an electric car worth it if you don't drive much? The best EVs for low mileage drivers in the UK, plus the honest maths on when the savings add up and when they don't.",
};

export default function BestEvsLowMileage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is an electric car worth it for low mileage drivers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It depends on how you buy. If you get a cheap used EV for under £10,000, the low running costs mean it can still save money even at 5,000 miles a year. But if you're paying a premium for a new EV, low mileage means fewer miles to recoup the higher purchase price, so the payback takes much longer."
        }
      },
      {
        "@type": "Question",
        "name": "What is the best EV for someone who doesn't drive much?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For low mileage drivers, a smaller, cheaper EV with a modest battery makes the most sense. Cars like a used Renault Zoe, Nissan Leaf, or Fiat 500e offer low running costs without the premium price of a long-range EV. You don't need 300 miles of range if you only drive 20 miles a day."
        }
      },
      {
        "@type": "Question",
        "name": "How many miles do you need to drive for an EV to save money?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "On a cheap used EV with home charging, you can save money from as little as 3,000 miles a year compared to a similar petrol car. On a new EV bought at a premium, you typically need 8,000 or more miles per year for the fuel savings to offset the higher purchase price within a reasonable timeframe."
        }
      },
      {
        "@type": "Question",
        "name": "Does low mileage affect EV battery health?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Low mileage is generally good for EV batteries since fewer charge cycles means less wear. However, leaving an EV parked for long periods at very high or very low charge levels can cause some degradation. The best practice is to keep the battery between 20 and 80 percent if the car sits unused for weeks at a time."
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

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-violet-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M10 2a8 8 0 110 16 8 8 0 010-16zm0 3v5l3.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Practical
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Best EVs for low mileage drivers in the UK
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            If you only drive 5,000 to 8,000 miles a year, you don&apos;t need a 300-mile
            battery. Here are the EVs that make financial sense for low mileage drivers,
            and the honest maths on when switching is — and isn&apos;t — worth it.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>The low mileage question</h2>
            <p>
              Most EV advice assumes you drive 10,000 or more miles a year. At that
              mileage, the fuel savings are obvious and add up quickly. But what if you
              only drive 5,000 miles? Or 3,000? The savings per mile are exactly the same,
              but there are fewer miles to collect them on.
            </p>
            <p>
              The key question is not &ldquo;are EVs cheaper per mile?&rdquo; — they almost
              always are, especially with{" "}
              <Link href="/guides/ev-tariffs-compared" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging on a cheap tariff
              </Link>. The question is whether the savings add up to enough to justify the
              purchase price. And the answer depends entirely on how you buy.
            </p>

            <h2>When low mileage EVs make sense</h2>
            <p>
              <strong>Buying a cheap used EV</strong> is where low mileage driving and
              electric cars fit together perfectly. A used Renault Zoe, Nissan Leaf, or
              MG ZS EV for £7,000 to £12,000 costs about the same as a decent used
              petrol car. At that price point, every mile you drive is cheaper — the
              fuel saving is pure profit from day one, no premium to recoup.
            </p>
            <p>
              <strong>Second car or city runabout</strong>: if this is a car that does the
              school run, supermarket trips, and the occasional 30-mile commute, a small
              EV with 100 to 150 miles of real range is perfect. You charge once or twice
              a week at home, the battery barely notices the load, and it costs next to
              nothing to run.
            </p>
            <p>
              <strong>Salary sacrifice</strong>: the BIK tax saving on electric cars is so
              large that a salary sacrifice EV can be cheaper per month than running a paid-off
              petrol car, regardless of mileage. See our{" "}
              <Link href="/guides/ev-leasing-vs-buying-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                leasing vs buying guide
              </Link>{" "}
              for the full comparison.
            </p>

            <h2>When it doesn&apos;t make sense</h2>
            <p>
              If you&apos;re paying a significant premium for a new EV over a petrol
              equivalent — say £10,000 more for a new Hyundai Kona Electric versus a
              petrol Kona — and you only drive 5,000 miles a year, it could take 8 to 10
              years to break even on fuel savings alone. At that point, depreciation and
              battery age start to eat into the equation.
            </p>
            <p>
              If you can&apos;t charge at home and rely on{" "}
              <Link href="/guides/charging-ev-without-driveway" className="text-emerald-600 hover:text-emerald-700 font-medium">
                public charging
              </Link>,
              the per-mile cost advantage shrinks further. At low mileage on expensive
              public chargers, the savings may not justify the switch at all.
            </p>

            <h2>Best EVs for low mileage drivers</h2>
            <p>
              For low mileage, you want the cheapest car that gives you enough range for
              your typical week without charging anxiety. That means a smaller battery,
              which means a lower purchase price. You do not need to pay for 300 miles
              of range you will never use.
            </p>
            <p>
              <strong>Used Renault Zoe (2019–2022)</strong>: From around £8,000. The
              52 kWh version gives roughly 180 miles of real range in mild weather.
              Comfortable, practical, and one of the cheapest EVs to own outright.
            </p>
            <p>
              <strong>Used Nissan Leaf (40 kWh, 2018+)</strong>: From around £9,000.
              A solid daily driver with roughly 120 to 140 miles of real range. The
              air-cooled battery does degrade faster than liquid-cooled rivals, so check
              the health bars. See our{" "}
              <Link href="/cars/nissan-leaf-40-2018" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Leaf range calculator
              </Link>{" "}
              for honest range at your age and mileage.
            </p>
            <p>
              <strong>Used Fiat 500e (2021+)</strong>: From around £12,000. The 42 kWh
              version offers roughly 140 miles of real range and is genuinely fun to
              drive around town. One of the best city EVs on the used market.
            </p>
            <p>
              <strong>Used MG ZS EV (2020+)</strong>: From around £11,000. A small SUV
              with a 51 kWh battery giving roughly 160 miles of real range. More space
              than the other picks, good value.
            </p>
            <p>
              <strong>New Dacia Spring</strong>: From around £15,000. The cheapest new
              EV in the UK. Its modest 26.8 kWh battery gives about 100 miles of real
              range, which is enough for most low mileage drivers. Basic, but the running
              costs are negligible.
            </p>

            <h2>The maths: low mileage EV vs petrol</h2>
            <p>
              At 5,000 miles per year with home charging on a 7p/kWh tariff, a typical
              small EV costs roughly £100 per year in electricity. A comparable petrol car
              at 45 mpg and 140p per litre costs about £710 per year in fuel. That&apos;s
              a saving of around £610 per year.
            </p>
            <p>
              On a used EV bought for the same price as a used petrol car, that £610
              saving starts from day one. On a new EV with a £10,000 premium, it takes
              over 16 years to break even on fuel alone — clearly not worth it for the
              fuel savings. But factor in lower servicing costs, zero road tax savings
              (while they last), and potential salary sacrifice benefits, and the picture
              improves.
            </p>
            <p>
              The honest answer: <strong>buy a cheap used EV</strong> if you want the
              lowest running costs at low mileage. Don&apos;t pay a big premium for a new
              one expecting to save it back in fuel — at 5,000 miles a year, you won&apos;t.
              Use the cost calculator on any{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>{" "}
              to see the numbers for your specific situation.
            </p>

            <h2>Battery health at low mileage</h2>
            <p>
              Low mileage is generally good for EV battery longevity. Fewer charge cycles
              means less chemical wear. A battery that has done 20,000 miles will typically
              retain more capacity than one that has done 60,000 miles, all else being equal.
            </p>
            <p>
              The one thing to watch is storage habits. If the car sits unused for long
              periods, keeping the battery between 20 and 80 percent is better than leaving
              it fully charged or nearly empty for weeks. Most modern EVs have a setting to
              limit charge to 80 percent for daily use — use it, especially if the car
              sits on the drive more than it moves.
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
            <Link href="/guides/best-small-evs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best small electric cars UK
            </Link>
            <Link href="/guides/ev-leasing-vs-buying-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Leasing vs buying an EV
            </Link>
            <Link href="/guides/ev-tariffs-compared" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV tariffs compared
            </Link>
            <Link href="/compare" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              TCO comparison tool
            </Link>
            <Link href="/questions/is-a-used-nissan-leaf-battery-still-any-good" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Is a used Nissan Leaf battery still any good?
            </Link>
            <Link href="/data/real-vs-wltp-range-gap" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Real vs WLTP range gap data
            </Link>
            <Link href="/guides/ev-battery-warranty-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV battery warranty by manufacturer
            </Link>
            <Link href="/guides/used-ev-buying-checklist" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Used EV buying checklist
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Run the numbers for your mileage
          </h2>
          <p className="mt-2 text-emerald-100">
            Enter your actual annual mileage on any car page to see if an EV saves you money at your driving level.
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
