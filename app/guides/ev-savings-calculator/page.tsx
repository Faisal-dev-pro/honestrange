import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";
import EvSavingsCalculator from "./EvSavingsCalculator";

// Cluster support article: Cost/Savings cluster.
// Targets: "EV savings calculator UK", "electric car savings calculator",
// "how much save switching electric car", "EV vs petrol cost calculator",
// "electric car running cost calculator UK", "is an electric car cheaper to run"

export const metadata: Metadata = {
  title:
    "EV Savings Calculator UK: How Much You'd Save Switching to Electric (2026)",
  description:
    "Free calculator: enter your car, mileage and electricity tariff to see exactly how much you'd save per year switching to an electric car. Based on real UK energy prices for November 2026.",
};

export default function EvSavingsCalculatorPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does it cost to run an electric car per mile in the UK?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "On a standard electricity tariff (about 26p per kWh), a typical EV costs around 7-8p per mile. On an EV-specific tariff like Octopus Intelligent Go (about 7.5p per kWh off-peak), that drops to roughly 2-3p per mile. For comparison, a petrol car averaging 36 mpg costs about 20p per mile at current fuel prices.",
        },
      },
      {
        "@type": "Question",
        name: "How much can you save per year switching to an electric car?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A typical UK driver doing 7,400 miles a year would save roughly £700 to £1,200 per year on fuel costs alone, depending on their electricity tariff. On a cheap EV tariff like Octopus Intelligent Go, savings can reach £1,200 or more compared to a petrol car. On a standard tariff, savings are closer to £700-800.",
        },
      },
      {
        "@type": "Question",
        name: "Is it cheaper to charge an EV at home or at a public charger?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Home charging is much cheaper. On a standard tariff it costs about 26p per kWh, and on an EV tariff as low as 7.5p per kWh. Public rapid chargers average around 76p per kWh, roughly three times the home rate. If you can charge at home, you'll save hundreds of pounds a year compared to relying on public chargers.",
        },
      },
      {
        "@type": "Question",
        name: "What is the cheapest way to charge an electric car in the UK?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The cheapest way is with a dedicated EV electricity tariff and a home charger. Tariffs like Octopus Intelligent Go (about 7.5p per kWh off-peak), E.ON Next Drive (about 6.7p per kWh), and Octopus Go (8.5p per kWh) offer off-peak rates well below the standard price cap rate of 26.32p per kWh. You'll need a smart charger and most tariffs require an eligible EV.",
        },
      },
      {
        "@type": "Question",
        name: "Do electric cars save money compared to petrol in the UK?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Electricity costs roughly 2-8p per mile depending on your tariff, while petrol costs about 20p per mile for an average car. EVs also have lower maintenance costs (no oil changes, fewer brake pad replacements) and zero road tax for cars under £40,000. The main extra cost is the higher purchase price, though used EVs are now available from under £10,000.",
        },
      },
    ],
  };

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

          {/* Gradient badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-50 to-emerald-100/80 px-3.5 py-1.5 text-sm text-emerald-700">
            <svg
              className="h-4 w-4 text-emerald-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Cost savings
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            EV Savings Calculator UK: How Much You&apos;d Save Switching to Electric
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Enter your current car, annual mileage and electricity tariff. We&apos;ll
            show you exactly how much you&apos;d save on fuel each year if you
            switched to an electric car. All figures use real UK energy prices,
            updated for November 2026.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-3xl px-5 py-12">
        {/* Calculator component */}
        <EvSavingsCalculator />

        <div className="prose prose-gray max-w-none mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            How the calculator works
          </h2>

          <p className="text-gray-600 leading-relaxed mt-4">
            Most EV savings calculators use rough averages. Ours is a bit more
            honest about it. We take your actual annual mileage, your car&apos;s
            real-world fuel efficiency (not the manufacturer&apos;s claim), and the
            electricity rate you&apos;d actually pay, then calculate the difference.
          </p>

          <p className="text-gray-600 leading-relaxed">
            The petrol and diesel costs use an average of 160p per litre for
            petrol and 185p per litre for diesel, based on UK pump prices as of
            November 2026. You can adjust these if your local prices differ.
          </p>

          <p className="text-gray-600 leading-relaxed">
            For electricity, we default to the current Ofgem price cap rate of
            26.32p per kWh. But the real savings come from switching to an
            EV-specific tariff. Octopus Intelligent Go charges about 7.5p per
            kWh during off-peak hours (roughly 11:30pm to 5:30am). E.ON Next
            Drive is even lower at about 6.7p per kWh off-peak. If you can
            charge overnight at home, those rates cut your running costs
            dramatically.
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-gray-900 mt-12">
            What the numbers actually look like
          </h2>

          <p className="text-gray-600 leading-relaxed mt-4">
            Here&apos;s a worked example. Say you drive a petrol hatchback doing
            7,400 miles a year (the UK average). Your car gets about 36 mpg in
            real-world driving. At 160p per litre for petrol, you&apos;re spending
            roughly £1,500 a year on fuel.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Now switch that to a used Nissan Leaf (40 kWh model) getting about
            3.5 miles per kWh. On the standard electricity rate of 26.32p, your
            annual electricity bill for the same 7,400 miles is about £557. On
            Octopus Intelligent Go at 7.5p per kWh, it drops to about £159.
          </p>

          <p className="text-gray-600 leading-relaxed">
            That&apos;s a saving of between £940 and £1,340 per year on fuel alone.
            Over five years, you&apos;re looking at £4,700 to £6,700 in fuel savings.
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-gray-900 mt-12">
            The full picture: what else changes
          </h2>

          <p className="text-gray-600 leading-relaxed mt-4">
            Fuel is the headline saving, but there&apos;s more. EVs have fewer moving
            parts, so servicing costs less. No oil changes, no timing belts, and
            regenerative braking means brake pads last much longer. Most EV
            owners report annual servicing costs of £100 to £200, compared to
            £300 to £500 for a petrol car.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Road tax is another win. EVs registered before April 2025 pay £0
            road tax. Those registered after pay the standard rate (currently
            £190 a year), but that&apos;s still less than many petrol cars in higher
            CO2 bands.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Insurance is the one area where EVs can cost more. The average EV
            insurance premium is still higher than the petrol equivalent, though
            the gap is shrinking as more insurers enter the market. Check out our{" "}
            <Link
              href="/guides/ev-insurance-costs-uk"
              className="text-emerald-600 hover:text-emerald-700 font-medium"
            >
              EV insurance costs guide
            </Link>{" "}
            for the full breakdown.
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-gray-900 mt-12">
            Home charging vs public charging costs
          </h2>

          <p className="text-gray-600 leading-relaxed mt-4">
            Where you charge makes a huge difference to your savings. Here&apos;s how
            the three main options compare for a car doing 7,400 miles a year at
            3.5 miles per kWh:
          </p>

          <div className="overflow-x-auto my-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 pr-4 font-semibold text-gray-900">
                    Charging method
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">
                    Rate (p/kWh)
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">
                    Cost per mile
                  </th>
                  <th className="text-right py-3 pl-4 font-semibold text-gray-900">
                    Annual cost
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr className="border-b border-gray-100">
                  <td className="py-2.5 pr-4">Home (EV tariff off-peak)</td>
                  <td className="text-right py-2.5 px-4">7.5p</td>
                  <td className="text-right py-2.5 px-4">2.1p</td>
                  <td className="text-right py-2.5 pl-4 font-medium text-emerald-700">
                    £159
                  </td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2.5 pr-4">Home (standard tariff)</td>
                  <td className="text-right py-2.5 px-4">26.3p</td>
                  <td className="text-right py-2.5 px-4">7.5p</td>
                  <td className="text-right py-2.5 pl-4">£557</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2.5 pr-4">Public rapid charger</td>
                  <td className="text-right py-2.5 px-4">76p</td>
                  <td className="text-right py-2.5 px-4">21.7p</td>
                  <td className="text-right py-2.5 pl-4">£1,607</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 text-gray-400">
                    Petrol (36 mpg, for comparison)
                  </td>
                  <td className="text-right py-2.5 px-4 text-gray-400">
                    160p/L
                  </td>
                  <td className="text-right py-2.5 px-4 text-gray-400">
                    20.1p
                  </td>
                  <td className="text-right py-2.5 pl-4 text-gray-400">
                    £1,488
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-600 leading-relaxed">
            The takeaway: if you can charge at home (even on a standard tariff),
            an EV is much cheaper to run. If you rely entirely on public rapid
            chargers, the savings shrink or disappear. Most EV owners do a mix
            of both, charging at home most of the time and using public chargers
            on longer trips. Our{" "}
            <Link
              href="/guides/ev-charging-costs-uk"
              className="text-emerald-600 hover:text-emerald-700 font-medium"
            >
              EV charging costs guide
            </Link>{" "}
            covers this in more detail.
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-gray-900 mt-12">
            Best EV electricity tariffs right now
          </h2>

          <p className="text-gray-600 leading-relaxed mt-4">
            If you&apos;re switching to an EV, getting the right tariff is the single
            biggest thing you can do to cut costs. Here are the main options as
            of November 2026:
          </p>

          <div className="overflow-x-auto my-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 pr-4 font-semibold text-gray-900">
                    Tariff
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-900">
                    Off-peak rate
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">
                    Off-peak window
                  </th>
                  <th className="text-right py-3 pl-4 font-semibold text-gray-900">
                    Day rate
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                <tr className="border-b border-gray-100">
                  <td className="py-2.5 pr-4 font-medium text-gray-900">
                    E.ON Next Drive
                  </td>
                  <td className="text-right py-2.5 px-4 text-emerald-700 font-medium">
                    6.7p/kWh
                  </td>
                  <td className="py-2.5 px-4">12am to 7am</td>
                  <td className="text-right py-2.5 pl-4">~25p/kWh</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2.5 pr-4 font-medium text-gray-900">
                    Octopus Intelligent Go
                  </td>
                  <td className="text-right py-2.5 px-4 text-emerald-700 font-medium">
                    7.5p/kWh
                  </td>
                  <td className="py-2.5 px-4">11:30pm to 5:30am (smart)</td>
                  <td className="text-right py-2.5 pl-4">~30p/kWh</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2.5 pr-4 font-medium text-gray-900">
                    Octopus Go
                  </td>
                  <td className="text-right py-2.5 px-4 text-emerald-700 font-medium">
                    8.5p/kWh
                  </td>
                  <td className="py-2.5 px-4">12:30am to 5:30am</td>
                  <td className="text-right py-2.5 pl-4">~30p/kWh</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2.5 pr-4 font-medium text-gray-900">
                    British Gas EV Power
                  </td>
                  <td className="text-right py-2.5 px-4">9p/kWh</td>
                  <td className="py-2.5 px-4">12am to 5am</td>
                  <td className="text-right py-2.5 pl-4">~27p/kWh</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-gray-900">
                    EDF GoElectric
                  </td>
                  <td className="text-right py-2.5 px-4">~9p/kWh</td>
                  <td className="py-2.5 px-4">12am to 5am</td>
                  <td className="text-right py-2.5 pl-4">~33p/kWh</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-600 leading-relaxed">
            Most EV tariffs need a smart charger and a compatible EV. Octopus
            Intelligent Go is the most popular because it smart-schedules your
            charging around cheap slots, so you don&apos;t need to set timers
            yourself. For the full comparison, see our{" "}
            <Link
              href="/guides/ev-tariffs-compared"
              className="text-emerald-600 hover:text-emerald-700 font-medium"
            >
              EV tariffs compared guide
            </Link>
            .
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-gray-900 mt-12">
            What about the purchase price?
          </h2>

          <p className="text-gray-600 leading-relaxed mt-4">
            The calculator above focuses on running costs, because that&apos;s where
            EVs clearly win. But the honest picture includes the upfront price
            too. New EVs still cost more than equivalent petrol cars, though the
            gap is closing fast. The cheapest new EV in the UK (the Dacia
            Spring) is £11,990, and there are now 13 models under £25,000. See
            our{" "}
            <Link
              href="/guides/cheapest-new-evs-uk"
              className="text-emerald-600 hover:text-emerald-700 font-medium"
            >
              cheapest new EVs guide
            </Link>{" "}
            for the full list.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Used EVs are where the maths gets interesting. A 2019 Nissan Leaf 40
            kWh can be found for £12,000 to £15,000. A 2020 Hyundai Kona
            Electric for £16,000 to £19,000. At those prices, the fuel savings
            often cover the premium within 2-3 years. Our{" "}
            <Link
              href="/guides/best-used-evs-under-15k"
              className="text-emerald-600 hover:text-emerald-700 font-medium"
            >
              best used EVs under £15,000 guide
            </Link>{" "}
            ranks the options.
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-gray-900 mt-12">
            Frequently asked questions
          </h2>

          <h3 className="text-lg font-semibold text-gray-900 mt-8">
            How much does it cost to run an electric car per mile in the UK?
          </h3>
          <p className="text-gray-600 leading-relaxed mt-2">
            On a standard electricity tariff (about 26p per kWh), a typical EV
            costs around 7 to 8p per mile. On an EV tariff like Octopus
            Intelligent Go (about 7.5p per kWh off-peak), that drops to roughly
            2 to 3p per mile. For comparison, a petrol car averaging 36 mpg
            costs about 20p per mile at current fuel prices.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-8">
            How much can you save per year switching to an electric car?
          </h3>
          <p className="text-gray-600 leading-relaxed mt-2">
            A typical UK driver doing 7,400 miles a year would save roughly £700
            to £1,200 per year on fuel costs alone, depending on their
            electricity tariff. On a cheap EV tariff like Octopus Intelligent
            Go, savings can reach £1,200 or more compared to a petrol car. On a
            standard tariff, savings are closer to £700 to £800.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-8">
            Is it cheaper to charge an EV at home or at a public charger?
          </h3>
          <p className="text-gray-600 leading-relaxed mt-2">
            Home charging is much cheaper. On a standard tariff it costs about
            26p per kWh, and on an EV tariff as low as 7.5p per kWh. Public
            rapid chargers average around 76p per kWh, roughly three times the
            home rate. If you can charge at home, you&apos;ll save hundreds of pounds
            a year compared to relying on public chargers.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-8">
            What is the cheapest way to charge an electric car in the UK?
          </h3>
          <p className="text-gray-600 leading-relaxed mt-2">
            The cheapest way is with a dedicated EV electricity tariff and a
            home charger. Tariffs like Octopus Intelligent Go (about 7.5p per
            kWh off-peak), E.ON Next Drive (about 6.7p per kWh), and Octopus Go
            (8.5p per kWh) offer off-peak rates well below the standard price
            cap rate of 26.32p per kWh. You&apos;ll need a smart charger and most
            tariffs require an eligible EV.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-8">
            Do electric cars save money compared to petrol in the UK?
          </h3>
          <p className="text-gray-600 leading-relaxed mt-2">
            Yes. Electricity costs roughly 2 to 8p per mile depending on your
            tariff, while petrol costs about 20p per mile for an average car.
            EVs also have lower maintenance costs (no oil changes, fewer brake
            pad replacements) and zero road tax for cars registered before April
            2025. The main extra cost is the higher purchase price, though used
            EVs are now available from under £10,000.
          </p>
        </div>

        {/* Related reading */}
        <div className="mt-16 border-t border-gray-200 pt-10">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Related reading
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/guides/ev-vs-petrol-cost-uk"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              EV vs petrol running costs
            </Link>
            <Link
              href="/guides/ev-charging-costs-uk"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              EV charging costs UK
            </Link>
            <Link
              href="/guides/ev-tariffs-compared"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              EV tariffs compared
            </Link>
            <Link
              href="/guides/ev-insurance-costs-uk"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              EV insurance costs UK
            </Link>
            <Link
              href="/guides/cheapest-new-evs-uk"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Cheapest new EVs UK
            </Link>
            <Link
              href="/guides/best-used-evs-under-15k"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Best used EVs under £15k
            </Link>
            <Link
              href="/guides/home-ev-charging-guide"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Home EV charging guide
            </Link>
            <Link
              href="/guides/ev-salary-sacrifice-uk"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              EV salary sacrifice
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
