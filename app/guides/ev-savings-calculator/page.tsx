import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Battery/Ownership cluster.
// Targets: "electric vehicle battery", "how long do EV batteries last",
// "EV battery degradation", "EV battery replacement cost UK",
// "EV battery life", "electric car battery health",
// "how to check EV battery health",
// "eric li ev battery lifespan warning"

export const metadata: Metadata = {
  title: "EV Battery Life UK: How Long They Last, Degradation and Replacement Costs (2026)",
  description:
    "How long do electric car batteries actually last? Real degradation data from 22,700 EVs, UK replacement costs by model, what the Geely chairman's battery lifespan warning means for UK buyers, and how to check battery health before buying used.",
};

export default function EvBatteryLifeUk() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How long do electric car batteries last?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Real-world data from over 22,700 EVs shows an average degradation rate of 2.3% per year. That means a typical EV battery retains about 82% capacity after 8 years and roughly 75% after 13 years. Most modern EV batteries will outlast the car itself."
        }
      },
      {
        "@type": "Question",
        "name": "How much does it cost to replace an EV battery in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "UK EV battery replacement typically costs between £5,000 and £15,000 depending on the car. A Nissan Leaf battery costs roughly £5,000 to £8,000, a Tesla Model 3 around £8,000 to £15,000, and premium EVs like the BMW iX can be £12,000 to £18,000. Costs are falling as battery technology improves."
        }
      },
      {
        "@type": "Question",
        "name": "How do I check EV battery health before buying used?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Check the dashboard for a state of health (SoH) reading or usable capacity display. Use an OBD-II dongle with an EV-specific app to read detailed battery data. Ask for a dealer battery health report. Compare the displayed range at 80-90% charge against the car's original range rating. A professional EV specialist inspection gives the most reliable result."
        }
      },
      {
        "@type": "Question",
        "name": "Does fast charging damage EV batteries?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Frequent high-power DC fast charging does increase degradation. Data shows EVs that fast charge frequently at over 100 kW degrade at about 3% per year compared to 1.5% for cars that rarely fast charge. Occasional fast charging on long trips is fine. It's habitual daily fast charging that causes the most extra wear."
        }
      },
      {
        "@type": "Question",
        "name": "What did Eric Li say about EV battery lifespan?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Geely chairman Li Shufu (Eric Li) warned in November 2026 that the mismatch between EV and battery lifespans could become a crisis as fleets age. He said full pack replacement is too expensive for most owners and endorsed battery swapping as a solution. His comments apply mainly to China's market, where early EVs are now ageing out of warranty. In the UK, the picture is better: real-world data shows 2.3% degradation per year on average, most batteries outlast the car, and manufacturer warranties cover at least 8 years."
        }
      },
      {
        "@type": "Question",
        "name": "What percentage of battery health is acceptable for a used EV?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For a used EV, 85% or above state of health is good. Between 80% and 85% is acceptable for a car with higher mileage or age. Below 75-80% suggests heavier degradation and should be reflected in the price. Most manufacturer warranties guarantee at least 70% capacity within 8 years."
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
              <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 6v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Data
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            EV battery life: how long they last, degradation and replacement costs
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Battery anxiety is the number one worry for EV buyers. Here&apos;s what the
            real data says: how fast batteries degrade, what affects their lifespan,
            what a replacement actually costs, and how to check health before buying used.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>How long do EV batteries actually last?</h2>
            <p>
              Longer than most people think. A major study by fleet analytics company
              Geotab, covering over 22,700 real-world EVs across 21 models, found an
              average battery degradation rate of <strong>2.3% per year</strong>.
              That means after 8 years, a typical EV battery still has about 82% of
              its original capacity. After 13 years, it&apos;s still got roughly 75%.
            </p>
            <p>
              To put that in real terms: an EV that started with 250 miles of range
              would still have about 205 miles after 8 years and roughly 190 miles
              after 13 years. For most daily driving, that&apos;s more than enough.
            </p>
            <p>
              Earlier Geotab studies found even lower degradation rates of about
              1.8% per year. The slightly higher 2.3% figure in the latest data is
              partly because more drivers now use DC fast charging more often. But
              the overall message is the same: modern EV batteries are built to
              outlast the car.
            </p>

            <h2>What affects battery degradation?</h2>
            <p>
              Not all batteries degrade at the same rate. The Geotab data shows
              several factors that make a real difference.
            </p>

            <h3>Fast charging habits</h3>
            <p>
              This is the biggest factor. EVs that rarely use DC fast charging
              degrade at about <strong>1.5% per year</strong>, giving a projected
              88% state of health after 8 years. EVs that frequently fast charge at
              over 100 kW degrade at about <strong>3% per year</strong>, dropping to
              roughly 76% after 8 years. That&apos;s a big gap. Occasional fast
              charging on long trips is fine. It&apos;s habitual daily fast charging
              that does the damage, because it heats the battery more.
            </p>

            <h3>Climate</h3>
            <p>
              Hot weather accelerates degradation. EVs in hot climates (where more
              than 35% of days are above 25°C) degrade about 0.4% faster per year
              than those in mild climates. In the UK, this isn&apos;t a big concern.
              Our weather is mild enough that heat-related degradation is minimal.
            </p>

            <h3>Charging habits: the 20-80% rule</h3>
            <p>
              You&apos;ve probably heard the advice to keep your battery between 20%
              and 80%. The data backs this up, but the effect is smaller than people
              think. Cars that spend most of their time charged above 80% degrade at
              about 2% per year. Cars kept in the 20-80% range degrade at about
              1.4-1.5% per year. That&apos;s a difference, but it&apos;s not dramatic.
              Don&apos;t stress about charging to 100% for a long trip occasionally.
              It&apos;s the habitual stuff that matters.
            </p>

            <h3>Battery chemistry</h3>
            <p>
              Different battery chemistries age differently. LFP (lithium iron
              phosphate) batteries, used in cars like the Tesla Model 3 Standard
              Range and BYD models, tend to handle full charges better and degrade
              more slowly over time. NMC (nickel manganese cobalt) batteries, used
              in most other EVs, offer higher energy density but are a bit more
              sensitive to high charge states. Both types are proven to last well
              beyond warranty periods.
            </p>

            <h2>Battery replacement costs in the UK</h2>
            <p>
              Let&apos;s be upfront: a full battery replacement isn&apos;t cheap.
              But it&apos;s also something most EV owners will never need. Here are
              typical UK costs by model:
            </p>

            <div className="overflow-x-auto -mx-2 sm:-mx-4">
              <table className="w-full text-sm border-collapse min-w-[500px]">
                <thead>
                  <tr className="border-b border-gray-200 text-left text-gray-500">
                    <th className="py-3 px-2 font-semibold">Model</th>
                    <th className="py-3 px-2 font-semibold">Typical replacement cost</th>
                    <th className="py-3 px-2 font-semibold">Battery size</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">Fiat 500e</td>
                    <td className="py-3 px-2">&pound;3,000-&pound;5,000</td>
                    <td className="py-3 px-2">42 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2 font-medium">MINI Electric</td>
                    <td className="py-3 px-2">&pound;3,000-&pound;5,000</td>
                    <td className="py-3 px-2">32.6 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">Renault Zoe</td>
                    <td className="py-3 px-2">&pound;4,500-&pound;9,000</td>
                    <td className="py-3 px-2">52 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2 font-medium">Nissan Leaf</td>
                    <td className="py-3 px-2">&pound;5,000-&pound;8,000</td>
                    <td className="py-3 px-2">40-62 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">VW ID.4 / ID.5</td>
                    <td className="py-3 px-2">&pound;7,000-&pound;13,000</td>
                    <td className="py-3 px-2">52-77 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2 font-medium">Tesla Model 3 / Y</td>
                    <td className="py-3 px-2">&pound;8,000-&pound;15,000</td>
                    <td className="py-3 px-2">57-75 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">Hyundai Ioniq 6</td>
                    <td className="py-3 px-2">&pound;7,000-&pound;12,000</td>
                    <td className="py-3 px-2">53-77 kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2 font-medium">BMW iX</td>
                    <td className="py-3 px-2">&pound;12,000-&pound;18,000</td>
                    <td className="py-3 px-2">71-105 kWh</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Costs are estimates for full pack replacement in the UK. Module-level repairs
              can be cheaper. Prices as of 2026.
            </p>

            <p>
              The general rule: budget about £100 per kWh of battery capacity. A
              small 40 kWh battery costs roughly £4,000-£6,000 to replace. A large
              100 kWh pack can be £10,000-£18,000. But module-level repairs, where
              only the damaged cells are swapped, are often much cheaper than a full
              pack replacement and are becoming more common.
            </p>

            <h2>Should you actually worry about replacement?</h2>
            <p>
              Probably not. Here&apos;s why.
            </p>
            <p>
              Most EV batteries come with an <strong>8-year, 100,000-mile
              warranty</strong> guaranteeing at least 70% capacity. Some
              manufacturers go further: Hyundai and Kia offer 10 years, BYD offers
              8 years or 155,000 miles. If the battery degrades below the guaranteed
              level within that period, the manufacturer replaces it for free. Check
              our{" "}
              <Link href="/guides/ev-battery-warranty-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV battery warranty comparison
              </Link>{" "}
              for the full breakdown by manufacturer.
            </p>
            <p>
              Beyond the warranty, the real-world data is reassuring. At 2.3%
              degradation per year, a battery keeps about 75% capacity after 13
              years. That&apos;s still a perfectly usable car. The number of EVs
              that have actually needed a full battery replacement outside of
              warranty is very small. Most of those are early Nissan Leafs, which
              used air-cooled batteries. Modern liquid-cooled batteries hold up
              much better.
            </p>

            <h2>What did the Geely chairman actually say about EV batteries?</h2>
            <p>
              In November 2026, Geely chairman Li Shufu (known as Eric Li)
              made headlines warning about an EV battery lifespan crisis. Speaking
              at the World Internet Conference in Wuzhen, he said the gap between
              how long an EV lasts and how long its battery lasts could become a
              serious problem. His point: cars can run for 15 years or more, but
              batteries degrade, and replacing a full pack is too expensive for
              most owners.
            </p>
            <p>
              He&apos;s not wrong about the cost. A full battery pack replacement
              in China runs about 100,000 yuan (roughly &pound;11,000). In the UK,
              as the table above shows, it&apos;s &pound;5,000 to &pound;18,000
              depending on the model. For an older EV worth &pound;8,000, a
              &pound;10,000 battery replacement doesn&apos;t make sense.
            </p>
            <p>
              But context matters. Li&apos;s comments were aimed at China&apos;s
              market, where the earliest subsidised EVs (from 2016 onwards) are now
              ageing out of their 8-year battery warranties. China launched over
              600 new EV models in 2026 alone, and the pace of development has
              raised separate questions about battery quality control. Four in
              five Chinese used-car dealers now refuse EVs older than five years,
              and a three-year-old EV in China retains only about 45% of its value.
            </p>
            <p>
              Li&apos;s proposed solution is battery swapping. Geely has taken a
              30% stake in Nio&apos;s battery swap business, backing a network of
              over 4,100 swap stations across China. The idea is that if you can
              swap a degraded pack for a fresh one cheaply, the car stays viable
              for 20 years.
            </p>

            <h3>What this means for UK buyers</h3>
            <p>
              The UK situation is different from China in several important ways.
            </p>
            <p>
              First, the data. Real-world studies of over 22,700 EVs show 2.3%
              average degradation per year. At that rate, a battery keeps about
              82% capacity at 8 years and 75% at 13 years. That&apos;s still a
              perfectly usable car. The number of UK EVs that have actually needed
              a full pack replacement outside warranty is tiny.
            </p>
            <p>
              Second, warranties. Every EV sold in the UK comes with at least
              an 8-year, 100,000-mile battery warranty guaranteeing 70% capacity.
              Some go further. Check our{" "}
              <Link href="/guides/ev-battery-warranty-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                warranty comparison
              </Link>{" "}
              for the specifics.
            </p>
            <p>
              Third, module repairs. You don&apos;t always need a full pack
              replacement. Module-level repairs, where only the faulty cells are
              swapped, cost a fraction of the price. This option is becoming more
              widely available in the UK through independent EV specialists.
            </p>
            <p>
              Li&apos;s warning is worth hearing. Battery replacement costs are
              real, and they do affect used EV values. But the headline
              &quot;battery crisis&quot; framing overstates the risk for UK
              buyers. If you check the{" "}
              <Link href="/guides/used-ev-buying-checklist" className="text-emerald-600 hover:text-emerald-700 font-medium">
                battery health before buying
              </Link>, buy a car with decent warranty left, and follow basic
              charging habits, the battery is the most reliable part of the car.
            </p>

            <h2>How to check battery health before buying used</h2>
            <p>
              If you&apos;re{" "}
              <Link href="/guides/used-ev-buying-checklist" className="text-emerald-600 hover:text-emerald-700 font-medium">
                buying a used EV
              </Link>, checking the battery health is the single most important
              thing to get right. Here&apos;s how.
            </p>

            <h3>1. Check the dashboard</h3>
            <p>
              Ask the seller to charge the car to at least 80% before you arrive.
              Check the displayed range against the car&apos;s original range
              rating. If a car with a 250-mile original range shows 210 miles at
              90% charge, that&apos;s normal. If it shows 150 miles, something is
              off. Some cars (like Teslas and newer Hyundais) show a state of health
              percentage directly in the menus.
            </p>

            <h3>2. Use an OBD-II tool</h3>
            <p>
              A Bluetooth OBD-II dongle (about £25-£50) plugged into the car&apos;s
              diagnostic port, paired with an EV-specific app, can read detailed
              battery data: pack capacity, individual cell voltages, charge cycle
              count and fast-charge history. Different apps work for different cars.
              This gives you the most detailed picture short of a professional
              inspection.
            </p>

            <h3>3. Get a professional battery health report</h3>
            <p>
              The gold standard. An EV specialist or the manufacturer&apos;s dealer
              can run a full diagnostic and give you a state of health report. Look
              for a report that&apos;s less than 3-6 months old. A dealer report
              from the car&apos;s manufacturer carries the most weight. An
              independent EV specialist is good for out-of-warranty cars. A generic
              pre-purchase inspection from a standard garage usually treats the
              battery as a black box and tells you very little.
            </p>

            <h3>What state of health is acceptable?</h3>
            <p>
              As a rough guide: <strong>85% or above</strong> is good for any age.
              Between <strong>80% and 85%</strong> is acceptable for a car with
              higher mileage or several years of age. Below <strong>75-80%</strong>{" "}
              suggests heavier-than-average degradation and should be reflected in
              a lower price. Below <strong>70%</strong> is usually a warranty claim
              if the car is still within its warranty period.
            </p>

            <h3>Red flags to watch for</h3>
            <p>
              Be cautious if the seller refuses to show a battery health report or
              won&apos;t let you charge the car before viewing. A history of
              high-voltage faults, reduced-power warnings or charging failures with
              no documented fix is a serious concern. Range that&apos;s well below
              similar-age, similar-mileage examples of the same model is a red flag.
              And any undocumented battery replacement with no paperwork should make
              you walk away.
            </p>

            <h2>Tips to keep your battery healthy</h2>
            <p>
              You don&apos;t need to obsess over this, but a few simple habits will
              help your battery last longer.
            </p>
            <p>
              <strong>Charge to 80% for daily use.</strong> Most cars let you set a
              charge limit. Keep it at 80% for day-to-day driving and only charge
              to 100% when you need the full range for a long trip. This is less
              critical for LFP batteries, which handle full charges better.
            </p>
            <p>
              <strong>Use slow charging at home most of the time.</strong> A 7 kW
              home charger is gentler on the battery than DC fast charging. Save
              the rapids for road trips. If you charge at home on a cheap{" "}
              <Link href="/guides/ev-tariffs-compared" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV tariff
              </Link>{" "}
              overnight, you&apos;re already doing this naturally.
            </p>
            <p>
              <strong>Don&apos;t leave it sitting at very low or very high
              charge.</strong> If you&apos;re leaving the car parked for weeks
              (going on holiday, for example), aim for about 50-60% charge. Sitting
              at 0% or 100% for extended periods adds stress to the cells.
            </p>
            <p>
              <strong>Precondition before fast charging in cold weather.</strong>{" "}
              Most modern EVs have a battery preconditioning feature that warms the
              pack before you arrive at a fast charger. Use it. Cold batteries
              charge slower and the extra stress of fast charging a cold battery
              isn&apos;t great for longevity. The car&apos;s sat-nav usually
              triggers this automatically if you route to a charger.
            </p>

            <h2>The honest summary</h2>
            <p>
              EV battery anxiety is understandable but mostly overblown. The
              real-world data is clear: modern batteries degrade slowly, last well
              past their warranty, and the vast majority of owners will never need
              a replacement. The main thing that shortens battery life is habitual
              high-power fast charging, and even then the degradation isn&apos;t
              catastrophic.
            </p>
            <p>
              If you&apos;re buying new, don&apos;t worry about the battery. It
              will almost certainly outlast your ownership. If you&apos;re{" "}
              <Link href="/guides/best-used-evs-under-15k" className="text-emerald-600 hover:text-emerald-700 font-medium">
                buying used
              </Link>, get a battery health check and you&apos;ll know exactly what
              you&apos;re getting. Either way, the battery is the most durable part
              of the car.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/ev-battery-warranty-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV battery warranty by manufacturer
            </Link>
            <Link href="/guides/used-ev-buying-checklist" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Used EV buying checklist
            </Link>
            <Link href="/guides/ev-depreciation-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV depreciation in the UK
            </Link>
            <Link href="/guides/ev-charging-costs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV charging costs UK
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under &pound;15k
            </Link>
            <Link href="/guides/ev-range-explained" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV range explained
            </Link>
            <Link href="/guides/chinese-evs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Chinese EVs in the UK
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Check real-world range and battery data for any EV
          </h2>
          <p className="mt-2 text-emerald-100">
            Every car page shows physics-based range estimates, battery size, warranty terms and total cost of ownership.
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
