import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

export const metadata: Metadata = {
  title:
    "EV Charging Cables Explained: Type 2, CCS & What You Need | HonestRange",
  description:
    "Which EV charging cable do you need? Type 1 vs Type 2, tethered vs untethered, cable lengths and ratings explained for UK drivers.",
};

export default function EVChargingCablesGuide() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the different types of EV charging cables?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The main EV charging cable types in the UK are Type 1 (older Japanese cars), Type 2 (standard for all modern EVs), and CCS (Combined Charging System, used for rapid DC charging). Most UK EVs use Type 2 for home and destination charging and CCS for rapid chargers."
        }
      },
      {
        "@type": "Question",
        "name": "What is a Type 2 EV charging connector?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Type 2 is the standard EV charging connector used across Europe and the UK. It has seven pins and supports both single-phase (up to 7.4 kW) and three-phase (up to 22 kW) AC charging. Almost every EV sold in the UK since 2018 uses a Type 2 port for AC charging."
        }
      },
      {
        "@type": "Question",
        "name": "What size cable do I need for an electric car charger in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For a standard 7.4 kW home charger on a single-phase supply, you need a 6mm² or 10mm² twin-and-earth cable, depending on the cable run length. Runs over 20 metres may require 10mm² to avoid voltage drop. Your installer will calculate the correct size for your specific setup."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between tethered and untethered EV chargers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A tethered charger has the cable permanently attached, so you just grab it and plug in. An untethered charger has a socket, and you supply your own cable. Tethered is more convenient at home; untethered gives flexibility if you have multiple vehicles with different connector types."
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

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            Charging
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            EV Charging Cables Explained
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Type 2, CCS, tethered vs untethered, and everything else UK drivers
            need to know before buying an EV charging cable.
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-5 py-10">

        <article className="prose-basic">
          {/* ── Connector types ── */}
          <h2>Connector types: which plug does your EV use?</h2>
          <p>
            There are four EV charging connector types you will encounter in the
            UK, but most drivers only need to care about one of them. Type 1 is
            a five-pin connector that was common on early EVs such as the
            pre-2018 Nissan Leaf. You will rarely see it on any car sold new
            today. Type 2 is the standard connector for every modern EV sold in
            the UK and Europe. It handles AC charging at home wallboxes and
            public AC chargers, and it is the only cable most UK drivers ever
            need to buy.
          </p>
          <p>
            CCS (Combined Charging System) adds two large DC pins below a Type 2
            connector and is used for DC rapid charging at motorway services and
            public hubs. CCS cables are always tethered to the charger, so you
            never need to buy one yourself. CHAdeMO is an older DC rapid
            standard that was used by earlier Nissan and Mitsubishi models. It is
            declining rapidly and very few new cars support it.
          </p>
          <p>
            The practical takeaway is simple. If you drive a modern EV in the UK,
            you need a Type 2 cable for AC charging at home and at public
            destinations. DC rapid chargers provide their own cables, so there is
            nothing to buy for those.
          </p>

          {/* ── Tethered vs untethered ── */}
          <h2>Tethered vs untethered home chargers</h2>
          <p>
            When choosing a home wallbox, you will see two designs. A tethered
            charger has a cable permanently attached. You simply grab the plug
            and connect it to your car, which is as convenient as it gets. An
            untethered charger has a Type 2 socket instead, and you plug your own
            cable into both the charger and the car. This gives you flexibility
            because you can use the same cable at home and at public AC
            chargers.
          </p>
          <p>
            Both designs deliver identical charging speed. The choice is purely
            about convenience versus flexibility. Many drivers with tethered
            chargers assume they will never need a separate cable, but that is
            not always true. Public AC destination chargers at hotels, car parks
            and supermarkets often have untethered sockets, so carrying a
            portable Type 2 cable in the boot is still worthwhile even if your
            home charger is tethered.
          </p>

          {/* ── Cable lengths ── */}
          <h2>Cable lengths: how long do you actually need?</h2>
          <p>
            EV charging cables typically come in three lengths. A 5-metre cable
            is the shortest option and only works well if your charger is
            mounted right next to your car&apos;s charge port. This is a tight
            fit for most UK driveways and leaves no room for error if you park
            slightly differently one day.
          </p>
          <p>
            A 7 to 8 metre cable is the recommended default for most UK homes.
            It gives you enough reach to comfortably connect from a wall-mounted
            charger to either side of the car, even if the charge port is on the
            opposite flank. A 10-metre cable is worth considering if you have a
            larger driveway, park further from the house, or your car&apos;s
            charge port is on the side furthest from the charger.
          </p>
          <p>
            Longer cables do not reduce charging speed. The voltage drop over an
            extra two or three metres of properly rated cable is negligible, so
            choose the length that suits your setup without worrying about
            performance.
          </p>

          {/* ── Cable ratings ── */}
          <h2>Cable ratings: amps, phases and kilowatts</h2>
          <p>
            Most UK homes have a single-phase electricity supply, and the
            standard home charger draws 32 amps to deliver 7.4kW. This adds
            roughly 25 to 30 miles of range per hour of charging, which is more
            than enough to fully charge an average EV overnight. A cable rated at
            32A single-phase is all you need for this setup.
          </p>
          <p>
            Three-phase 22kW charging exists but is rare in UK residential
            properties. Some businesses and newer developments do have
            three-phase supplies. If you want a degree of future-proofing, you
            can buy a cable rated for 22kW three-phase use. A 22kW-rated cable
            works perfectly well on a 7.4kW single-phase charger, so there is no
            downside other than a slightly higher purchase price.
          </p>

          {/* ── What to look for ── */}
          <h2>What to look for when buying an EV cable</h2>
          <p>
            Start with certification. Look for UKCA, CE or TUV markings, which
            confirm the cable has been independently tested for electrical safety.
            The insulation material matters too. TPU (thermoplastic polyurethane)
            insulation stays flexible in cold weather, which makes a real
            difference when you are plugging in on a freezing January morning.
            PVC-insulated cables become stiff and awkward in low temperatures.
          </p>
          <p>
            Check the IP rating. IP44 or higher means the cable is protected
            against splashing water from any direction, which is essential for
            outdoor use in the UK. Budget around £90 to £130 for a decent 7.4kW
            Type 2 cable from a reputable brand. Avoid cheap unbranded cables
            selling for under £50. Charging cables carry significant current for
            hours at a time, and poor-quality connectors or insulation can
            overheat. This is not a component worth cutting corners on.
          </p>

          {/* ── Price table ── */}
          <h2>Typical EV charging cable prices</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left">
                  <th className="py-3 pr-4 font-semibold text-gray-900">
                    Cable type
                  </th>
                  <th className="py-3 pr-4 font-semibold text-gray-900">
                    Length
                  </th>
                  <th className="py-3 font-semibold text-gray-900">
                    Typical price
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-b border-gray-100">
                  <td className="py-3 pr-4">Type 2, 32A, 7.4kW</td>
                  <td className="py-3 pr-4">5m</td>
                  <td className="py-3">£90 to £110</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 pr-4">Type 2, 32A, 7.4kW</td>
                  <td className="py-3 pr-4">7.5m</td>
                  <td className="py-3">£110 to £130</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 pr-4">Type 2, 32A, 7.4kW</td>
                  <td className="py-3 pr-4">10m</td>
                  <td className="py-3">£140 to £170</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4">Type 2, 32A, 22kW</td>
                  <td className="py-3 pr-4">5 to 7m</td>
                  <td className="py-3">£100 to £130</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* ── 3-pin granny cables ── */}
          <h2>3-pin granny cables: emergency use only</h2>
          <p>
            Many EVs come with a cable that plugs into a standard 3-pin domestic
            socket. These are commonly called granny cables and they charge at
            around 2.3kW, adding roughly 8 miles of range per hour. They exist
            as a backup option, not as a daily charging solution.
          </p>
          <p>
            Standard 13A domestic sockets are not designed for sustained high
            current draw over many hours. Using one regularly for EV charging can
            cause the socket and its wiring to overheat, particularly in older
            properties. Never use an extension lead with a granny cable, as this
            adds extra connections and thinner wiring that increase the risk of
            overheating. A dedicated wallbox installed by a qualified electrician
            is strongly recommended for anyone who charges at home on a regular
            basis.
          </p>

          {/* ── Common mistakes ── */}
          <h2>Common mistakes to avoid</h2>
          <p>
            The most frequent error is buying the wrong connector type. If your
            car was made after 2018 and sold in the UK, it almost certainly uses
            Type 2. Check your owner&apos;s manual or the charge port itself
            before ordering. Another common mistake is choosing a cable that is
            too short. Measure the distance from your charger to the charge port
            on the far side of the car and add at least a metre of slack.
            Returns are awkward because cables are usually sealed in packaging
            that is difficult to reuse.
          </p>
          <p>
            Buying solely on price is tempting but risky. The cheapest cables
            often lack proper certification and use rigid insulation that
            cracks in cold weather. Finally, many drivers with tethered home
            chargers do not realise they still need a portable cable for public
            AC destination chargers. It is worth keeping one in the boot so you
            are never caught out at a hotel, shopping centre or workplace
            charger.
          </p>

          {/* ── Cross-links ── */}
          <h2>Related guides</h2>
          <div className="not-prose grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              href="/guides/best-ev-chargers-uk"
              className="block rounded-xl border border-gray-200 p-5 transition-colors hover:border-emerald-400 hover:bg-emerald-50"
            >
              <span className="font-medium text-gray-900">
                Best home EV chargers UK
              </span>
            </Link>
            <Link
              href="/guides/home-ev-charging-guide"
              className="block rounded-xl border border-gray-200 p-5 transition-colors hover:border-emerald-400 hover:bg-emerald-50"
            >
              <span className="font-medium text-gray-900">
                Complete home charging guide
              </span>
            </Link>
            <Link
              href="/guides/ev-tariffs-compared"
              className="block rounded-xl border border-gray-200 p-5 transition-colors hover:border-emerald-400 hover:bg-emerald-50"
            >
              <span className="font-medium text-gray-900">
                Best EV charging tariffs
              </span>
            </Link>
            <Link
              href="/guides/uk-charging-networks-compared"
              className="block rounded-xl border border-gray-200 p-5 transition-colors hover:border-emerald-400 hover:bg-emerald-50"
            >
              <span className="font-medium text-gray-900">
                UK charging networks compared
              </span>
            </Link>
          </div>

          {/* ── CTA ── */}
          <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">
              Find your next EV
            </h2>
            <p className="mt-2 text-emerald-100">
              Honest real-world range figures for every electric car on sale in
              the UK, based on physics rather than marketing claims.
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
        </article>
      </main>

      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="mx-auto max-w-3xl px-5 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} HonestRange. Built on physics, not
          marketing.
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs text-gray-400">
          <a
            href="mailto:contact@honestrange.co.uk"
            className="hover:text-gray-600 transition-colors"
          >
            contact@honestrange.co.uk
          </a>
          <Link
            href="/privacy"
            className="hover:text-gray-600 transition-colors"
          >
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-gray-600 transition-colors">
            Terms
          </Link>
          <Link
            href="/cookies"
            className="hover:text-gray-600 transition-colors"
          >
            Cookies
          </Link>
        </div>
      </footer>
    </>
  );
}
