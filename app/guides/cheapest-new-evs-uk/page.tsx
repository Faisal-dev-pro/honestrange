import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Cost/Budget cluster.
// Targets: "cheapest new electric car UK", "cheap electric vehicle",
// "dacia sandero 2028 electric vehicle", "cheapest EV UK",
// "affordable electric cars UK", "budget electric car"

export const metadata: Metadata = {
  title: "Cheapest New Electric Cars UK 2026: Every EV Under £25,000 Ranked",
  description:
    "Every new electric car you can buy in the UK for under £25,000, ranked by price. From the Dacia Spring at £11,990 to the Renault 5 at £21,495. Plus what we know about the Dacia Sandero Electric coming in 2027-2028.",
};

export default function CheapestNewEvsUk() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the cheapest new electric car in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Dacia Spring is the cheapest new electric car in the UK at £11,990 on the road. It has a 24.3 kWh battery and about 140 miles of real-world range. The Leapmotor T03 is the next cheapest at £12,995 with a bigger 37.3 kWh battery and 165 miles of range."
        }
      },
      {
        "@type": "Question",
        "name": "When is the Dacia Sandero Electric coming to the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Dacia Sandero Electric is expected in 2027 or 2028. It will use the same AmpR Small platform as the Renault 5, with battery options of 40 kWh and 52 kWh giving an estimated range of around 200-250 miles. Pricing has not been confirmed, but Dacia has said it will be one of the cheapest electric cars in Europe."
        }
      },
      {
        "@type": "Question",
        "name": "Can you get a new electric car for under £20,000 in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. As of late 2026, you can buy the Dacia Spring from £11,990, the Leapmotor T03 from £12,995, and the Fiat 500e from about £17,245 after the government grant. The Citroen e-C3 starts at £18,495, and the BYD Dolphin Surf from £18,650. More sub-£20,000 EVs are expected in 2027."
        }
      },
      {
        "@type": "Question",
        "name": "Is the Dacia Spring worth buying?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Dacia Spring is the UK's cheapest new car of any type at £11,990. It works well as a city car with about 140 miles of real-world range. The downsides are slow rapid charging (40 kW max), basic interior, and limited motorway range. For urban commuting on a tight budget, it's hard to beat. For longer journeys, the Leapmotor T03 offers more range and a bigger battery for £1,000 more."
        }
      },
      {
        "@type": "Question",
        "name": "What is the cheapest electric car with decent range?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The cheapest new EV with over 200 miles of range is the Citroen e-C3 at £18,495 with up to 201 miles WLTP. The Renault 5 offers up to 252 miles for £21,495 (52 kWh version). For the best range per pound, the MG4 Urban Long Range gives 258 miles for £25,995."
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
              <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Cost
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Cheapest new electric cars in the UK: every EV under &pound;25,000
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            You don&apos;t need to spend &pound;40,000 to go electric. Here&apos;s every new
            EV you can buy in the UK for under &pound;25,000, ranked cheapest first,
            plus what we know about the Dacia Sandero Electric coming in 2027-2028.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Every new EV under &pound;25,000</h2>
            <p>
              Two years ago, the cheapest new electric car in the UK cost about
              &pound;27,000. The market has changed fast. You can now buy a brand
              new EV for under &pound;12,000, and there are over a dozen options
              below &pound;25,000.
            </p>
            <p>
              Here&apos;s the full list, ranked by on-the-road price. Where the
              government&apos;s Electric Car Grant applies (up to &pound;3,750 on
              eligible models priced under &pound;37,000), we&apos;ve shown the
              after-grant price.
            </p>

            <div className="overflow-x-auto -mx-2 sm:-mx-4">
              <table className="w-full text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-gray-200 text-left text-gray-500">
                    <th className="py-3 px-2 font-semibold">#</th>
                    <th className="py-3 px-2 font-semibold">Model</th>
                    <th className="py-3 px-2 font-semibold">Price</th>
                    <th className="py-3 px-2 font-semibold">Range (WLTP)</th>
                    <th className="py-3 px-2 font-semibold">Battery</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2">1</td>
                    <td className="py-3 px-2 font-medium">Dacia Spring</td>
                    <td className="py-3 px-2">&pound;11,990</td>
                    <td className="py-3 px-2">140 mi</td>
                    <td className="py-3 px-2">24.3 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2">2</td>
                    <td className="py-3 px-2 font-medium">Leapmotor T03</td>
                    <td className="py-3 px-2">&pound;12,995</td>
                    <td className="py-3 px-2">165 mi</td>
                    <td className="py-3 px-2">37.3 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2">3</td>
                    <td className="py-3 px-2 font-medium">Fiat 500e</td>
                    <td className="py-3 px-2">&pound;17,245*</td>
                    <td className="py-3 px-2">118-201 mi</td>
                    <td className="py-3 px-2">24-42 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2">4</td>
                    <td className="py-3 px-2 font-medium">Citro&euml;n e-C3</td>
                    <td className="py-3 px-2">&pound;18,495</td>
                    <td className="py-3 px-2">Up to 201 mi</td>
                    <td className="py-3 px-2">44 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2">5</td>
                    <td className="py-3 px-2 font-medium">Hyundai Ioniq 3</td>
                    <td className="py-3 px-2">&pound;18,495*</td>
                    <td className="py-3 px-2">Up to 213 mi</td>
                    <td className="py-3 px-2">42 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2">6</td>
                    <td className="py-3 px-2 font-medium">BYD Dolphin Surf</td>
                    <td className="py-3 px-2">&pound;18,650</td>
                    <td className="py-3 px-2">137-200 mi</td>
                    <td className="py-3 px-2">30-43.2 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2">7</td>
                    <td className="py-3 px-2 font-medium">Fiat Grande Panda EV</td>
                    <td className="py-3 px-2">&pound;20,995</td>
                    <td className="py-3 px-2">Up to 199 mi</td>
                    <td className="py-3 px-2">44 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2">8</td>
                    <td className="py-3 px-2 font-medium">Renault 5</td>
                    <td className="py-3 px-2">&pound;21,495</td>
                    <td className="py-3 px-2">193-252 mi</td>
                    <td className="py-3 px-2">40-52 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2">9</td>
                    <td className="py-3 px-2 font-medium">Nissan Micra EV</td>
                    <td className="py-3 px-2">&pound;21,495</td>
                    <td className="py-3 px-2">196-257 mi</td>
                    <td className="py-3 px-2">40-52 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2">10</td>
                    <td className="py-3 px-2 font-medium">Citro&euml;n e-C3 Aircross</td>
                    <td className="py-3 px-2">&pound;23,495</td>
                    <td className="py-3 px-2">188-249 mi</td>
                    <td className="py-3 px-2">44-54 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2">11</td>
                    <td className="py-3 px-2 font-medium">MG4 EV Urban</td>
                    <td className="py-3 px-2">&pound;23,495</td>
                    <td className="py-3 px-2">218 mi</td>
                    <td className="py-3 px-2">51 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2">12</td>
                    <td className="py-3 px-2 font-medium">Hyundai Inster</td>
                    <td className="py-3 px-2">&pound;23,775</td>
                    <td className="py-3 px-2">Up to 229 mi</td>
                    <td className="py-3 px-2">42-49 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2">13</td>
                    <td className="py-3 px-2 font-medium">Vauxhall Frontera Electric</td>
                    <td className="py-3 px-2">&pound;23,995</td>
                    <td className="py-3 px-2">Up to 199 mi</td>
                    <td className="py-3 px-2">44 kWh</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              * After government Electric Car Grant. Prices as of autumn 2026.
              Some models available in multiple battery sizes. Check manufacturer
              sites for current pricing.
            </p>

            <h2>The standout picks</h2>

            <h3>Best for tight budgets: Dacia Spring (&pound;11,990)</h3>
            <p>
              The cheapest new car in the UK, full stop. Not just the cheapest
              EV. At &pound;11,990, the Spring costs less than most supermini
              petrols. The trade-off is obvious: it&apos;s small, basic, and the
              24.3 kWh battery gives about 140 miles of real-world range. Rapid
              charging tops out at just 40 kW, so this is a city car, not a
              motorway cruiser. But for short commutes and local driving, it&apos;s
              remarkable value. A second-generation Spring is expected to go on
              sale in early 2027.
            </p>

            <h3>Best value overall: Leapmotor T03 (&pound;12,995)</h3>
            <p>
              For &pound;1,000 more than the Spring, the{" "}
              <Link href="/guides/chinese-evs-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Chinese-made Leapmotor T03
              </Link>{" "}
              gives you a bigger 37.3 kWh battery and 165 miles of range. It
              comes surprisingly well equipped too: panoramic sunroof, adaptive
              cruise control, and a 10.1-inch touchscreen are all standard. The
              downside is it&apos;s strictly a four-seater with a small boot (210
              litres), and rapid charging maxes out at 48 kW. Sold through
              Stellantis dealers, so the network is established.
            </p>

            <h3>Best for range on a budget: Renault 5 (&pound;21,495)</h3>
            <p>
              The Renault 5 is the car that made affordable EVs feel desirable.
              The 52 kWh version does up to 252 miles, which is genuine
              all-rounder territory. It handles well, looks great, and the
              interior is a big step up from the budget options. The 40 kWh
              version at &pound;21,495 still manages 193 miles. For most people
              who can stretch to the low twenties, this is the pick of the
              affordable EV market.
            </p>

            <h3>Best all-rounder under &pound;20,000: Citro&euml;n e-C3 (&pound;18,495)</h3>
            <p>
              The e-C3 was a game changer when it launched. A 44 kWh battery
              giving up to 201 miles, from under &pound;19,000, in a practical
              five-door body. It rides well, the interior is simple but solid,
              and it charges at up to 100 kW. This is the cheapest EV with
              genuinely usable range for mixed driving.
            </p>

            <h2>The Dacia Sandero Electric: what we know</h2>
            <p>
              The Dacia Sandero is already Europe&apos;s best-selling car in
              petrol form. An electric version is confirmed for 2027 or 2028,
              and the search interest is huge. Here&apos;s what&apos;s been
              confirmed so far.
            </p>
            <p>
              The Sandero Electric will use Renault Group&apos;s AmpR Small
              platform, the same underpinnings as the Renault 5 and Renault 4.
              That means it&apos;ll likely be offered with 40 kWh and 52 kWh
              battery options, giving an estimated range of 200 to 250 miles.
              Dacia CEO Denis Le Vot has said it will be one of the cheapest
              electric cars in Europe, and petrol, hybrid and electric versions
              will all be sold alongside each other.
            </p>
            <p>
              No UK pricing has been announced. Based on the current Sandero
              petrol (from about &pound;13,000) and the Renault 5 Electric
              (from &pound;21,495), a reasonable estimate for the Sandero
              Electric is somewhere in the &pound;18,000 to &pound;22,000 range.
              If Dacia positions it below the Renault 5 (which they almost
              certainly will), it could be the best-value long-range EV on the
              market.
            </p>
            <p>
              There&apos;s also talk of a higher-riding Sandero Stepway
              Electric variant, which would compete with small electric
              crossovers like the Citro&euml;n e-C3 Aircross and Vauxhall
              Frontera Electric. We&apos;ll update this page as pricing and
              specs are confirmed.
            </p>

            <h2>How the UK Electric Car Grant works</h2>
            <p>
              The government&apos;s Electric Car Grant knocks up to &pound;3,750
              off the price of eligible new EVs. There are two bands: Band 1
              gives up to &pound;3,750 on cars priced under &pound;32,000, and
              Band 2 gives &pound;1,500 on cars between &pound;32,000 and
              &pound;37,000. Not every manufacturer participates, so check
              whether the car you&apos;re looking at qualifies.
            </p>
            <p>
              Some brands offer their own grants instead. Leapmotor has its own
              LEAP-GRANT discount applied at purchase. BYD and MG are not
              currently in the government scheme. The grant situation changes
              regularly, so always check the latest before ordering.
            </p>

            <h2>New vs used: which makes more sense?</h2>
            <p>
              With new EVs starting at &pound;11,990, the gap between new and
              used has narrowed a lot. But used EVs still offer serious value,
              especially if you&apos;re comfortable with{" "}
              <Link href="/guides/ev-battery-life-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                checking battery health
              </Link>.
            </p>
            <p>
              A three-year-old Renault Zoe or Nissan Leaf can be found for
              &pound;8,000 to &pound;12,000 with decent battery health. You
              can browse options in our{" "}
              <Link href="/guides/best-used-evs-under-15k" className="text-emerald-600 hover:text-emerald-700 font-medium">
                best used EVs under &pound;15k
              </Link>{" "}
              guide. For those with a bit more budget, salary sacrifice through
              your employer is often the cheapest way to get a brand new EV. See
              our{" "}
              <Link href="/guides/ev-salary-sacrifice-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                salary sacrifice guide
              </Link>{" "}
              for how it works.
            </p>

            <h2>Running costs: where cheap EVs really win</h2>
            <p>
              The purchase price is only part of the story. Cheap EVs win on
              running costs too.
            </p>
            <p>
              Charging at home on a{" "}
              <Link href="/guides/ev-tariffs-compared" className="text-emerald-600 hover:text-emerald-700 font-medium">
                cheap off-peak EV tariff
              </Link>{" "}
              costs roughly 2-3p per mile. Petrol costs 12-15p per mile. Over
              10,000 miles a year, that&apos;s a saving of about &pound;1,000.
              Road tax is &pound;0 for EVs registered before April 2025, and
              low even after that. Insurance can be higher on some models, but
              the Dacia Spring and Leapmotor T03 sit in low insurance groups.
              Check our{" "}
              <Link href="/guides/ev-vs-petrol-cost-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV vs petrol cost comparison
              </Link>{" "}
              for the full breakdown.
            </p>

            <h2>The honest take</h2>
            <p>
              The affordable EV market in 2026 is unrecognisable from even two
              years ago. The cheapest new EVs now cost less than equivalent
              petrol cars, and the range is getting genuinely usable. If you
              mainly drive under 150 miles a day (which is most people), a
              sub-&pound;15,000 EV like the Dacia Spring or Leapmotor T03 will
              do the job.
            </p>
            <p>
              If you need more range, the Citro&euml;n e-C3 and Renault 5 offer
              200+ miles from under &pound;22,000. And the Dacia Sandero Electric
              arriving in 2027-2028 could push prices down even further.
            </p>
            <p>
              The biggest thing holding people back from cheap EVs isn&apos;t the
              car, it&apos;s{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging access
              </Link>. If you can charge at home (or at work), a budget EV makes
              financial sense right now. If you rely on public charging, the
              costs are higher and the experience is less convenient. Check our{" "}
              <Link href="/guides/charging-ev-without-driveway" className="text-emerald-600 hover:text-emerald-700 font-medium">
                guide to charging without a driveway
              </Link>{" "}
              if that&apos;s your situation.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running costs
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under &pound;15k
            </Link>
            <Link href="/guides/ev-grants-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV grants and incentives UK
            </Link>
            <Link href="/guides/ev-salary-sacrifice-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV salary sacrifice explained
            </Link>
            <Link href="/guides/chinese-evs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Chinese EVs in the UK
            </Link>
            <Link href="/guides/best-small-evs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best small EVs UK
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Compare any EV side by side
          </h2>
          <p className="mt-2 text-emerald-100">
            Real-world range, battery data, charging costs and total cost of ownership for every model.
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
