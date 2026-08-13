import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Charging cluster.
// Targets: "best home EV charger UK 2026", "Ohme vs Zappi vs Wallbox",
// "home EV charger comparison UK", "cheapest home charger UK", "OZEV grant charger"

export const metadata: Metadata = {
  title: "Best Home EV Chargers UK 2026: Honest Comparison",
  description:
    "Compare the top home EV chargers: Ohme, Zappi, Wallbox, Hypervolt, Pod Point and more. Real prices, smart tariff support, and which one actually saves you money.",
};

export default function BestEvChargersUk() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the best home EV chargers in the UK in 2026?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The most popular home EV chargers in the UK are the Ohme Home Pro, Myenergi Zappi, Wallbox Pulsar Max, Hypervolt Home 3, and Pod Point Solo 3S. The best choice depends on whether you want smart tariff integration, solar compatibility, or the lowest upfront price."
        }
      },
      {
        "@type": "Question",
        "name": "How does the Zappi compare to the Hypervolt?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Zappi is best for homes with solar panels because it can divert excess solar energy to your car. The Hypervolt Home 3 is cheaper, offers strong smart tariff support, and has a sleek design. Both charge at up to 7.4 kW on a single-phase supply."
        }
      },
      {
        "@type": "Question",
        "name": "Which is better, Zappi or Ohme?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Ohme Home Pro has the best smart tariff integration, automatically charging at the cheapest rates on Octopus, OVO, and other time-of-use tariffs. The Zappi is the better choice if you have solar panels and want to maximise self-consumption. Both are reliable choices for UK homes."
        }
      },
      {
        "@type": "Question",
        "name": "How much does a home EV charger cost in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A home EV charger typically costs between £500 and £1,000 for the unit, plus £300 to £500 for standard installation. The OZEV grant covers up to £350 towards installation costs for eligible homeowners and renters. Total fitted cost is usually £800 to £1,200."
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

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M11 2L3 12h7l-1 6 8-10h-7l1-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Charging
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Best home EV chargers UK 2026: honest comparison
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Every 7 kW home charger charges at the same speed. The real difference is
            software: can it automatically shift your charging to the cheapest hours?
            Here&apos;s what each unit actually does, what it costs, and which one we&apos;d pick.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>What actually matters when choosing</h2>
            <p>
              All five chargers on this page are 7.4 kW single-phase units. On a
              standard UK home supply, that&apos;s the maximum you can get. So charging
              speed is identical across the board. A 60 kWh battery goes from 20% to
              80% in roughly 5 hours on any of them.
            </p>
            <p>
              What differs is the software. Specifically: can the charger talk to your
              energy tariff and automatically shift charging to the cheapest half-hours?
              This is called smart tariff integration, and it is by far the most
              valuable feature a home charger can have.
            </p>
            <p>
              Solar diversion, the ability to use excess solar generation to charge
              your car, only matters if you have solar panels. If you do, it&apos;s
              genuinely useful. If you don&apos;t, ignore it entirely.
            </p>

            <h2>The honest maths</h2>
            <p>
              Your charger doesn&apos;t affect how much electricity you use. It only
              affects <em>when</em> you use it. A car that needs 2,300 kWh per year
              (roughly 8,000 miles at 3.5 mi/kWh) needs that energy regardless of
              which box is on your wall.
            </p>
            <p>
              But timing matters enormously. On a smart off-peak rate of around
              7.5p/kWh, that 2,300 kWh costs about £170. On the standard price cap
              rate of around 24p/kWh, the same energy costs about £550. That&apos;s a
              saving of roughly £380 per year, and for higher-mileage drivers the
              gap is £500 to £700.
            </p>
            <p>
              This makes tariff integration the single most important feature. A
              charger that automatically schedules around Octopus Intelligent Go or
              a similar smart tariff pays for itself within 12 to 18 months compared
              to charging on the flat rate. For a deeper look at tariff options, see
              our{" "}
              <Link href="/guides/ev-tariffs-compared" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV tariffs compared
              </Link>{" "}
              guide.
            </p>

            <h2>Ohme Home Pro</h2>
            <p>
              <strong>Price:</strong> £850 to £1,050 installed.{" "}
              <strong>Power:</strong> 7.4 kW.
            </p>
            <p>
              The Ohme is the standout for smart tariff integration. It connects
              directly to Octopus Energy (including Intelligent Go), and
              automatically shifts charging to the cheapest half-hour slots each
              night. You plug in, walk away, and it handles the rest. No timer
              setting, no guessing.
            </p>
            <p>
              The hardware is straightforward. The app can be buggy, particularly
              after firmware updates, and Ohme&apos;s support has had mixed reviews.
              But when it works, which is most of the time, nothing else matches it
              for hands-off cheap charging.
            </p>
            <p>
              <strong>Best for:</strong> anyone on an off-peak or smart tariff. If
              you&apos;re on Octopus Intelligent Go or planning to switch to it, this
              is the obvious choice.
            </p>

            <h2>Myenergi Zappi</h2>
            <p>
              <strong>Price:</strong> £950 to £1,200 installed.{" "}
              <strong>Power:</strong> 7.4 kW.
            </p>
            <p>
              The Zappi is designed around solar. It has three modes: Fast (full
              power from the grid), Eco (blends solar and grid to maintain a
              minimum charge rate), and Eco+ (solar only, so it stops when the sun
              goes in). If you have solar panels, Eco+ mode can charge your car
              almost for free on a sunny day.
            </p>
            <p>
              It&apos;s British designed, built by Myenergi in Lincolnshire, and
              requires no subscription. The hardware is solid and well-regarded by
              installers. The app, however, looks dated and the user experience is
              not as polished as competitors. It also lacks the deep smart tariff
              integration that Ohme offers.
            </p>
            <p>
              <strong>Best for:</strong> solar panel owners. If you have panels and
              want to maximise self-consumption, the Zappi is the clear winner.
            </p>

            <h2>Wallbox Pulsar Max</h2>
            <p>
              <strong>Price:</strong> £800 to £1,050 installed.{" "}
              <strong>Power:</strong> 7.4 kW.
            </p>
            <p>
              The Pulsar Max is the smallest charger on this list, roughly the size
              of a large book. It looks clean on a wall and the build quality is
              good. The app is well designed with detailed energy stats and
              scheduling.
            </p>
            <p>
              It supports OCPP (Open Charge Point Protocol), which means it can
              work with third-party energy management systems. It does not have
              native solar diversion, so if that&apos;s important you&apos;ll need
              an external controller or a different charger. Smart tariff support
              exists but isn&apos;t as seamless as the Ohme&apos;s direct Octopus
              link.
            </p>
            <p>
              <strong>Best for:</strong> people who want a compact, reliable unit
              with a decent app and aren&apos;t fussed about solar diversion.
            </p>

            <h2>Hypervolt Home 3</h2>
            <p>
              <strong>Price:</strong> £900 to £1,100 installed.{" "}
              <strong>Power:</strong> 7.4 kW.
            </p>
            <p>
              The Hypervolt looks premium. More importantly, it supports OCPP 2.0
              and is described as V2G (vehicle-to-grid) and bidirectional-ready,
              meaning it&apos;s built to support future functionality where your car
              feeds energy back to the grid or your home. Whether that materialises
              in the near term depends on car manufacturers and grid regulation, but
              the hardware won&apos;t be the bottleneck.
            </p>
            <p>
              It has built-in energy monitoring, so you can see exactly what
              you&apos;re using without a separate CT clamp or meter. The app is
              clean and well maintained.
            </p>
            <p>
              <strong>Best for:</strong> future-proofing. If you want the charger
              that&apos;s most likely to support bidirectional charging when it
              arrives, this is the one.
            </p>

            <h2>Pod Point Solo 3S</h2>
            <p>
              <strong>Price:</strong> £800 to £950 installed.{" "}
              <strong>Power:</strong> 7.4 kW.
            </p>
            <p>
              Pod Point has been making chargers since 2009. The Solo 3S is
              available in both tethered (cable attached) and untethered (socket
              only) versions. If you have two EVs with different connectors, or
              simply prefer a tidier wall mount, the socket option is useful.
            </p>
            <p>
              The app is basic but functional. It handles scheduling and energy
              tracking without unnecessary complexity. Smart tariff integration is
              limited compared to the Ohme. Pod Point&apos;s strength is
              straightforward reliability and an established service network.
            </p>
            <p>
              <strong>Best for:</strong> people who want simplicity. Plug in, set
              a timer, done. No frills, no subscriptions, no learning curve.
            </p>

            <h2>Installation costs and the OZEV grant</h2>
            <p>
              The OZEV (Office for Zero Emission Vehicles) grant covers up to £350
              off a home charger installation. Check eligibility on the government
              website: you&apos;ll generally need to own or lease an eligible EV
              and have off-street parking. Renters and flat owners may qualify under
              separate schemes.
            </p>
            <p>
              After the grant, a typical total installed cost is £500 to £850
              depending on the charger and the complexity of the cable run. Get at
              least two quotes. The installation price varies more than the hardware
              price.
            </p>
            <p>
              For a full breakdown of what installation involves, see our{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home EV charging guide
              </Link>.
            </p>

            <h2>What we&apos;d pick</h2>
            <p>
              <strong>On a smart tariff (or planning to switch to one):</strong> Ohme
              Home Pro. The automatic scheduling against Octopus Intelligent Go is
              the single most money-saving feature any charger offers. Yes, the app
              has rough edges. The savings more than compensate.
            </p>
            <p>
              <strong>With solar panels:</strong> Myenergi Zappi. Nothing else
              matches its solar diversion modes. Pair it with a cheap overnight
              tariff for winter and you&apos;re covered year-round.
            </p>
            <p>
              <strong>Just want something reliable and simple:</strong> Wallbox
              Pulsar Max or Pod Point Solo 3S. Both are well-established, competitively
              priced, and do the job without complexity. The Wallbox has the better
              app; Pod Point has the longer track record.
            </p>
            <p>
              <strong>Thinking long-term about V2G:</strong> Hypervolt Home 3. It
              costs a bit more, but if bidirectional charging becomes a reality in
              the next few years, you won&apos;t need to replace your charger.
            </p>
            <p>
              Whichever you choose, the charger itself is not where the savings come
              from. The tariff is. Get on a cheap off-peak rate, set your charger to
              use it, and the specific hardware matters far less than you&apos;d
              think. See our{" "}
              <Link href="/guides/ev-tariffs-compared" className="text-emerald-600 hover:text-emerald-700 font-medium">
                tariff comparison
              </Link>{" "}
              to find the best rate for your situation.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <Link href="/guides/home-ev-charging-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Home EV charging guide
            </Link>
            <Link href="/guides/ev-tariffs-compared" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best EV tariffs UK
            </Link>
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See how your charger and tariff affect monthly cost
          </h2>
          <p className="mt-2 text-emerald-100">
            Switch between driveway, on-street and no home charging on any car page to see the real monthly difference.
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
