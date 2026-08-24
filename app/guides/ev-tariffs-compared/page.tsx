import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Charging/Tariff cluster.
// Targets: "best EV tariff UK 2026", "cheapest EV charging tariff",
// "compare EV tariffs UK", "off-peak EV charging rates", "EDF GoElectric vs Octopus Go"

export const metadata: Metadata = {
  title: "Best EV Tariffs UK 2026: Compare Off-Peak Charging Rates",
  description:
    "Compare the cheapest UK EV charging tariffs side by side. Off-peak rates from 6.99p/kWh. Find the right tariff for your electric car.",
};

export default function EvTariffsCompared() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the best EV tariffs in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The best UK EV tariffs offer cheap off-peak charging rates from major suppliers including Octopus, EDF, E.ON, OVO, and British Gas. The cheapest rates start from around 7p/kWh off-peak, with EDF GoElectric and Intelligent Octopus Go among the most popular options."
        }
      },
      {
        "@type": "Question",
        "name": "How does British Gas's EV tariff compare to other providers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "British Gas offers its EV Power tariff at around 9p/kWh off-peak from midnight to 5am, but rates vary and may change. This page compares all major UK EV tariffs side by side with real off-peak and peak rates so you can see how British Gas stacks up against Octopus, EDF, E.ON, and OVO."
        }
      },
      {
        "@type": "Question",
        "name": "What is the cheapest EV electricity tariff in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The cheapest off-peak EV tariffs in 2026 start from around 7p/kWh, with EDF GoElectric offering one of the lowest headline rates. The best tariff for you depends on your usage patterns, daytime electricity consumption, and whether you have a smart charger compatible with smart scheduling tariffs."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need a smart charger to get an EV tariff?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most dedicated EV tariffs require at least a smart meter, and simple tariffs work with any home charger. However, smart tariffs like Intelligent Octopus Go and E.ON Next Drive Smart require a compatible smart charger or car that can communicate with the supplier's system to unlock additional cheap charging slots."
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
            Best EV charging tariffs UK: compare off-peak rates
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            The tariff you charge on matters more than the car you drive. Here&apos;s every
            major UK EV tariff compared honestly: rates, hours, restrictions and what you
            actually need to sign up.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Why your tariff matters more than your car</h2>
            <p>
              The single biggest lever on EV running cost isn&apos;t the size of the battery,
              the efficiency of the motor, or even how many miles you drive. It&apos;s the
              price you pay per kilowatt-hour of electricity. A cheap off-peak tariff at
              7p/kWh makes a 60 kWh car cost a few pounds to charge from empty. The same car
              on the standard price cap costs several times more. And on a public rapid
              charger, it costs more again.
            </p>
            <p>
              Two identical cars driven the same distance can have wildly different monthly
              costs purely because of the tariff. That&apos;s why we built tariff comparison
              into every{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>{" "}
              on HonestRange, and it&apos;s why this guide exists.
            </p>

            <h2>The tariffs compared</h2>
            <p>
              These are the main UK EV-specific tariffs available as of mid-2026. All
              rates are approximate and subject to change. Check the supplier&apos;s
              current pricing before committing.
            </p>
            <p>
              <strong>EDF GoElectric</strong> offers the headline-grabbing rate: 6.99p/kWh
              between 11 pm and 6 am, giving you a generous seven-hour off-peak window.
              You need a smart meter. There&apos;s no requirement for a specific car or
              charger brand, which makes it one of the most accessible tariffs on the list.
              The trade-off is that daytime rates are typically higher than the standard
              cap to compensate.
            </p>
            <p>
              <strong>Intelligent Octopus Go</strong> charges at around 8p/kWh with a core
              off-peak window from 11:30 pm to 5:30 am. The &ldquo;intelligent&rdquo; part
              means it also schedules additional smart charging slots outside that window
              when grid demand is low, potentially giving you even more cheap hours. The
              catch: you need a compatible car or charger that can talk to Octopus&apos;s
              system. Not every EV qualifies.
            </p>
            <p>
              <strong>E.ON Next Drive Smart</strong> is similar in concept: around 8p/kWh
              with a core window from midnight to 6 am, plus smart slots scheduled around
              grid demand. Like Octopus, it requires a compatible car and charger to unlock
              the smart scheduling. Without a compatible setup, you won&apos;t get the
              additional slots.
            </p>
            <p>
              <strong>Good Energy EV Charge</strong> comes in at around 8p/kWh with a
              five-hour window from midnight to 5 am. You need a smart meter. It&apos;s a
              shorter window than some competitors, so if you have a large battery and low
              home charging speed, check the maths on whether five hours is enough to
              complete a typical top-up.
            </p>
            <p>
              <strong>E.ON Next Drive</strong> (the non-smart version) offers around
              9p/kWh from midnight to 6 am: six hours, no compatibility requirements
              beyond having an EV and any home charger. This is a solid choice if your car
              or charger isn&apos;t on the &ldquo;smart&rdquo; compatibility list.
            </p>
            <p>
              <strong>British Gas EV Power</strong> sits at around 9p/kWh from midnight to
              5 am: five hours, open to any EV and any charger. Like E.ON Next Drive,
              it&apos;s a straightforward tariff with no smart-scheduling requirements.
            </p>
            <p>
              <strong>OVO Charge Anytime</strong> takes a different approach entirely.
              Instead of a per-kWh off-peak rate, you pay a flat monthly fee, currently
              between £27.50 and £37.50 depending on your vehicle, and OVO schedules your
              charging intelligently. You need a compatible car and charger. Whether this
              saves you money depends on how many miles you drive; high-mileage drivers tend
              to benefit most.
            </p>

            <h2>Simple vs smart tariffs</h2>
            <p>
              There are two fundamentally different types of EV tariff, and it&apos;s worth
              understanding which you&apos;re signing up for.
            </p>
            <p>
              <strong>Simple tariffs</strong> (like EDF GoElectric, E.ON Next Drive, British
              Gas EV Power) give you a fixed off-peak window. You set your car or charger to
              start at the right time and it charges at the cheap rate. No special equipment
              needed beyond a smart meter. You control the schedule.
            </p>
            <p>
              <strong>Smart tariffs</strong> (like Intelligent Octopus Go, E.ON Next Drive
              Smart, OVO Charge Anytime) go further. They communicate with your car or
              charger to schedule charging automatically, often grabbing extra cheap slots
              outside the main off-peak window. The downside: you need specific compatible
              hardware, and you give up some control over exactly when your car charges.
              You set a &ldquo;ready by&rdquo; time and the system handles the rest.
            </p>
            <p>
              Neither type is universally better. Simple tariffs work with any setup and give
              you full control. Smart tariffs can be slightly cheaper overall but lock you
              into a compatibility list.
            </p>

            <h2>What you need</h2>
            <p>
              Every EV tariff on this list requires a <strong>smart meter</strong>, either
              SMETS2 or a SMETS1 that&apos;s been enrolled onto the national network. If you
              don&apos;t have one, your supplier will install one for free, but it can take a
              few weeks to arrange.
            </p>
            <p>
              You also need a <strong>home charger</strong>: a dedicated 7 kW wallbox,
              not a three-pin plug. Some tariffs technically work with a granny cable, but
              the charging speed is so slow you may not fill the battery within the off-peak
              window. A proper home charger costs £800–£1,200 installed; see our{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                home charging guide
              </Link>{" "}
              for the full breakdown.
            </p>
            <p>
              And, obviously, you need <strong>off-street parking</strong>. A driveway,
              garage, or allocated bay where you can install a charger. If you can&apos;t
              charge at home, EV tariffs don&apos;t apply to you.
            </p>

            <h2>Can you get an EV tariff without a smart meter?</h2>
            <p>
              Not really. Every dedicated EV tariff on this list requires a smart meter
              to split your usage between off-peak and peak hours. Without one, the
              supplier has no way of knowing when you charged. The good news is that smart
              meter installation is free and most suppliers can fit one within a few weeks.
              If you&apos;re on Economy 7 or Economy 10 without a smart meter, you do get
              cheap overnight electricity, but the off-peak rates are typically higher
              than dedicated EV tariffs and the windows are less flexible.
            </p>

            <h2>How much you&apos;ll actually save</h2>
            <p>
              The difference between charging scenarios is stark. On a cheap off-peak EV
              tariff at around 7–9p/kWh, a typical 60 kWh car costs roughly £4–£5.50 to
              charge from empty. That translates to about 2–3p per mile.
            </p>
            <p>
              On the standard price cap rate of 24.50p/kWh, the same charge costs around
              £14.70, roughly three to four times more. You&apos;re paying 7–8p per mile.
            </p>
            <p>
              On a public rapid charger at the current average of around 79p/kWh, that same
              60 kWh fill costs over £47. Per mile, you&apos;re into the 20p+ range, not
              far from petrol. This is why we are so insistent about tariffs: the gap between
              the best and worst case is enormous.
            </p>
            <p>
              For a driver doing 10,000 miles a year in a car averaging 3.5 miles per kWh,
              the annual electricity cost ranges from roughly £200 on a cheap tariff to £700
              on standard rate to over £2,250 on public rapids alone. The tariff is the
              variable that matters.
            </p>

            <h2>Cheapest EV tariff UK: the rates ranked</h2>
            <p>
              Purely on off-peak price per kWh, the cheapest EV tariffs in the UK right
              now rank like this: EDF GoElectric leads at 6.99p/kWh, followed by
              Intelligent Octopus Go and E.ON Next Drive Smart at around 8p/kWh, then
              Good Energy EV Charge also at around 8p/kWh, with E.ON Next Drive and
              British Gas EV Power at around 9p/kWh. OVO Charge Anytime sits outside this
              ranking because it uses a flat monthly fee instead of a per-kWh rate.
            </p>
            <p>
              But the cheapest off-peak rate isn&apos;t always the cheapest overall. Your
              daytime electricity rate matters too: EDF&apos;s rock-bottom night rate comes
              with a higher-than-average day rate. If you work from home or use a lot of
              electricity during the day, a tariff with a slightly higher off-peak rate
              but lower daytime rate could save you more on the total bill. Always compare
              the whole tariff, not just the EV rate.
            </p>

            <h2>Which tariff suits you</h2>
            <p>
              If your car and charger are on the Octopus or E.ON compatibility list,
              a <strong>smart tariff</strong> is likely the best value: you get the core
              off-peak window plus extra cheap slots, and the scheduling is automatic.
            </p>
            <p>
              If your car isn&apos;t compatible (common with older used EVs), go for the
              cheapest <strong>simple tariff</strong> you can find. EDF GoElectric&apos;s
              6.99p/kWh rate with no car restrictions is hard to beat on pure price, though
              check the daytime rate too. If you use a lot of electricity during the day,
              a slightly higher off-peak rate with a lower daytime rate might save you more
              overall.
            </p>
            <p>
              If you drive very high mileage and have a compatible car, <strong>OVO Charge
              Anytime&apos;s flat fee</strong> is worth running the numbers on. Above a
              certain monthly mileage the flat fee works out cheaper per kWh than any
              per-unit tariff.
            </p>
            <p>
              Whatever you choose, the key point is this: <em>any</em> dedicated EV tariff
              is dramatically cheaper than the standard rate, and incomparably cheaper than
              public rapid charging. Getting onto one, any one, is the single most
              impactful thing you can do to reduce your{" "}
              <Link href="/questions/how-much-does-it-cost-to-run-an-ev-per-month" className="text-emerald-600 hover:text-emerald-700 font-medium">EV running cost</Link>.
              Use the{" "}
              <Link href="/compare" className="text-emerald-600 hover:text-emerald-700 font-medium">TCO comparison tool</Link>{" "}
              to see how tariff choice affects the total cost of ownership.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/questions/how-much-does-it-cost-to-charge-an-electric-car-at-home" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much does it cost to charge at home?
            </Link>
            <Link href="/questions/whats-the-cheapest-way-to-charge-an-ev-overnight" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Cheapest way to charge an EV overnight
            </Link>
            <Link href="/guides/home-ev-charging-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Home EV charging guide
            </Link>
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/compare" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              TCO comparison tool
            </Link>
            <Link href="/questions/how-much-does-it-cost-to-run-an-ev-per-month" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much does it cost to run an EV per month?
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
