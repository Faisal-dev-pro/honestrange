import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Charging cluster.
// Targets: "how to charge electric car without driveway", "ev charging no driveway",
// "charge ev without off street parking", "electric car no driveway"

export const metadata: Metadata = {
  title: "How to Charge an EV Without a Driveway UK (2026): Every Option Explained",
  description:
    "Can you charge an electric car without a driveway? Yes. Here are all the options for UK EV drivers without off-street parking: on-street chargers, workplace charging, public networks and more.",
};

export default function ChargingEvWithoutDriveway() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can you charge an electric car without a driveway?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, you can charge an EV without a driveway using on-street public chargers, workplace charging, supermarket and shopping centre destination chargers, or community charging hubs. However, you won't be able to install a home wallbox or access the cheapest overnight EV tariffs, which means your running costs will be higher than someone who charges at home."
        }
      },
      {
        "@type": "Question",
        "name": "What is the cheapest way to charge an EV without home charging?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Workplace AC charging is usually the cheapest option after home charging, especially if your employer offers it free or at cost. Supermarket and destination chargers are often free or charge around 30 to 50p per kWh. On-street lamppost chargers typically cost 35 to 55p per kWh. Public rapid chargers are the most expensive at around 70 to 80p per kWh."
        }
      },
      {
        "@type": "Question",
        "name": "Are there grants for on-street EV charging in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, the UK government offers the On-Street Residential Chargepoint Scheme (ORCS) which funds local authorities to install public chargepoints in residential streets. Many councils across the UK are rolling out lamppost chargers and charging hubs as a result. Check your local council website to see what is planned in your area."
        }
      },
      {
        "@type": "Question",
        "name": "Is it worth buying an EV if you can't charge at home?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It depends on what charging you can access regularly. If you have reliable workplace charging or live near affordable public chargers, an EV can still save money compared to petrol. But if you rely entirely on expensive rapid chargers, the financial advantage shrinks significantly and an EV may not save you much over a fuel-efficient petrol car."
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
            How to charge an EV without a driveway in the UK
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            No off-street parking doesn&apos;t mean no EV. Here&apos;s every charging
            option available to UK drivers without a driveway, what each one costs,
            and the honest truth about whether it makes financial sense.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>The honest picture</h2>
            <p>
              About a third of UK households don&apos;t have off-street parking. If that
              includes you, the single biggest advantage of EV ownership — cheap overnight
              home charging on a dedicated{" "}
              <Link href="/guides/ev-tariffs-compared" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV tariff
              </Link>{" "}
              — isn&apos;t available to you. That doesn&apos;t make an EV impossible, but it
              does change the economics. Your cost per mile will be higher, and you need a
              reliable charging routine that works for your lifestyle.
            </p>

            <h2>On-street lamppost and bollard chargers</h2>
            <p>
              Local councils across the UK are installing chargers built into existing
              lampposts or in dedicated bollards on residential streets. These charge at
              5 to 7 kW, similar to a home wallbox, and cost roughly 35 to 55p per kWh
              depending on the operator. Companies like Ubitricity, Connected Kerb, and
              char.gy run most of these networks.
            </p>
            <p>
              The advantage is convenience: you park on your street overnight and charge
              while you sleep, much like you would with a driveway. The disadvantage is
              availability — there might not be one near your house yet, and if your
              neighbour takes the spot, you&apos;re out of luck. Check your council&apos;s
              website or apps like Zap-Map to see what&apos;s installed near you.
            </p>

            <h2>Workplace charging</h2>
            <p>
              If your employer has EV chargers in the car park, this is often the best
              alternative to home charging. Many workplaces offer charging for free or at
              cost as an employee benefit, and even paid workplace charging is typically
              much cheaper than public rapid chargers. You arrive in the morning, plug in,
              and leave with a full battery.
            </p>
            <p>
              The government&apos;s Workplace Charging Scheme gives businesses a grant of
              up to £350 per socket (capped at 40 sockets) towards installation costs. If
              your employer doesn&apos;t have chargers yet, it&apos;s worth pointing them
              to this scheme.
            </p>

            <h2>Supermarket and destination chargers</h2>
            <p>
              Many UK supermarkets now offer EV charging in their car parks. Some are
              free while you shop (Tesco, Lidl, and Sainsbury&apos;s have offered free
              charging at various locations), while others charge competitive rates.
              Shopping centre, gym, and hotel chargers work similarly.
            </p>
            <p>
              These are typically 7 to 22 kW AC chargers, so you&apos;ll get a meaningful
              top-up during a weekly shop but not a full charge in 20 minutes. For drivers
              without home charging, building a weekly routine around supermarket charging
              can significantly reduce costs.
            </p>

            <h2>Community charging hubs</h2>
            <p>
              Purpose-built charging hubs with multiple rapid and fast chargers are
              appearing in towns across the UK. These offer a mix of speeds — typically
              7 kW AC, 50 kW DC, and sometimes 150 kW+ ultra-rapid — and are designed
              to serve as a local &ldquo;filling station&rdquo; equivalent for EV drivers.
              Prices vary by operator and speed, but expect 45 to 80p per kWh.
            </p>

            <h2>Public rapid chargers</h2>
            <p>
              Rapid chargers (50 kW and above) on motorways and main roads are the most
              expensive way to charge, typically 70 to 80p per kWh. At these prices, the
              cost per mile approaches petrol. They&apos;re designed for long journeys, not
              daily topping up — but some drivers without other options do rely on them
              regularly.
            </p>
            <p>
              If rapid charging is your primary option, check the rates on different
              networks carefully. Some, like Osprey and Gridserve, are cheaper than
              others. Subscription plans from networks like Tesla or Ionity can reduce
              per-kWh costs if you use them frequently. See our{" "}
              <Link href="/guides/uk-charging-networks-compared" className="text-emerald-600 hover:text-emerald-700 font-medium">
                UK charging networks compared
              </Link>{" "}
              for current rates.
            </p>

            <h2>Government grants for on-street charging</h2>
            <p>
              The UK government funds on-street residential charging through the{" "}
              <strong>On-Street Residential Chargepoint Scheme (ORCS)</strong>, which
              gives local authorities up to 60% of the cost of installing public
              chargepoints in residential areas. This is why lamppost chargers are
              spreading — your council can apply for funding to install them on your
              street.
            </p>
            <p>
              If you rent or live in a flat, the{" "}
              <strong>EV chargepoint grant for renters and flat owners</strong> covers
              up to £350 towards a charger if you have dedicated parking (even if it&apos;s
              not a traditional driveway). Check our{" "}
              <Link href="/guides/ev-grants-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV grants guide
              </Link>{" "}
              for the latest eligibility requirements.
            </p>

            <h2>What it costs compared to home charging</h2>
            <p>
              Here&apos;s the honest breakdown. For a 60 kWh car doing 10,000 miles a year
              at 3.5 miles per kWh:
            </p>
            <p>
              <strong>Home off-peak tariff</strong> (7p/kWh): roughly £200 per year.{" "}
              <strong>On-street lamppost charger</strong> (45p/kWh): roughly £1,300 per
              year. <strong>Public rapid charger</strong> (79p/kWh): roughly £2,260 per
              year. <strong>Petrol equivalent</strong> (40 mpg at 140p/litre): roughly
              £1,600 per year.
            </p>
            <p>
              Without home charging, an EV is still cheaper than petrol if you can access
              on-street or workplace chargers at reasonable rates. But if you&apos;re
              relying entirely on expensive rapids, the savings disappear. This is the
              reality we don&apos;t shy away from.
            </p>

            <h2>Is it worth buying an EV without a driveway?</h2>
            <p>
              It depends on your charging access. If you have reliable workplace charging,
              live near on-street chargers, or can build a routine around destination
              charging, an EV can still be the cheaper and better choice. If your only
              option is expensive public rapid charging, the financial case weakens
              significantly and you should run the numbers carefully before committing.
            </p>
            <p>
              Use the cost calculator on any{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>{" "}
              to compare scenarios. Select &ldquo;public rapid&rdquo; as your charging
              method and see if the monthly cost still makes sense for your situation.
              We&apos;d rather you knew the truth before buying than found out after.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/home-ev-charging-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Home EV charging guide
            </Link>
            <Link href="/guides/uk-charging-networks-compared" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              UK charging networks compared
            </Link>
            <Link href="/guides/ev-tariffs-compared" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV tariffs compared
            </Link>
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/guides/ev-grants-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV grants UK
            </Link>
            <Link href="/guides/ev-charger-installation-cost" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV charger installation cost
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15,000
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See what an EV would cost you without home charging
          </h2>
          <p className="mt-2 text-emerald-100">
            Switch between charging scenarios on any car page to see your real monthly cost.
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
