import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Charging cluster.
// Targets: "UK EV charging networks compared", "best EV charging network UK",
// "cheapest rapid charger UK", "BP Pulse vs Tesla Supercharger", "InstaVolt pricing"

export const metadata: Metadata = {
  title: "UK EV Charging Networks Compared (2026): Prices, Speed & Coverage",
  description:
    "Honest comparison of every major UK charging network: Tesla, BP Pulse, Pod Point, Ionity, Gridserve, InstaVolt and more. Real prices per kWh and what to expect.",
};

export default function UkChargingNetworksCompared() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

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
              <path d="M10 2C6.13 2 3 5.13 3 9c0 5.25 7 9 7 9s7-3.75 7-9c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Networks
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            UK EV charging networks compared: prices, speed and coverage in 2026
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Public charging costs vary enormously depending on which network you use, how fast you charge, and whether you pay a subscription.
            Here&apos;s the honest breakdown.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>The honest picture</h2>
            <p>
              There is no single &ldquo;average&rdquo; public charging price in the UK that
              tells you anything useful. A kilowatt-hour from a free Pod Point at Tesco costs
              nothing. The same kWh from a pay-as-you-go ultra-rapid on a motorway can cost
              over 90p. Between those extremes sit dozens of networks, each with different
              pricing, different speeds, different reliability records and different subscription
              models. The network you use, and how you pay, matters as much as the car you
              drive.
            </p>
            <p>
              What follows is an honest, network-by-network breakdown of what you&apos;ll
              actually pay in 2026, based on published tariffs and real-world data from Zapmap.
            </p>

            <h2>Rapid charging networks (50 kW+)</h2>

            <p>
              <strong>Tesla Supercharger</strong>: Tesla&apos;s network is now fully open to
              non-Tesla vehicles across the UK. Non-members pay around 62p/kWh, making it one
              of the cheapest rapid options available. Tesla membership brings the rate lower
              still. V3 stalls deliver up to 250 kW to compatible cars, and the network is
              growing rapidly with new sites appearing monthly. Reliability is excellent,
              consistently among the highest-rated networks on Zapmap. If your car supports
              CCS and you rapid charge regularly, Tesla Superchargers are hard to beat on
              price and experience.
            </p>

            <p>
              <strong>BP Pulse</strong>: The largest UK charging network by site count, with
              a mix of older 50 kW units and newer 150 kW+ rapid chargers. Rapid charging
              costs around 89–92p/kWh on a pay-as-you-go basis. A monthly subscription is
              available that brings the per-kWh rate down meaningfully. Reliability has been
              a sore point historically, older units were frequently out of service, but
              BP Pulse has invested heavily in upgrading the estate and scores are improving.
              The sheer number of locations makes it hard to avoid entirely.
            </p>

            <p>
              <strong>InstaVolt</strong>: A straightforward, no-nonsense network. Contactless
              payment at every unit, no app required, no subscription needed. Pricing sits
              around 89–92p/kWh. Chargers are typically 50–125 kW and appear at retail parks,
              supermarkets and service stations. Reliability is good. InstaVolt consistently
              scores well on uptime. The simplicity is the selling point: tap your card,
              charge, leave.
            </p>

            <p>
              <strong>Ionity</strong>: The ultra-rapid premium option. Ionity sites sit on
              motorway corridors and major A-roads, with chargers capable of 350 kW. Pricing
              is steep on pay-as-you-go, but the Ionity Passport subscription brings the rate
              to around 79p/kWh, still not cheap, but competitive for the speeds available.
              If you do long motorway trips regularly and your car can pull 150 kW+, Ionity
              sites are worth knowing about. For shorter local trips, the premium is hard to
              justify.
            </p>

            <p>
              <strong>Gridserve</strong>: Gridserve operates the Electric Highway (motorway
              service station chargers) and its own Electric Forecourts, purpose-built
              charging hubs with waiting lounges and retail. Pricing is competitive, sitting
              in the high-70s to low-80s pence per kWh. The Electric Forecourts are among the
              best charging experiences in the UK, with reliable high-speed units and proper
              facilities. The network is still growing but coverage on major routes is solid.
            </p>

            <p>
              <strong>Osprey</strong>: Formerly known as Engenie, Osprey operates 50–150 kW
              chargers, often at fuel forecourts and retail locations. Pricing is competitive
              and sits in the mid-range. Contactless payment is supported across the network.
              Osprey doesn&apos;t have the scale of BP Pulse or the speed of Ionity, but it
              fills gaps well and units are generally reliable.
            </p>

            <h2>Destination and slow charging</h2>
            <p>
              Not all public charging is rapid. Destination chargers, the 7–22 kW AC units
              at supermarkets, car parks, hotels and workplaces, are significantly cheaper
              and sometimes free. Pod Point offers free charging at many Tesco and Lidl
              stores, which is genuinely useful if you can plug in while you shop. According
              to Zapmap data from May 2026, the average price for slower public charging sits
              around 54p/kWh, still more expensive than home charging, but a world away from
              the 89p+ you pay at a rapid charger.
            </p>
            <p>
              Workplace charging, where your employer provides AC chargers, can be even
              cheaper or free. These slower sessions close the gap with home charging
              significantly and are the best option for drivers without a driveway who want
              to keep costs down.
            </p>

            <h2>Subscriptions: are they worth it?</h2>
            <p>
              Several networks offer monthly subscriptions that reduce the per-kWh price:
              BP Pulse has its subscription plan, Tesla offers a membership tier, and Ionity
              sells the Ionity Passport. The maths is simple: if you rapid charge more than
              two or three times a month on the same network, the subscription typically pays
              for itself. If you charge less often or spread sessions across multiple
              networks, you&apos;re better off on pay-as-you-go.
            </p>
            <p>
              The catch is lock-in. Subscribing to one network encourages you to seek out
              that network&apos;s chargers even when a closer or faster alternative exists.
              For most drivers, paying a single subscription to the network you use most
              frequently is worth it; paying for two or more rarely makes sense.
            </p>

            <h2>Why home charging still wins</h2>
            <p>
              Even the cheapest public rapid network can&apos;t compete with a home charger
              on a good tariff. Off-peak EV electricity rates in the UK sit around 7–9p/kWh
              in 2026. The cheapest public rapid, Tesla Supercharger, charges roughly
              62p/kWh. That&apos;s a seven-to-one cost difference. For a car that does
              3.5 miles per kWh, home charging costs around 2–3p per mile. Tesla
              Supercharging costs around 18p per mile. BP Pulse or InstaVolt pushes past
              25p per mile.
            </p>
            <p>
              This is why we keep saying:{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                a home charger plus a cheap tariff
              </Link>{" "}
              is the single biggest lever on EV running cost. If you have a driveway, get a
              charger installed. Everything else is secondary.
            </p>

            <h2>What this means for your monthly cost</h2>
            <p>
              Your charging network choice can swing your monthly running cost by tens of
              pounds. A driver covering 800 miles a month could pay under £20 on a home
              tariff, around £140 on Tesla Superchargers, or over £200 on pay-as-you-go
              BP Pulse rapids. The difference is real and it compounds every month.
            </p>
            <p>
              On every{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>{" "}
              on HonestRange, you can toggle between charging scenarios, home, mixed and
              public-only, to see exactly how network choice affects the monthly cost for
              the car you&apos;re considering. The numbers are specific to each model&apos;s
              real-world efficiency, not averages.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/questions/should-i-buy-an-ev-if-i-can-only-charge-in-public" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Should I buy an EV with no home charging?
            </Link>
            <Link href="/guides/home-ev-charging-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Home EV charging guide
            </Link>
            <Link href="/guides/ev-tariffs-compared" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best EV tariffs UK 2026
            </Link>
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See how network choice affects your cost
          </h2>
          <p className="mt-2 text-emerald-100">
            Toggle between charging scenarios on any car page to see the real monthly difference between home, mixed and public-only charging.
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
