import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Chinese EV brands cluster.
// Targets: "chinese ev cars", "chinese electric cars uk",
// "byd uk", "mg ev", "leapmotor t03", "leapmotor b10"

export const metadata: Metadata = {
  title:
    "Chinese Electric Cars UK 2026: BYD, MG, Leapmotor and More | HonestRange",
  description:
    "Every Chinese electric car on sale in the UK in 2026: BYD, MG, Leapmotor, GWM Ora, Xpeng and more. Prices, range, warranty, safety ratings and what to watch out for.",
};

export default function ChineseEvsUk() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What Chinese electric cars are available in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "As of late 2026, Chinese EV brands selling in the UK include BYD (Dolphin, Dolphin Surf, Atto 3, Seal, Sealion 7), MG (MG4 EV, MG S5 EV, MG5 EV, Cyberster), Leapmotor (T03, B10, C10), GWM Ora (Ora 03), Xpeng (G6, P7) and Smart (#1, #3). Many are priced well below European and Japanese alternatives."
        }
      },
      {
        "@type": "Question",
        "name": "What is the cheapest Chinese EV in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The cheapest Chinese electric car in the UK is the Leapmotor T03 at £12,995, a city car with 165 miles of range and a 37.3 kWh battery. The BYD Dolphin Surf starts at £18,650, and the MG4 EV from £23,495. On the used market, early MG ZS EVs can be found from about £10,000."
        }
      },
      {
        "@type": "Question",
        "name": "Which Chinese EV brands sell cars in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The main Chinese EV brands in the UK are BYD, MG (owned by SAIC), Leapmotor (partnered with Stellantis), GWM Ora, Xpeng, and Smart (Geely-Mercedes joint venture). BYD and MG have the widest dealer networks and highest sales volumes. Leapmotor has grown fastest in 2026, reaching over 7,000 UK registrations in its first year."
        }
      },
      {
        "@type": "Question",
        "name": "Are Chinese electric cars safe?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most Chinese EVs sold in the UK have received strong Euro NCAP safety ratings. The MG4 EV scored 4 stars, while the BYD Atto 3 and Xpeng G6 achieved 5 stars. All vehicles must meet the same UK safety regulations regardless of where they are manufactured."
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

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-sky-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M10 2v16M2 10h16M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Data
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Chinese electric cars UK 2026: BYD, MG, Leapmotor and more
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Chinese brands now sell some of the most competitive electric cars in Britain.
            Here&apos;s every major player, what they offer, and what you need to know
            before buying.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>The Chinese EV wave</h2>
            <p>
              Chinese manufacturers now offer some of the most competitive electric cars
              on sale in the UK. BYD is the world&apos;s top-selling EV manufacturer by
              volume. MG, owned by SAIC Motor, has built a network of over 150 UK
              dealerships, a broader presence than Mazda or Honda. Leapmotor, GWM Ora,
              Xpeng and Smart have all joined them with models priced well below
              European and American rivals.
            </p>
            <p>
              One reason UK prices are especially competitive: the UK&apos;s import duty
              on Chinese-made EVs is just 2.5%, far lower than the EU&apos;s tariffs of
              17% to 45% introduced in 2024. That means the same BYD or MG can cost
              thousands less in Britain than across the Channel. Whether that gap
              persists depends on trade policy, but for now UK buyers benefit
              a lot.
            </p>

            <h2>BYD</h2>
            <p>
              BYD (Build Your Dreams) is the largest EV manufacturer in the world and has
              expanded rapidly into the UK since 2022. The current lineup starts with the{" "}
              <Link href="/cars/byd-dolphin-60-2023" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Dolphin
              </Link>{" "}
              from around £18,650, a compact hatchback that undercuts most European
              rivals by several thousand pounds. The{" "}
              <Link href="/cars/byd-atto3-60-2022" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Atto 3 Evo
              </Link>{" "}
              is a family SUV at £38,990. The Seal saloon starts at £45,730 and offers
              354 miles of WLTP range, putting it in direct competition with the Tesla
              Model 3. The Sealion 7, a larger SUV, starts at £44,990.
            </p>
            <p>
              All BYD models use the company&apos;s proprietary LFP Blade battery
              technology, a lithium iron phosphate chemistry that prioritises longevity
              and safety over energy density. Early owner data shows under 3% battery
              degradation after two years of use. BYD offers a 6 to 7 year vehicle
              warranty depending on the model, with battery coverage extending to 8
              years. The UK dealer network has grown to roughly 100 to 130 locations.
            </p>

            <h2>MG</h2>
            <p>
              MG is the most established Chinese-owned brand in Britain, partly because
              the name has a century of British heritage. The{" "}
              <Link href="/cars/mg-zs-ev-44-2019" className="text-emerald-600 hover:text-emerald-700 font-medium">
                MG4
              </Link>{" "}
              hatchback starts from £27,245 and has earned strong reviews for its
              handling and value. The MG S5 EV, which replaced the ZS EV in 2025,
              starts from £28,745 as a compact SUV. The{" "}
              <Link href="/cars/mg5-ev-lr-61-2021" className="text-emerald-600 hover:text-emerald-700 font-medium">
                MG5 EV
              </Link>{" "}
              estate remains one of the only electric estate cars on sale. And the
              Cyberster is MG&apos;s electric sports car, a two-seat roadster that
              signals the brand&apos;s ambition beyond budget models.
            </p>
            <p>
              MG&apos;s 7-year, 80,000-mile warranty is the most generous of any
              manufacturer selling in the UK. The dealer network of over 150 locations
              makes servicing straightforward in most parts of the country. Every
              current MG EV has achieved a 5-star Euro NCAP safety rating.
            </p>

            <h2>Leapmotor</h2>
            <p>
              Leapmotor has been one of the surprise success stories of 2026. Backed
              by Stellantis (the group behind Vauxhall, Peugeot and Fiat) for
              European distribution, parts and after-sales, the brand racked up over
              7,300 UK registrations in its first 12 months since launching in March
              2025. In March 2026 alone, Leapmotor outsold Toyota and Nissan in the
              EV segment, taking a 2.2% share of the UK electric car market.
            </p>

            <h3>T03: the &pound;12,995 city car</h3>
            <p>
              The T03 is currently the cheapest Chinese EV on sale and the
              second-cheapest new car in the UK after the Dacia Spring. It has a
              37.3 kWh battery giving 165 miles of WLTP range (about 140 in
              real-world driving). Standard equipment includes a panoramic sunroof,
              adaptive cruise control and a 10.1-inch touchscreen. It&apos;s strictly
              a four-seater with a 210-litre boot. Rapid charging tops out at 48 kW,
              so it&apos;s a city car first and foremost. Insurance group 25.
            </p>

            <h3>B10: the &pound;29,995 compact SUV</h3>
            <p>
              The B10 is where Leapmotor gets serious. A 67.1 kWh battery gives up
              to 270 miles of range, rapid charging at up to 168 kW (30 to 80% in
              about 20 minutes), and there&apos;s a 430-litre boot (1,700 litres with
              seats folded) plus a 25-litre frunk. Vehicle-to-load and a heat pump
              are standard. At &pound;29,995, it undercuts the Volkswagen ID.4 and
              Skoda Elroq while matching them on range. A range-extender hybrid B10
              is also available at &pound;31,495 with a combined range of 559 miles.
            </p>

            <h3>C10 and what&apos;s coming next</h3>
            <p>
              The C10 family SUV starts at &pound;32,750 after grant, with a 69.9 kWh
              battery and 263 miles of range. It scored 5 stars from Euro NCAP. A
              hybrid C10 is also available. Leapmotor has confirmed two more models
              for the UK in 2026: the B05 hatch and the B03X compact SUV, both
              expected to slot below the B10 on price.
            </p>
            <p>
              The Stellantis partnership means parts and servicing run through 70
              existing UK retailers (with a target of 100+ by the end of 2026) rather
              than a brand-new network, which is reassuring for a brand with only one
              year of UK track record. The trade-off is a shorter vehicle warranty of
              3 to 4 years, 60,000 miles, well below MG or BYD. Battery warranty is
              8 years, 100,000 miles, which matches the industry standard.
            </p>

            <h2>Other brands worth knowing</h2>
            <p>
              <strong>GWM Ora 03</strong> is priced from £24,995 to £32,995 depending
              on battery size and trim. Early models suffered from software glitches
              and infotainment issues, but GWM has pushed updates that have improved
              things a lot. The retro styling divides opinion, but the
              price-to-specification ratio is strong.
            </p>
            <p>
              <strong>Xpeng G6</strong> starts at £39,990 and offers 354 miles of WLTP
              range with class-leading 280 kW DC charging, one of the fastest charging
              speeds available in any production car at this price. Xpeng&apos;s UK
              dealer network is still small, so check coverage in your area before
              committing.
            </p>
            <p>
              <strong>Smart #1</strong> is a joint venture between Geely and Mercedes-Benz,
              priced from £31,950. It&apos;s a compact SUV with premium interior quality
              that benefits from Mercedes&apos;s design input. Despite the branding, the
              car is designed and manufactured in China.
            </p>
            <p>
              <strong>Polestar</strong> is a Swedish brand that manufactures its cars in
              China. The Polestar 2 and Polestar 4 sit in the premium segment, competing
              with Tesla and BMW rather than MG and BYD on price. Servicing runs through
              the Volvo dealer network, which is well-established across the UK.
            </p>

            <h2>Safety ratings</h2>
            <p>
              Every major Chinese-manufactured EV sold in the UK has achieved the maximum
              5-star Euro NCAP safety rating. This is worth emphasising because early
              concerns about build quality from Chinese factories have not been borne
              out in crash testing.
            </p>

            {/* Safety table */}
            <div className="overflow-x-auto -mx-2">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-left text-gray-500">
                    <th className="py-2 pr-4 font-medium">Car</th>
                    <th className="py-2 pr-4 font-medium">Euro NCAP</th>
                    <th className="py-2 pr-4 font-medium">Adult</th>
                    <th className="py-2 font-medium">Child</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4">BYD Seal</td>
                    <td className="py-2 pr-4">5 stars</td>
                    <td className="py-2 pr-4">91%</td>
                    <td className="py-2">85%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4">BYD Atto 3</td>
                    <td className="py-2 pr-4">5 stars</td>
                    <td className="py-2 pr-4">85%</td>
                    <td className="py-2">77%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4">MG4</td>
                    <td className="py-2 pr-4">5 stars</td>
                    <td className="py-2 pr-4">84%</td>
                    <td className="py-2">78%</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4">Xpeng G6</td>
                    <td className="py-2 pr-4">5 stars</td>
                    <td className="py-2 pr-4">86%</td>
                    <td className="py-2">80%</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Leapmotor C10</td>
                    <td className="py-2 pr-4">5 stars</td>
                    <td className="py-2 pr-4">83%</td>
                    <td className="py-2">79%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Warranty comparison</h2>
            <p>
              Warranty terms vary a lot between Chinese EV brands. MG leads
              with 7 years of cover, while Leapmotor and Polestar offer the least at
              3 to 4 years. Battery warranties are more consistent at 8 years across
              most brands.
            </p>

            {/* Warranty table */}
            <div className="overflow-x-auto -mx-2">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-left text-gray-500">
                    <th className="py-2 pr-4 font-medium">Brand</th>
                    <th className="py-2 pr-4 font-medium">Vehicle</th>
                    <th className="py-2 font-medium">Battery</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4">MG</td>
                    <td className="py-2 pr-4">7yr / 80,000 mi</td>
                    <td className="py-2">7yr / 80,000 mi</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4">BYD</td>
                    <td className="py-2 pr-4">6-7yr / 100,000-150,000 mi</td>
                    <td className="py-2">8yr / 125,000-150,000 mi</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4">GWM Ora</td>
                    <td className="py-2 pr-4">5yr / unlimited</td>
                    <td className="py-2">8yr / 100,000 mi</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4">Leapmotor</td>
                    <td className="py-2 pr-4">3-4yr / 60,000 mi</td>
                    <td className="py-2">8yr / 100,000 mi</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Polestar</td>
                    <td className="py-2 pr-4">4yr / 60,000 mi</td>
                    <td className="py-2">8yr / 100,000 mi</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>What to watch out for</h2>
            <p>
              <strong>Resale values</strong> are the biggest concern. Chinese-brand EVs
              are currently losing 40% to 50% of their value over three years, compared
              to 28% to 35% for established brands like Tesla, BMW and Volkswagen. If
              you plan to sell after three years, factor in a steeper depreciation hit.
              Leasing rather than buying is worth considering if depreciation concerns
              you, as it shifts the residual value risk to the finance company.
            </p>
            <p>
              <strong>Servicing networks</strong> are thinner outside major cities.
              MG&apos;s 150+ dealers make it the exception. BYD is expanding quickly
              but still has gaps in rural areas. Xpeng and GWM Ora have far fewer
              locations. Check that there&apos;s a service centre within reasonable
              distance of where you live before committing.
            </p>
            <p>
              <strong>Parts availability</strong> can be slower than for established
              manufacturers. Body panels for Chinese-brand EVs currently take 8 to 16
              weeks to arrive after an accident, compared to 2 to 4 weeks for Toyota
              or Volkswagen. This means longer repair times and potentially longer
              periods without your car if it&apos;s damaged.
            </p>
            <p>
              <strong>Long-term reliability</strong> is still unknown. None of these
              brands have 10+ years of UK ownership data. Early signs from BYD&apos;s
              Blade battery are encouraging, and MG&apos;s ZS EV has been on sale since
              2019 without major reported issues. But if a proven long-term track record
              matters to you, these brands cannot offer one yet.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/cheapest-new-evs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Cheapest new EVs UK
            </Link>
            <Link href="/guides/best-small-evs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best small EVs UK
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15k
            </Link>
            <Link href="/guides/ev-insurance-costs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV insurance costs
            </Link>
            <Link href="/data/real-vs-wltp-range-gap" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Real-world range data
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Compare Chinese EVs side by side
          </h2>
          <p className="mt-2 text-emerald-100">
            Real-world range, running costs and charging times for every BYD, MG and Leapmotor on sale.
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
