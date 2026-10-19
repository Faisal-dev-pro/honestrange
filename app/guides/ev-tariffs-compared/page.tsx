import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Charging/Tariff cluster.
// Targets: "best EV tariff UK 2026", "cheapest EV charging tariff",
// "EV tariff comparison UK", "compare EV tariffs", "off-peak EV charging rates",
// "EDF GoElectric vs Octopus Go", "Intelligent Octopus Go rate",
// "best EV energy tariff", "cheapest way to charge EV at home"

export const metadata: Metadata = {
  title: "Best EV Tariffs UK 2026: Compare 10 Cheapest Charging Rates",
  description:
    "Compare every UK EV charging tariff side by side. Off-peak rates from 6.18p/kWh. Honest comparison of Octopus, EDF, E.ON, British Gas, OVO and more.",
};

export default function EvTariffsCompared() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the cheapest EV tariff in the UK in 2026?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The cheapest EV tariff in the UK is currently EDF Pod Power at around 6.18p/kWh off-peak, followed by EDF GoElectric at 6.66p/kWh. Both offer a seven-hour off-peak window from 11pm to 6am. But the cheapest off-peak rate isn't always the cheapest overall bill, as daytime rates vary between providers."
        }
      },
      {
        "@type": "Question",
        "name": "What is the best EV tariff in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The best EV tariff depends on your setup. If you have a compatible smart charger, Intelligent Octopus Go at 7.6p/kWh is hard to beat because it adds extra cheap slots beyond its core off-peak window. If you just want a simple cheap rate with no charger restrictions, EDF GoElectric at 6.66p/kWh is the strongest option."
        }
      },
      {
        "@type": "Question",
        "name": "How does Intelligent Octopus Go compare to EDF GoElectric?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "EDF GoElectric has a lower headline off-peak rate (6.66p vs 7.6p/kWh) and works with any charger. Intelligent Octopus Go requires a compatible smart charger or EV but schedules extra cheap charging slots outside the main off-peak window. If you have compatible kit, Octopus often works out cheaper overall. If not, EDF is the simpler and cheaper choice."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need a smart charger for an EV tariff?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Not always. Simple EV tariffs like EDF GoElectric, E.ON Next Drive Fixed, British Gas EV Power and ScottishPower EV Saver work with any home charger. You just set a charge timer. Smart tariffs like Intelligent Octopus Go and E.ON Next Drive Smart need a compatible charger or car to unlock extra cheap slots. All EV tariffs require a smart meter."
        }
      },
      {
        "@type": "Question",
        "name": "Is it worth switching to an EV tariff?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Almost always yes. On a cheap EV tariff at 7p/kWh, a typical EV costs about 2p per mile to run. On the standard price cap rate of about 24.5p/kWh it costs 7-8p per mile, over three times more. For a driver doing 10,000 miles a year, that's roughly a £500 annual saving just from switching tariff."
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

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M11 2L3 12h7l-1 6 8-10h-7l1-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Charging
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Best EV tariffs UK 2026: compare the cheapest charging rates
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            The tariff you charge on matters more than the car you drive. We&apos;ve
            compared every major UK EV tariff side by side: off-peak rates, hours,
            exit fees, what kit you need and what you&apos;ll actually pay.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Why your tariff matters more than your car</h2>
            <p>
              The single biggest lever on EV running costs isn&apos;t battery size,
              motor efficiency or how many miles you drive. It&apos;s the price you
              pay per kilowatt-hour. A cheap off-peak tariff at 7p/kWh means a
              60 kWh car costs about £4 to charge from empty. The same car on the
              standard price cap rate costs roughly £15. On a public rapid charger,
              it&apos;s closer to £45.
            </p>
            <p>
              Two identical cars, same mileage, wildly different monthly bills. The
              only difference is the tariff. That&apos;s why we built tariff
              comparison into every{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>{" "}
              on HonestRange.
            </p>

            <h2>Every UK EV tariff compared</h2>
            <p>
              Here&apos;s every major EV-specific tariff available in autumn 2026.
              Rates can vary by region and change with price cap updates, so always
              check the supplier&apos;s site before signing up. We&apos;ve ranked them
              by off-peak rate, cheapest first.
            </p>

            {/* Comparison table */}
            <div className="overflow-x-auto -mx-2 sm:-mx-4">
              <table className="w-full text-sm border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-gray-200 text-left text-gray-500">
                    <th className="py-3 px-2 font-semibold">Tariff</th>
                    <th className="py-3 px-2 font-semibold">Off-peak rate</th>
                    <th className="py-3 px-2 font-semibold">Off-peak hours</th>
                    <th className="py-3 px-2 font-semibold">Exit fee</th>
                    <th className="py-3 px-2 font-semibold">Type</th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">EDF Pod Power</td>
                    <td className="py-3 px-2">6.18p/kWh</td>
                    <td className="py-3 px-2">11pm-6am</td>
                    <td className="py-3 px-2">&pound;75</td>
                    <td className="py-3 px-2">Simple</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2 font-medium">EDF GoElectric</td>
                    <td className="py-3 px-2">6.66p/kWh</td>
                    <td className="py-3 px-2">11pm-6am</td>
                    <td className="py-3 px-2">&pound;75</td>
                    <td className="py-3 px-2">Simple</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">Octopus EV Saver</td>
                    <td className="py-3 px-2">6.6p/kWh</td>
                    <td className="py-3 px-2">11:30pm-5:30am</td>
                    <td className="py-3 px-2">None</td>
                    <td className="py-3 px-2">Smart</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2 font-medium">Intelligent Octopus Go</td>
                    <td className="py-3 px-2">7.6p/kWh</td>
                    <td className="py-3 px-2">11:30pm-5:30am + smart slots</td>
                    <td className="py-3 px-2">&pound;50</td>
                    <td className="py-3 px-2">Smart</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">Ecotricity EV</td>
                    <td className="py-3 px-2">7.6-8.3p/kWh</td>
                    <td className="py-3 px-2">12am-5am</td>
                    <td className="py-3 px-2">&pound;100</td>
                    <td className="py-3 px-2">Simple</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2 font-medium">Good Energy EV Charge</td>
                    <td className="py-3 px-2">8p/kWh</td>
                    <td className="py-3 px-2">12am-5am</td>
                    <td className="py-3 px-2">&pound;75</td>
                    <td className="py-3 px-2">Simple</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">E.ON Next Drive Smart</td>
                    <td className="py-3 px-2">8.1p/kWh</td>
                    <td className="py-3 px-2">12am-6am + smart slots</td>
                    <td className="py-3 px-2">None</td>
                    <td className="py-3 px-2">Smart</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2 font-medium">Octopus Go</td>
                    <td className="py-3 px-2">8.2p/kWh</td>
                    <td className="py-3 px-2">12:30am-5:30am</td>
                    <td className="py-3 px-2">None</td>
                    <td className="py-3 px-2">Simple</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">ScottishPower EV Saver</td>
                    <td className="py-3 px-2">8.5p/kWh</td>
                    <td className="py-3 px-2">12am-5am</td>
                    <td className="py-3 px-2">&pound;50</td>
                    <td className="py-3 px-2">Simple</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2 font-medium">British Gas EV Power</td>
                    <td className="py-3 px-2">9.5p/kWh</td>
                    <td className="py-3 px-2">12am-5am</td>
                    <td className="py-3 px-2">&pound;200</td>
                    <td className="py-3 px-2">Simple</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">E.ON Next Drive Fixed</td>
                    <td className="py-3 px-2">9.5p/kWh</td>
                    <td className="py-3 px-2">12am-6am</td>
                    <td className="py-3 px-2">None</td>
                    <td className="py-3 px-2">Simple</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <td className="py-3 px-2 font-medium">OVO Charge Anytime</td>
                    <td className="py-3 px-2">Flat fee</td>
                    <td className="py-3 px-2">Any time (smart scheduled)</td>
                    <td className="py-3 px-2">None</td>
                    <td className="py-3 px-2">Smart</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              Rates shown are typical for England and Wales. Scottish and regional rates may
              differ slightly. Last checked October 2026.
            </p>

            <h2>The tariffs explained</h2>

            <h3>EDF Pod Power and GoElectric</h3>
            <p>
              EDF leads on price. Pod Power is the cheapest at 6.18p/kWh, but you
              need a Pod Point charger. GoElectric is nearly as cheap at 6.66p/kWh
              and works with any charger. Both give you seven hours off-peak from
              11pm to 6am, which is the longest window of any simple tariff. You need
              a smart meter and you&apos;ll pay a £75 exit fee if you leave early.
              The trade-off is higher daytime rates, typically above the price cap.
              If you use a lot of electricity during the day, the savings from the
              cheap night rate can get eaten by the daytime premium.
            </p>

            <h3>Octopus EV Saver</h3>
            <p>
              A newer option from Octopus at 6.6p/kWh with no exit fee. You need a
              compatible EV (not just a compatible charger) and a half-hourly smart
              meter. The off-peak window runs from 11:30pm to 5:30am. It&apos;s a
              smart tariff, so Octopus controls when your car charges within that
              window. Worth checking their compatibility list before getting excited
              about the price.
            </p>

            <h3>Intelligent Octopus Go</h3>
            <p>
              The most popular EV tariff in the UK, and for good reason. The core
              off-peak rate is 7.6p/kWh from 11:30pm to 5:30am. But the real
              advantage is the smart scheduling: Octopus talks to your charger or car
              and adds extra cheap slots during the day when grid demand drops. You
              set a &quot;ready by&quot; time and it handles the rest. You need a
              compatible smart charger (Ohme, Wallbox, Hypervolt, Indra and others)
              or a compatible EV. The exit fee is £50. If your car or charger is on
              their list, this is the tariff to beat.
            </p>

            <h3>Octopus Go</h3>
            <p>
              The no-fuss Octopus option. At 8.2p/kWh with a five-hour off-peak
              window from 12:30am to 5:30am, it works with any EV and any charger.
              No exit fee, no compatibility lists. Just set your charge timer and
              go. It&apos;s not the cheapest, but the zero exit fee and zero
              restrictions make it a solid choice if you want simplicity.
            </p>

            <h3>Ecotricity EV</h3>
            <p>
              Ecotricity&apos;s EV tariff sits at about 7.6 to 8.3p/kWh depending
              on your region, with off-peak from midnight to 5am (winter) or 1am
              to 6am (summer). You&apos;ll need a smart meter, a home charger, and
              proof of EV ownership. It&apos;s 100% green electricity if that
              matters to you. The downside is a hefty £100 exit fee per fuel.
            </p>

            <h3>E.ON Next Drive Smart</h3>
            <p>
              Similar concept to Intelligent Octopus Go. The off-peak rate is
              8.1p/kWh from midnight to 6am, plus smart-scheduled extra slots. E.ON
              talks to your charger to find cheap windows outside the core hours.
              No exit fee, which is a nice advantage over Octopus. You do need a
              compatible EV and charger though, and E.ON&apos;s compatibility list
              is more limited than Octopus&apos;s.
            </p>

            <h3>E.ON Next Drive Fixed</h3>
            <p>
              The simple version of E.ON&apos;s EV tariff. A fixed 9.5p/kWh from
              midnight to 6am, six-hour window, no exit fee, works with any charger.
              If your car isn&apos;t on E.ON&apos;s smart compatibility list, this
              is your E.ON option. The rate is higher than the smart version but
              the no-exit-fee, no-restrictions setup keeps it straightforward.
            </p>

            <h3>Good Energy EV Charge</h3>
            <p>
              About 8p/kWh from midnight to 5am. Requires a smart meter and EV
              ownership (since April 2026 they actually check). The five-hour window
              is shorter than some competitors. If you have a large battery and a
              slow home charger, check whether five hours is enough for your typical
              top-up. The exit fee is £75.
            </p>

            <h3>ScottishPower EV Saver</h3>
            <p>
              At 8.5p/kWh from midnight to 5am, it&apos;s a five-hour simple
              tariff. You need a smart meter, a home charger and proof of EV
              ownership. The £50 exit fee is mid-range. You also have to be on a
              ScottishPower standard variable tariff first before switching to the
              EV add-on, which means your daytime rate is whatever ScottishPower&apos;s
              SVT is at the time.
            </p>

            <h3>British Gas EV Power</h3>
            <p>
              At 9.5p/kWh from midnight to 5am, British Gas isn&apos;t the
              cheapest. If you have a Hive Mini Pro 3 charger, the rate drops to
              about 7.1p/kWh, which makes it much more competitive. Without the
              Hive discount though, you&apos;re paying more than EDF, Octopus and
              E.ON for fewer off-peak hours. The exit fee is a steep £200 per fuel
              on the 18-month fix. We&apos;d only recommend this if you&apos;re
              already a British Gas customer with a Hive charger.
            </p>

            <h3>OVO Charge Anytime</h3>
            <p>
              OVO takes a completely different approach. Instead of a per-kWh off-peak
              rate, you pay a flat monthly fee: £27.50 for up to about 700 miles or
              £37.50 for about 1,000 miles. OVO&apos;s system schedules your charging
              throughout the day whenever electricity is cheapest. You need a
              compatible EV or charger and a half-hourly smart meter. Whether it
              saves money depends on your mileage. High-mileage drivers can come out
              ahead. Low-mileage drivers will almost certainly pay more than a
              per-kWh tariff.
            </p>

            <h2>Simple vs smart tariffs: which is right for you?</h2>
            <p>
              There are two types of EV tariff and the difference matters.
            </p>
            <p>
              <strong>Simple tariffs</strong> give you a fixed off-peak window. You
              set your car or charger timer to start at the right time, and it
              charges at the cheap rate. Any charger works. You control the schedule.
              EDF GoElectric, Octopus Go, E.ON Next Drive Fixed, British Gas EV
              Power, ScottishPower EV Saver and Ecotricity are all simple tariffs.
            </p>
            <p>
              <strong>Smart tariffs</strong> go further. Your supplier talks to your
              charger or car and schedules charging automatically, often finding extra
              cheap slots outside the main off-peak window. You set a &quot;ready
              by&quot; time and the system handles the rest. Intelligent Octopus Go,
              Octopus EV Saver, E.ON Next Drive Smart and OVO Charge Anytime are
              smart tariffs.
            </p>
            <p>
              Smart tariffs can save more overall because of the extra cheap slots,
              but they need compatible hardware. If your car or charger isn&apos;t on
              the list, a simple tariff is your only option. And that&apos;s fine.
              Even the most basic EV tariff beats the standard rate by a mile.
            </p>

            <h2>What you need to sign up</h2>
            <p>
              Every EV tariff on this list needs a <strong>smart meter</strong>.
              Either SMETS2 or a SMETS1 that&apos;s been enrolled onto the national
              network. If you don&apos;t have one, your supplier will fit one for
              free. It usually takes a few weeks.
            </p>
            <p>
              You also need a <strong>home charger</strong>. A dedicated 7 kW
              wallbox, not a three-pin plug. Some tariffs technically work with a
              granny cable, but the charging speed is so slow you won&apos;t fill
              the battery in the off-peak window. A proper home charger costs
              £800 to £1,200 installed. See our{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging guide
              </Link>{" "}
              and{" "}
              <Link href="/guides/best-ev-chargers-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                best EV chargers
              </Link>{" "}
              for the full breakdown.
            </p>
            <p>
              And you need <strong>off-street parking</strong>. A driveway, garage
              or allocated bay where you can install a charger. If you can&apos;t
              charge at home, EV tariffs don&apos;t help you. Check our guide on{" "}
              <Link href="/guides/charging-ev-without-driveway" className="text-emerald-600 hover:text-emerald-700 font-medium">
                charging without a driveway
              </Link>{" "}
              for alternatives.
            </p>

            <h2>How much you&apos;ll actually save</h2>
            <p>
              The difference between charging at home on an EV tariff and charging
              any other way is huge. Here&apos;s a typical 60 kWh car (something
              like a{" "}
              <Link href="/guides/best-family-evs-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                family EV
              </Link>
              ) charged from empty:
            </p>
            <p>
              On a cheap EV tariff at 7p/kWh: about £4.20 per full charge,
              roughly 2p per mile. On the standard price cap at about 24.5p/kWh:
              roughly £14.70, about 7p per mile. On a public rapid charger at
              79p/kWh: over £47, roughly 22p per mile. That last number is getting
              close to petrol territory.
            </p>
            <p>
              For a driver doing 10,000 miles a year in a car averaging 3.5 miles per
              kWh, here&apos;s what the annual electricity bill looks like. On a
              cheap EV tariff: about £200. On the standard rate: about £700. On
              public rapids only: over £2,250. The tariff is the variable that
              matters most. For a full picture of what it costs to run an EV, see
              our{" "}
              <Link href="/guides/ev-charging-costs-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV charging costs guide
              </Link>.
            </p>

            <h2>The cheapest off-peak rate isn&apos;t always the best deal</h2>
            <p>
              This is the bit most comparison sites skip. Your daytime electricity
              rate matters just as much as your off-peak rate, sometimes more. EDF
              GoElectric has a brilliant night rate, but the daytime rate is
              typically higher than the standard cap. If you work from home, run a
              heat pump or use a lot of electricity during the day, a tariff with a
              slightly higher off-peak rate but a lower daytime rate could save you
              more on your total bill.
            </p>
            <p>
              Always compare the <em>whole</em> tariff, not just the EV headline
              rate. Look at the daytime rate, the standing charge and the exit fee.
              If you&apos;re locked into an 18-month fix with a £200 exit fee
              (looking at you, British Gas), make sure you&apos;re happy with the
              full package before committing.
            </p>

            <h2>Which tariff should you pick?</h2>
            <p>
              If your car and charger are on the Octopus or E.ON compatibility list,
              start with <strong>Intelligent Octopus Go</strong>. The extra smart
              slots on top of the 7.6p/kWh off-peak rate usually make it the
              cheapest overall. No exit fee hassle with E.ON Next Drive Smart either,
              so that&apos;s worth a look too.
            </p>
            <p>
              If your car isn&apos;t compatible (common with older used EVs), go
              for <strong>EDF GoElectric</strong> at 6.66p/kWh. No charger
              restrictions, seven-hour window, and the lowest simple-tariff rate
              available. Just check the daytime rate works for your household.
            </p>
            <p>
              If you want <strong>zero restrictions and zero exit fees</strong>,{" "}
              <strong>Octopus Go</strong> at 8.2p/kWh is the safest bet. Slightly
              more expensive, but you can leave any time and it works with any setup.
            </p>
            <p>
              If you drive <strong>high mileage</strong> (15,000+ miles a year) and
              have compatible kit, run the numbers on <strong>OVO Charge
              Anytime</strong>. Above a certain threshold the flat fee works out
              cheaper per mile than any per-kWh tariff.
            </p>
            <p>
              Whatever you choose, here&apos;s the honest truth: <em>any</em>{" "}
              dedicated EV tariff is dramatically cheaper than the standard rate.
              Getting onto one is the single most impactful thing you can do to cut
              your{" "}
              <Link href="/guides/ev-vs-petrol-cost-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV running costs
              </Link>. Use the{" "}
              <Link href="/compare" className="text-emerald-600 hover:text-emerald-700 font-medium">
                TCO comparison tool
              </Link>{" "}
              to see exactly how tariff choice affects the total cost of ownership
              for the car you&apos;re considering.
            </p>

            <h2>How to switch EV tariff</h2>
            <p>
              Switching is straightforward. Contact the new supplier and they&apos;ll
              handle the transfer. The switch usually takes two to three weeks.
              During the switch, you stay on your existing tariff, so there&apos;s no
              gap. Just check any exit fees on your current tariff first. If you
              don&apos;t have a smart meter yet, the new supplier will arrange one as
              part of the sign-up.
            </p>
            <p>
              One thing to watch: if you&apos;re switching from a combined gas and
              electric deal, make sure you compare the full bundle, not just the
              electricity rate. Some EV tariffs only cover electricity, so you&apos;ll
              need separate gas from another supplier or a combined deal from the
              same one.
            </p>

            <h2>Can you combine an EV tariff with{" "}
              <Link href="/guides/ev-salary-sacrifice-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                salary sacrifice
              </Link>?</h2>
            <p>
              Yes. If you get an EV through salary sacrifice, you can absolutely
              switch to an EV tariff for home charging. In fact you should. The
              salary sacrifice deal covers the car. The tariff covers the fuel. The
              two together give you the cheapest possible way to run an EV in the UK
              right now.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/ev-charging-costs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much does it cost to charge an EV?
            </Link>
            <Link href="/guides/home-ev-charging-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Home EV charging guide
            </Link>
            <Link href="/guides/octopus-energy-ev-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Octopus Energy EV guide
            </Link>
            <Link href="/guides/best-ev-chargers-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best home EV chargers UK
            </Link>
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/guides/ev-salary-sacrifice-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV salary sacrifice explained
            </Link>
            <Link href="/compare" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              TCO comparison tool
            </Link>
            <Link href="/guides/charging-ev-without-driveway" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Charging without a driveway
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See how your tariff affects your monthly cost
          </h2>
          <p className="mt-2 text-emerald-100">
            Switch between off-peak, standard and rapid charging on any car page to see the real monthly difference.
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
