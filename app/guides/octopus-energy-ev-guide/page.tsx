import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Charging/Tariff cluster.
// Targets: "octopus ev", "octopus energy ev", "octopus ev tariff",
// "octopus ev charger", "intelligent octopus go", "octopus go"

export const metadata: Metadata = {
  title:
    "Octopus Energy EV Guide 2026: Tariffs, Chargers and How to Save | HonestRange",
  description:
    "Everything Octopus Energy offers EV drivers: Intelligent Go (from 5.5p/kWh), Octopus Go, Electroverse public charging, V2G Power Pack, EV leasing and their own charger.",
};

export default function OctopusEnergyEvGuide() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the Octopus Energy EV tariff?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Octopus Energy offers two main EV tariffs: Intelligent Octopus Go, which gives you off-peak rates from around 5.5p/kWh by letting Octopus schedule your charging overnight, and standard Octopus Go, which offers a fixed cheap window (usually 23:30 to 05:30) at around 7p/kWh. Both require a smart meter."
        }
      },
      {
        "@type": "Question",
        "name": "How much does it cost to charge an EV on Octopus Go?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "On Octopus Go at around 7p/kWh off-peak, charging a typical 60 kWh EV battery from 10% to 80% costs roughly £3. On Intelligent Octopus Go at around 5.5p/kWh, the same charge costs about £2.30. This compares to around £10 on a standard domestic tariff at 24p/kWh."
        }
      },
      {
        "@type": "Question",
        "name": "What chargers work with Intelligent Octopus Go?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Intelligent Octopus Go works with a range of compatible smart chargers and vehicles. Ohme chargers have the deepest integration, allowing Octopus to schedule charging automatically. Some vehicles with built-in smart charging, such as Tesla and certain Volkswagen Group models, can also connect directly without a specific charger brand."
        }
      },
      {
        "@type": "Question",
        "name": "Is Octopus Energy good for EV drivers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Octopus Energy is widely considered the best energy supplier for EV drivers in the UK. Their off-peak EV rates are among the cheapest available, they offer the Electroverse app for public charging, and their Intelligent Go tariff can automatically schedule charging to minimise cost. They also offer EV leasing through salary sacrifice."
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
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-sm text-gray-400"
          >
            <Link
              href="/"
              className="transition-colors hover:text-emerald-600"
            >
              Home
            </Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 4L10 8L6 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-gray-700 font-medium">Guide</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4"
              aria-hidden
            >
              <path
                d="M10 2v16M14 5H8a3 3 0 000 6h4a3 3 0 010 6H5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Cost
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Octopus Energy EV guide 2026: tariffs, chargers and how to save
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Everything Octopus Energy offers EV drivers in one place: Intelligent
            Go, Octopus Go, Electroverse, compatible chargers, EV leasing, salary
            sacrifice and V2G. Here&apos;s what each product actually does and
            how much it saves.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Why Octopus dominates EV charging</h2>
            <p>
              Octopus Energy has built the most complete EV ecosystem in the UK.
              They cover home tariffs, public charging via Electroverse, EV
              leasing with salary sacrifice, their own branded charger, and even
              a vehicle-to-grid (V2G) tariff. No other UK energy supplier offers
              anything close to this range.
            </p>
            <p>
              The result is that most EV drivers in the UK end up on one of their
              tariffs. Whether that&apos;s the right call depends on your setup,
              your hardware and how much effort you want to put in. This guide
              breaks down every Octopus EV product honestly.
            </p>

            <h2>Intelligent Octopus Go</h2>
            <p>
              This is the flagship. Intelligent Octopus Go offers an off-peak
              rate of roughly 5.5 to 8p/kWh depending on your region. That rate
              was cut by around 39% in April 2026, making it one of the cheapest
              EV tariffs available anywhere in the UK.
            </p>
            <p>
              The core off-peak window runs from 23:30 to 05:30, giving you six
              hours of guaranteed cheap electricity. On top of that, the Kraken
              platform (Octopus&apos;s tech backend) schedules additional smart
              charging slots during the day when grid demand drops. You set a
              &quot;ready by&quot; time and Kraken handles the rest.
            </p>
            <p>
              To qualify, you need a smart meter and either a compatible charger
              or a compatible car. Octopus currently supports over 280 car
              models. If your car is on the list, you may not need a specific
              charger at all.
            </p>
            <p>
              One important detail: your whole house benefits from the off-peak
              rate during those hours, not just the car charger. So running the
              dishwasher or washing machine overnight saves money too.
            </p>
            <p>
              A new 6-hour daily charging cap started rolling out in May 2026.
              This limits how much of each day can be used for smart-slot
              charging. For most drivers doing typical daily mileage, this
              won&apos;t matter. But if you regularly drain a large battery from
              near-empty, it&apos;s worth checking whether the cap affects you.
            </p>
            <p>
              <strong>Savings:</strong> roughly £500 to £770 per year compared
              to the standard variable tariff. Charging costs work out at about
              1.5 to 2.3p per mile, making an EV on Intelligent Go significantly
              cheaper to run than any petrol car.
            </p>

            <h2>Octopus Go</h2>
            <p>
              Octopus Go is the simpler alternative. Instead of smart scheduling,
              you get a fixed off-peak window from 00:30 to 05:30 (five hours)
              at a rate of roughly 7 to 9.5p/kWh. No smart charger required.
              Just set a timer on your car or charger to start at 00:30 and
              you&apos;re done.
            </p>
            <p>
              This is the best option if your car or charger isn&apos;t on the
              Intelligent Go compatibility list, or if you simply prefer to
              control the schedule yourself. There&apos;s no reliance on Kraken
              to decide when your car charges.
            </p>
            <p>
              The savings are nearly as good as Intelligent Go. The annual
              difference between the two tariffs works out at only about £14 per
              year for a typical driver. That&apos;s not nothing, but it&apos;s
              not a reason to buy a new charger either.
            </p>

            {/* Comparison table */}
            <div className="overflow-x-auto my-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-left">
                    <th className="py-2 pr-4 font-semibold text-gray-700">
                      Feature
                    </th>
                    <th className="py-2 pr-4 font-semibold text-gray-700">
                      Octopus Go
                    </th>
                    <th className="py-2 font-semibold text-gray-700">
                      Intelligent Go
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4 font-medium text-gray-700">
                      Off-peak window
                    </td>
                    <td className="py-2 pr-4">00:30 to 05:30 (5 hrs)</td>
                    <td className="py-2">
                      23:30 to 05:30 (6 hrs) + smart slots
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4 font-medium text-gray-700">
                      Off-peak rate
                    </td>
                    <td className="py-2 pr-4">~7 to 9.5p/kWh</td>
                    <td className="py-2">~5.5 to 8p/kWh</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4 font-medium text-gray-700">
                      Smart charger needed
                    </td>
                    <td className="py-2 pr-4">No</td>
                    <td className="py-2">Yes</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-medium text-gray-700">
                      Best for
                    </td>
                    <td className="py-2 pr-4">Simplicity</td>
                    <td className="py-2">Maximum savings</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>What it actually costs to charge</h2>
            <p>
              Here&apos;s what you&apos;d pay annually for 10,000 miles in a
              typical EV averaging around 3.5 miles per kWh, depending on how
              and where you charge.
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-left">
                    <th className="py-2 pr-4 font-semibold text-gray-700">
                      Method
                    </th>
                    <th className="py-2 pr-4 font-semibold text-gray-700">
                      Annual cost (10,000 mi)
                    </th>
                    <th className="py-2 font-semibold text-gray-700">
                      Cost per mile
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4 font-medium text-gray-700">
                      Intelligent Go
                    </td>
                    <td className="py-2 pr-4">~£229</td>
                    <td className="py-2">~2.3p</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4 font-medium text-gray-700">
                      Octopus Go
                    </td>
                    <td className="py-2 pr-4">~£243</td>
                    <td className="py-2">~2.4p</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4 font-medium text-gray-700">
                      Standard tariff (~25p/kWh)
                    </td>
                    <td className="py-2 pr-4">~£746</td>
                    <td className="py-2">~7.5p</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 pr-4 font-medium text-gray-700">
                      Public rapid (~70p/kWh)
                    </td>
                    <td className="py-2 pr-4">~£1,100+</td>
                    <td className="py-2">~11p</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-medium text-gray-700">
                      Petrol
                    </td>
                    <td className="py-2 pr-4">~£1,400 to £1,800</td>
                    <td className="py-2">~14 to 18p</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              The gap is enormous. Switching from the standard tariff to either
              Octopus Go or Intelligent Go cuts your charging bill by roughly
              two-thirds. That&apos;s the single biggest saving most EV drivers
              can make.
            </p>

            <h2>Electroverse</h2>
            <p>
              Electroverse is Octopus&apos;s public charging roaming card and
              app. It gives you access to over 1.2 million charge points across
              the UK and Europe through a single account, removing the need to
              juggle multiple network apps and RFID cards.
            </p>
            <p>
              It&apos;s free to sign up and there&apos;s no subscription fee.
              You pay per session at whatever the host network charges, minus any
              discounts you qualify for.
            </p>
            <p>
              Those discounts are meaningful if you&apos;re already an Octopus
              customer. Octopus Go customers get 5% off all Electroverse
              sessions. Intelligent Go customers get 8% off. And Plunge Pricing
              gives 15 to 45% discounts at selected chargers when renewable
              generation is high, making midday charging on sunny, windy days
              significantly cheaper.
            </p>

            <h2>Compatible chargers</h2>
            <p>
              If you want to use Intelligent Octopus Go, you need either a
              compatible car or a compatible charger. The following chargers all
              work with the Intelligent Go smart scheduling:
            </p>
            <ul>
              <li>Ohme ePod and Home Pro</li>
              <li>
                Octopus Charge (their own branded charger, £1,029 to £1,129
                installed)
              </li>
              <li>Zappi v2</li>
              <li>Hypervolt Home 3</li>
              <li>Easee One</li>
              <li>Pod Point Solo 3</li>
              <li>Wallbox Pulsar Max</li>
              <li>Andersen A3</li>
            </ul>
            <p>
              If your car is already in the 280+ compatible vehicle list, you may
              not need a compatible charger at all. The smart scheduling can work
              directly through the car&apos;s API. Check the Octopus website for
              the latest compatibility list.
            </p>
            <p>
              For a full breakdown of each charger, see our{" "}
              <Link
                href="/guides/best-ev-chargers-uk"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                best home EV chargers guide
              </Link>
              .
            </p>

            <h2>EV leasing and salary sacrifice</h2>
            <p>
              Octopus also runs an EV leasing business. Personal lease deals
              start from around £250 per month. But the real draw is their
              salary sacrifice scheme, which can save up to 40% compared to
              buying or leasing privately.
            </p>
            <p>
              Salary sacrifice works by deducting the lease cost from your gross
              salary (before tax and National Insurance). Combined with the
              current 2% benefit-in-kind rate for electric vehicles, this makes
              it one of the cheapest ways to get into a new EV. The packages are
              all-inclusive, covering insurance, servicing, tyres and breakdown
              cover. There&apos;s also a £400 annual charging benefit included.
            </p>
            <p>
              This is worth exploring if your employer offers it. The savings
              compared to a PCP deal or outright purchase are substantial,
              particularly for higher-rate taxpayers.
            </p>

            <h2>Power Pack (V2G)</h2>
            <p>
              Power Pack is the UK&apos;s first vehicle-to-grid (V2G) tariff. The
              concept is straightforward: charge your car cheaply overnight, then
              export electricity back to the grid during peak hours when prices
              are highest.
            </p>
            <p>
              In practice, this can mean effectively free charging. Octopus
              estimates savings of around £620 per year compared to the standard
              tariff, because you earn money from the electricity your car
              exports.
            </p>
            <p>
              The catch: it&apos;s very early stage. Currently it&apos;s limited
              to the BYD Dolphin paired with a Zaptec Pro bidirectional charger.
              That&apos;s a narrow hardware requirement. But V2G is the future
              of home energy management, and Octopus is one of the first to make
              it commercially available.
            </p>

            <h2>Is it worth switching?</h2>
            <p>
              If you charge at home and you&apos;re still on a standard
              variable tariff, switching to any Octopus EV tariff (Go or
              Intelligent Go) will save you roughly £500 per year. That&apos;s
              the single most impactful change you can make to your EV running
              costs.
            </p>
            <p>
              The difference between Go and Intelligent Go is surprisingly
              small, only about £14 per year for a typical driver. If you
              already have a compatible setup, Intelligent Go is the obvious
              choice. But if you&apos;d need to buy a new charger to qualify,
              the payback period is long.
            </p>
            <p>
              The real savings come from getting off the standard tariff
              entirely. Whether you choose Octopus, EDF, E.ON or another
              supplier matters far less than the simple act of switching to a
              dedicated EV tariff. See our{" "}
              <Link
                href="/guides/ev-tariffs-compared"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                full EV tariff comparison
              </Link>{" "}
              to see how Octopus stacks up against the competition.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Related reading
          </h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link
              href="/guides/ev-tariffs-compared"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Compare all EV tariffs
            </Link>
            <Link
              href="/guides/best-ev-chargers-uk"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Best home EV chargers
            </Link>
            <Link
              href="/guides/ev-charger-installation-cost"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Charger installation costs
            </Link>
            <Link
              href="/questions/how-much-does-it-cost-to-run-an-ev-per-month"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Monthly running costs
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See how Octopus tariffs affect your monthly cost
          </h2>
          <p className="mt-2 text-emerald-100">
            Every car page on HonestRange lets you switch between tariffs to see
            the real monthly difference.
          </p>
          <Link
            href="/cars"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            Browse models
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 4L10 8L6 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* Footer */}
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
          <Link
            href="/terms"
            className="hover:text-gray-600 transition-colors"
          >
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
    </div>
  );
}
