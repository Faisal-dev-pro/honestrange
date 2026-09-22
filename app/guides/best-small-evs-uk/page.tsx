import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

export const metadata: Metadata = {
  title: "Best Small Electric Cars UK 2026: New and Used | HonestRange",
  description:
    "The best small electric cars in the UK in 2026 with prices: from the £16,000 Leapmotor T03 to premium picks like the MINI Cooper Electric. Cheapest new and used small EVs compared.",
  keywords: ["small ev cars", "best ev cars", "best small electric cars uk"],
};

export default function BestSmallEVsUK() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the best small electric car in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The best small EV depends on whether you are buying new or used. New, the BYD Dolphin and MINI Cooper Electric offer strong real-world range for their size. Used, the Renault Zoe and BMW i3 remain popular choices under £15,000."
        }
      },
      {
        "@type": "Question",
        "name": "What are the cheapest small electric cars available in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The cheapest new small EVs start from around £16,000 for the Leapmotor T03. On the used market, early Nissan Leafs and Renault Zoes can be found from around £6,000 to £8,000."
        }
      },
      {
        "@type": "Question",
        "name": "Which compact electric cars have the best range?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Among small EVs, the BYD Dolphin and Hyundai Kona Electric offer the best real-world range for their class, typically achieving 180 to 220 miles in mild conditions. Smaller cars like the Fiat 500e and MINI Cooper Electric trade some range for urban agility."
        }
      },
      {
        "@type": "Question",
        "name": "Are small electric cars good for city driving?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Small EVs are excellent for city driving. Their compact dimensions make parking easy, and low-speed driving is where EVs are most efficient, typically achieving 4 to 5 miles per kWh. Regenerative braking also recovers more energy in stop-start traffic."
        }
      },
      {
        "@type": "Question",
        "name": "Which small electric car has the longest range?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The Renault 5 E-Tech and Skoda Epiq both offer around 250 miles of WLTP range, the highest among small electric cars in the UK. In real-world conditions at mixed speeds, expect around 180 to 200 miles. The BYD Dolphin and Hyundai Inster also offer strong real-world range for their size."
        }
      }
    ]
  };

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-3xl px-5 py-12 pt-24">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-emerald-600">Home</Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-gray-700 font-medium">Guide</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            Cost
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Best Small Electric Cars UK 2026: New and Used
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Small EVs are the sweet spot of electric motoring in the UK. They
            cost less to buy, less to run, and less to insure than their
            larger siblings. Here are the best small electric cars you can
            buy new or used in 2026.
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-5 py-10">
        <article className="prose-basic">
          {/* Section 0 - targets "small electric car" / "small electric cars" queries */}
          <h2>Small electric cars: the best options in the UK right now</h2>
          <p>
            Small electric cars have become the fastest-growing segment of the
            UK EV market. They suit the way most people actually drive: short
            commutes, school runs, supermarket trips, and the occasional longer
            journey. With prices starting from around £15,000 new and under
            £8,000 used, a small electric car is now cheaper to buy and run than
            many petrol equivalents. Below we rank every small electric car
            worth considering in 2026, with honest range figures from our
            physics model rather than optimistic WLTP claims.
          </p>

          {/* Section 1 */}
          <h2>Why small EVs make sense</h2>
          <p>
            A smaller electric car is lighter, and lighter means more
            efficient. Where a large electric SUV might manage 3 miles per
            kWh, a small EV like the Renault 5 E-Tech can deliver 4 miles
            per kWh or more. That means more range from a smaller battery,
            which in turn means a lower purchase price.
          </p>
          <p>
            Smaller batteries also charge faster on a home wallbox. A
            typical 7 kW home charger can fill a 40 kWh battery from 10%
            to 80% overnight with time to spare. You wake up with a full
            car every morning without ever visiting a public charger.
          </p>
          <p>
            Practicality matters too. Small EVs are easier to park on
            narrow UK streets, simpler to manoeuvre in multi-storey car
            parks, and light enough that they barely wear through tyres.
            Every pure electric car is exempt from the London congestion
            charge and compliant with every ULEZ zone in the country.
          </p>
          <p>
            Consider that the average UK car journey is under 30 miles.
            Even the shortest-range small EV on this list can handle that
            five times over on a single charge. For the vast majority of
            daily driving, a small EV is more car than you need.
          </p>

          {/* Section 2 */}
          <h2>Best new small EVs</h2>
          <p>
            The <strong>Leapmotor T03</strong> is the cheapest new car on
            sale in the UK, full stop. At around £16,000, it undercuts
            every rival by thousands. Its 37.3 kWh battery delivers
            roughly 165 miles of WLTP range, which is plenty for a daily
            driver. The interior is surprisingly well-equipped for the
            price, with a large touchscreen and decent build quality.
          </p>
          <p>
            The <strong>Dacia Spring</strong> is another ultra-budget
            option at around £15,000. Its 26.8 kWh battery gives
            approximately 140 miles of range, making it best suited to
            city driving and short commutes. It&apos;s basic but honest,
            and the running costs are negligible.
          </p>
          <p>
            The <strong>Citroen e-C3</strong> hits a sweet spot at around
            £22,000. Its 44 kWh battery provides roughly 199 miles of WLTP
            range, which is enough for most people&apos;s weekly driving
            without any charging stops. It&apos;s practical, spacious for
            its class, and genuinely affordable.
          </p>
          <p>
            The <strong>Fiat 500e</strong> is where style meets electric
            driving. At around £28,000 it&apos;s not cheap, but the retro
            design, compact dimensions, and 42 kWh battery delivering
            roughly 199 miles of WLTP range make it a compelling city car.
            It feels premium inside and is genuinely fun to drive around
            town.
          </p>
          <p>
            The <strong>Renault 5 E-Tech</strong> is one of the most
            exciting small EVs to arrive in years. At around £25,000, its
            52 kWh battery delivers approximately 250 miles of WLTP range,
            which is outstanding for a car this size. The retro-inspired
            design is distinctive, and the driving experience is polished.
          </p>
          <p>
            The{" "}
            <Link href="/cars/vauxhall-corsa-e-50-2020" className="text-emerald-700 underline">
              Vauxhall Corsa Electric
            </Link>{" "}
            is the safe choice. At around £28,000 with a 54 kWh battery
            and roughly 222 miles of WLTP range, it looks and drives like
            a normal Corsa. If you want an EV that doesn&apos;t feel like
            a statement, this is it. The familiar layout and practical boot
            space make the transition from petrol painless.
          </p>
          <p>
            The{" "}
            <Link href="/cars/peugeot-e208-50-2019" className="text-emerald-700 underline">
              Peugeot e-208
            </Link>{" "}
            shares its platform with the Corsa Electric but wraps it in
            sharper styling. At around £29,000 with a 54 kWh battery and
            roughly 225 miles of WLTP range, it&apos;s the pick if
            looks matter. The interior is particularly impressive with
            Peugeot&apos;s i-Cockpit layout.
          </p>
          <p>
            The <strong>MINI Cooper Electric</strong> is the driver&apos;s
            choice. At around £30,000 with a 54.2 kWh battery and roughly
            190 miles of range, it&apos;s not the most practical or the
            longest-range option. But it&apos;s the most fun to drive,
            with sharp steering, a planted chassis, and that unmistakable
            MINI character.
          </p>
          <p>
            The <strong>Hyundai Inster</strong> is a surprise package. At
            around £23,000 with a choice of 42 or 49 kWh batteries and
            roughly 200 miles of range, it&apos;s remarkably spacious for
            its compact footprint. Hyundai&apos;s reputation for
            reliability and a generous standard specification make it a
            strong contender.
          </p>
          <p>
            The <strong>Skoda Epiq</strong> is expected to arrive in
            2025/26 at around £25,000. With an estimated 55 kWh battery
            and roughly 250 miles of range, it promises Skoda&apos;s
            trademark practicality in a compact electric package. One to
            watch.
          </p>

          {/* Summary table */}
          <div className="mt-8 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-gray-600">
                  <th className="py-2 pr-4 font-semibold">Car</th>
                  <th className="py-2 pr-4 font-semibold">Price from</th>
                  <th className="py-2 pr-4 font-semibold">Battery</th>
                  <th className="py-2 pr-4 font-semibold">WLTP range</th>
                  <th className="py-2 font-semibold">Key strength</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Leapmotor T03</td>
                  <td className="py-2 pr-4">~£16,000</td>
                  <td className="py-2 pr-4">37.3 kWh</td>
                  <td className="py-2 pr-4">~165 mi</td>
                  <td className="py-2">Cheapest new car in UK</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Dacia Spring</td>
                  <td className="py-2 pr-4">~£15,000</td>
                  <td className="py-2 pr-4">26.8 kWh</td>
                  <td className="py-2 pr-4">~140 mi</td>
                  <td className="py-2">Ultra-budget, city runabout</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Citroen e-C3</td>
                  <td className="py-2 pr-4">~£22,000</td>
                  <td className="py-2 pr-4">44 kWh</td>
                  <td className="py-2 pr-4">~199 mi</td>
                  <td className="py-2">Practical, affordable</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Fiat 500e</td>
                  <td className="py-2 pr-4">~£28,000</td>
                  <td className="py-2 pr-4">42 kWh</td>
                  <td className="py-2 pr-4">~199 mi</td>
                  <td className="py-2">Style, city driving</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Renault 5 E-Tech</td>
                  <td className="py-2 pr-4">~£25,000</td>
                  <td className="py-2 pr-4">52 kWh</td>
                  <td className="py-2 pr-4">~250 mi</td>
                  <td className="py-2">Retro design, great range</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Vauxhall Corsa Electric</td>
                  <td className="py-2 pr-4">~£28,000</td>
                  <td className="py-2 pr-4">54 kWh</td>
                  <td className="py-2 pr-4">~222 mi</td>
                  <td className="py-2">Familiar, practical</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Peugeot e-208</td>
                  <td className="py-2 pr-4">~£29,000</td>
                  <td className="py-2 pr-4">54 kWh</td>
                  <td className="py-2 pr-4">~225 mi</td>
                  <td className="py-2">Sharp styling</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">MINI Cooper Electric</td>
                  <td className="py-2 pr-4">~£30,000</td>
                  <td className="py-2 pr-4">54.2 kWh</td>
                  <td className="py-2 pr-4">~190 mi</td>
                  <td className="py-2">Fun to drive</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Hyundai Inster</td>
                  <td className="py-2 pr-4">~£23,000</td>
                  <td className="py-2 pr-4">42/49 kWh</td>
                  <td className="py-2 pr-4">~200 mi</td>
                  <td className="py-2">Spacious for its size</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4">Skoda Epiq</td>
                  <td className="py-2 pr-4">~£25,000</td>
                  <td className="py-2 pr-4">~55 kWh</td>
                  <td className="py-2 pr-4">~250 mi</td>
                  <td className="py-2">Coming 2025/26</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Cheapest section - targets "cheapest small electric car" queries */}
          <h2>Cheapest small electric cars in the UK</h2>
          <p>
            If price is the deciding factor, these are the cheapest small electric cars
            you can buy new in the UK right now: the Dacia Spring from around £15,000,
            the Leapmotor T03 from around £16,000, and the Citroen e-C3 from around
            £22,000. All three cost less than most petrol superminis once you factor in
            the running cost savings over a few years. For used buyers, capable small EVs
            start from under £8,000 — see the picks below.
          </p>

          {/* Section 3 */}
          <h2>Best used small EVs under £15,000</h2>
          <p>
            You don&apos;t need to buy new to go electric. The used market
            is packed with capable small EVs that have shed most of their
            depreciation. Here are the best options under £15,000.
          </p>
          <p>
            The{" "}
            <Link href="/cars/renault-zoe-ze50-2019" className="text-emerald-700 underline">
              Renault Zoe
            </Link>{" "}
            (ZE50, 52 kWh) is arguably the best-value used EV in the UK.
            Prices range from around £8,000 to £12,000, and you get a
            genuine 245 miles of WLTP range. That&apos;s more than many
            new cars costing twice the price. It&apos;s a brilliant city
            car with enough range for occasional longer trips, and the
            running costs are minimal.
          </p>
          <p>
            The{" "}
            <Link href="/cars/nissan-leaf-40-2018" className="text-emerald-700 underline">
              Nissan Leaf
            </Link>{" "}
            (40 kWh) is the proven choice, priced between roughly £8,000
            and £13,000. Nissan sold tens of thousands of Leafs in the UK,
            which means parts are plentiful and mechanics know the car
            well. Reliability is excellent, the boot is a decent size, and
            it drives comfortably. Just check battery health before buying,
            as early models used passive cooling — read{" "}
            <Link href="/questions/is-a-used-nissan-leaf-battery-still-any-good" className="text-emerald-700 underline">
              is a used Nissan Leaf battery still any good
            </Link>{" "}
            for what to look for.
          </p>
          <p>
            The <strong>VW e-Golf</strong> offers a premium feel at used
            prices of around £10,000 to £14,000. It looks and drives like
            a regular Golf, which is exactly the point. The interior
            quality is a step above most rivals, and the driving experience
            is refined. Range is modest at around 145 miles WLTP, but
            that&apos;s plenty for daily use.
          </p>
          <p>
            The{" "}
            <Link href="/cars/bmw-i3-42-2018" className="text-emerald-700 underline">
              BMW i3
            </Link>{" "}
            (42 kWh) is the leftfield pick at around £10,000 to £15,000.
            Its carbon fibre construction makes it exceptionally light,
            which translates to sharp handling and impressive efficiency.
            The design is polarising but the driving experience is
            genuinely special. The interior uses recycled materials that
            still feel upmarket.
          </p>
          <p>
            The <strong>MINI Electric</strong> (2020 to 2022 models) is
            the fun option at around £12,000 to £15,000. It&apos;s quick,
            agile, and feels like a proper MINI to drive. The trade-off is
            range, with only about 145 miles on the WLTP cycle. If your
            daily commute is short and you have home charging, it&apos;s a
            genuinely enjoyable car.
          </p>
          <p>
            For a deeper look at the used EV market, see our guide to the{" "}
            <Link href="/guides/best-used-evs-under-15k" className="text-emerald-700 underline">
              best used EVs under £15,000
            </Link>
            .
          </p>

          {/* Section 4 */}
          <h2>Running costs</h2>
          <p>
            Small EVs are the cheapest cars to run, full stop. The
            combination of a small, efficient battery and low electricity
            costs makes them extraordinarily cheap per mile.
          </p>
          <p>
            At typical home charging rates of 7 to 8p per kWh (using an
            off-peak tariff like Octopus Go or Intelligent Octopus), a{" "}
            <Link href="/cars/vauxhall-corsa-e-50-2020" className="text-emerald-700 underline">
              Vauxhall Corsa Electric
            </Link>{" "}
            costs about 2p per mile to run. The petrol Corsa, by
            comparison, costs roughly 14p per mile. Over 10,000 miles a
            year, that&apos;s a saving of around £1,200 in fuel alone.
          </p>
          <p>
            Add in zero road tax, no congestion charge, lower servicing
            costs (no oil changes, no exhaust system, fewer brake pad
            replacements thanks to regenerative braking), and cheaper
            insurance for many models, and the total cost of ownership
            tips firmly in favour of electric. For a full breakdown, see
            our{" "}
            <Link href="/guides/ev-vs-petrol-cost-uk" className="text-emerald-700 underline">
              EV vs petrol running costs
            </Link>{" "}
            guide.
          </p>

          {/* Section 5 */}
          <h2>What to watch out for</h2>
          <p>
            A smaller battery means more frequent charging stops on long
            trips. A car with 200 miles of WLTP range will realistically
            deliver 140 to 160 miles at motorway speeds, so a 300-mile
            journey will need two stops rather than one. For most people
            this is fine, but if you regularly drive long motorway
            distances, a larger EV might suit you better.
          </p>
          <p>
            Motorway range drops more noticeably on small EVs because
            aerodynamics play a bigger role at high speed, and smaller
            cars tend to have higher drag coefficients relative to their
            frontal area. Cold weather also has a proportionally larger
            effect on a smaller battery. See the{" "}
            <Link href="/data/real-vs-wltp-range-gap" className="text-emerald-700 underline">
              real vs WLTP range gap data
            </Link>{" "}
            to see how much the difference varies by model.
          </p>
          <p>
            Before buying, check the real-world range at your typical
            driving speed on HonestRange. Our figures are based on
            physics, not manufacturer marketing, so you&apos;ll know
            exactly what to expect before you commit.
          </p>
        </article>

        {/* CTA */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Check real-world range for any EV
          </h2>
          <p className="mt-2 text-emerald-100">
            See how far these small EVs really go at the speed you drive,
            not the speed the manufacturer tested at.
          </p>
          <Link
            href="/cars"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            Browse all EVs
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Cross-links */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/guides/best-used-evs-under-15k"
            className="rounded-lg border border-gray-200 p-4 hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
          >
            <span className="text-sm font-semibold text-gray-900">
              Best used EVs under £15k
            </span>
          </Link>
          <Link
            href="/guides/ev-vs-petrol-cost-uk"
            className="rounded-lg border border-gray-200 p-4 hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
          >
            <span className="text-sm font-semibold text-gray-900">
              EV vs petrol running costs
            </span>
          </Link>
          <Link
            href="/guides/ev-insurance-costs-uk"
            className="rounded-lg border border-gray-200 p-4 hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
          >
            <span className="text-sm font-semibold text-gray-900">
              EV insurance costs
            </span>
          </Link>
          <Link
            href="/guides/ev-leasing-vs-buying-uk"
            className="rounded-lg border border-gray-200 p-4 hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
          >
            <span className="text-sm font-semibold text-gray-900">
              Leasing vs buying an EV
            </span>
          </Link>
          <Link
            href="/data/real-vs-wltp-range-gap"
            className="rounded-lg border border-gray-200 p-4 hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
          >
            <span className="text-sm font-semibold text-gray-900">
              Real vs WLTP range gap data
            </span>
          </Link>
          <Link
            href="/questions/is-a-used-nissan-leaf-battery-still-any-good"
            className="rounded-lg border border-gray-200 p-4 hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
          >
            <span className="text-sm font-semibold text-gray-900">
              Is a used Nissan Leaf battery still any good?
            </span>
          </Link>
        </div>
      </main>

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
    </>
  );
}
