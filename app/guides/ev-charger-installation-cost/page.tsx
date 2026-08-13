import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

export const metadata: Metadata = {
  title:
    "EV Charger Installation Cost UK 2026: What You Will Actually Pay | HonestRange",
  description:
    "How much does it cost to install a home EV charger in the UK? Typical prices from £800 to £1,500 fitted, plus grants, requirements and how to find a good installer.",
};

export default function EVChargerInstallationCostGuide() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does it cost to install an EV charger at home in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A standard home EV charger installation in the UK typically costs between £800 and £1,500 fully fitted, including the charger unit and labour. The exact price depends on the charger you choose, cable run length, and whether your consumer unit needs upgrading. The OZEV grant can reduce this by up to £350."
        }
      },
      {
        "@type": "Question",
        "name": "Is there a government grant for EV charger installation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, the OZEV (Office for Zero Emission Vehicles) grant covers up to £350 towards the cost of installing a home EV charger. To qualify, you need a dedicated off-street parking space, and the charger must be installed by an OZEV-approved installer. Renters and flat owners can also apply."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to install a home EV charger?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A standard installation typically takes 2 to 4 hours. This includes mounting the charger, running the cable from your consumer unit, and testing. More complex installations requiring longer cable runs or consumer unit upgrades may take a full day."
        }
      },
      {
        "@type": "Question",
        "name": "What does an EV charger installation include?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A standard installation includes the charger unit, wall mounting, cable run from your consumer unit (typically up to 10 metres), a dedicated circuit breaker, earthing, and commissioning. Your installer will also register the installation with your local building control authority."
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
            EV Charger Installation Cost UK 2026: What You Will Actually Pay
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            A home EV charger is one of the best investments you can make as an
            electric car owner, but the total cost depends on far more than the
            sticker price. This guide breaks down every element of EV charger
            installation cost in the UK so you know exactly what to budget.
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-5 py-10">

        <article className="prose-basic">
          {/* ---- Section 1 ---- */}
          <h2>What a standard installation costs</h2>

          <p>
            A typical home EV charger installation in the UK costs between £800
            and £1,500 fully fitted. That total splits roughly into two parts:
            the charger unit itself at £450 to £900 and the labour plus
            materials at £400 to £600. Most installations fall comfortably
            within that range, but the single biggest variable is the length of
            the cable run from your consumer unit to the charger location.
          </p>

          <p>
            A straightforward install where the charger sits on an external
            wall close to the fuseboard will be at the lower end. If the cable
            needs to travel through multiple rooms, across a loft space, or
            underground beneath a driveway, expect to pay more. London and the
            South East typically add 20 to 30 per cent above the national
            baseline due to higher labour costs and parking logistics.
          </p>

          {/* ---- Section 2 ---- */}
          <h2>Popular chargers and prices</h2>

          <p>
            The table below shows what the most widely installed home chargers
            cost both as standalone units and fully fitted. All prices include
            VAT at 20 per cent.
          </p>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-gray-600">
                  <th className="py-2 pr-4 font-medium">Charger</th>
                  <th className="py-2 pr-4 font-medium">Unit price</th>
                  <th className="py-2 pr-4 font-medium">Installed price</th>
                  <th className="py-2 pr-4 font-medium">Power</th>
                  <th className="py-2 font-medium">Key feature</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4 font-medium">Ohme ePod</td>
                  <td className="py-2 pr-4">£600 to £700</td>
                  <td className="py-2 pr-4">£850 to £1,100</td>
                  <td className="py-2 pr-4">7.4 kW</td>
                  <td className="py-2">Tariff integration</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4 font-medium">Zappi v2</td>
                  <td className="py-2 pr-4">£900 to £1,200</td>
                  <td className="py-2 pr-4">£1,000 to £1,400</td>
                  <td className="py-2 pr-4">7.4 kW</td>
                  <td className="py-2">Solar PV diversion</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4 font-medium">Hypervolt Home 3</td>
                  <td className="py-2 pr-4">~£642</td>
                  <td className="py-2 pr-4">~£1,075</td>
                  <td className="py-2 pr-4">7.4 kW</td>
                  <td className="py-2">Apple HomeKit</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4 font-medium">Easee One</td>
                  <td className="py-2 pr-4">£650 to £900</td>
                  <td className="py-2 pr-4">£800 to £1,100</td>
                  <td className="py-2 pr-4">7.4 kW</td>
                  <td className="py-2">Scandinavian design</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4 font-medium">Pod Point Solo 3</td>
                  <td className="py-2 pr-4">£550 to £800</td>
                  <td className="py-2 pr-4">£800 to £1,100</td>
                  <td className="py-2 pr-4">7.4 kW</td>
                  <td className="py-2">Reliable, widely installed</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4 font-medium">Wallbox Pulsar Max</td>
                  <td className="py-2 pr-4">£550 to £750</td>
                  <td className="py-2 pr-4">£850 to £1,150</td>
                  <td className="py-2 pr-4">7.4 kW</td>
                  <td className="py-2">Compact, OCPP</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-2 pr-4 font-medium">Andersen A3</td>
                  <td className="py-2 pr-4">£1,400 to £1,725</td>
                  <td className="py-2 pr-4">£1,400+</td>
                  <td className="py-2 pr-4">7.4 kW</td>
                  <td className="py-2">Premium UK-made</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* ---- Section 3 ---- */}
          <h2>OZEV grant</h2>

          <p>
            The original Electric Vehicle Homecharge Scheme for homeowners
            closed in April 2022 when the government decided that falling
            charger prices no longer justified a universal subsidy. However,
            the scheme is still very much alive for several groups. Renters can
            claim £350 off the cost of installation, and from April 2026 that
            figure rises to £500. Flat owners in buildings with dedicated
            parking can also apply, as can landlords installing chargers for
            tenants.
          </p>

          <p>
            The Workplace Charging Scheme remains active too, offering
            businesses up to £350 per socket for up to 40 sockets. The overall
            OZEV grant programme has been extended to at least March 2027,
            giving eligible applicants plenty of time to take advantage.
          </p>

          {/* ---- Section 4 ---- */}
          <h2>Installation requirements</h2>

          <p>
            The most fundamental requirement is off-street parking. You need a
            driveway, garage, or dedicated parking space where the charger can
            be wall-mounted and a cable can safely reach your car. On-street
            properties without any off-street option cannot have a home charger
            installed.
          </p>

          <p>
            Electrically, a dedicated 32A circuit is needed from your consumer
            unit to the charger. If your existing consumer unit is old, full,
            or lacks an available way, an upgrade may be required at an
            additional cost of £150 to £400. The cable run from the consumer
            unit to the charger is charged by the metre, typically £10 to £20
            per metre for surface-mounted runs or £40 to £60 per metre for
            underground ducting beneath a driveway.
          </p>

          <p>
            Your installer must also submit a DNO (Distribution Network
            Operator) notification. For most standard 7.4 kW installations
            this is a formality, but if your property&apos;s main fuse needs
            upgrading to handle the additional load, the DNO process can add an
            8 to 12 week delay while they schedule the work.
          </p>

          {/* ---- Section 5 ---- */}
          <h2>Three-phase vs single-phase</h2>

          <p>
            Around 95 per cent of UK homes have a single-phase electricity
            supply, which supports a maximum charger output of 7.4 kW. That
            delivers roughly 30 miles of range per hour and will fully charge
            most EVs overnight without any difficulty. Three-phase supplies
            allow chargers up to 22 kW, but upgrading your property from
            single-phase to three-phase costs £3,500 to £8,000 or more on top
            of the charger itself.
          </p>

          <p>
            For the vast majority of drivers, three-phase is not worth the
            expense. Both single-phase and three-phase chargers will deliver a
            full battery by morning if you plug in at bedtime. Three-phase
            only makes practical sense if you need rapid daytime top-ups at
            home, run a business with multiple vehicles, or already have a
            three-phase supply for other equipment.
          </p>

          {/* ---- Section 6 ---- */}
          <h2>What to look for in an installer</h2>

          <p>
            Any installer fitting a home EV charger should be OZEV-approved,
            which is mandatory if you want to claim a grant. They should also
            be registered with NICEIC or NAPIT as a competent electrician, and
            ideally be TrustMark registered, which ties into government
            consumer protection standards.
          </p>

          <p>
            After the installation, your installer must provide three things:
            an Electrical Installation Certificate confirming the work meets
            BS 7671 wiring regulations, a DNO notification confirming your
            distribution network operator has been informed, and a TrustMark
            lodgement recording the job on the national register.
          </p>

          <p>
            Watch out for red flags. Any installer who refuses to provide a
            written quote, demands full payment upfront before the work begins,
            or has no verifiable reviews should be avoided. A reputable
            installer will always survey your property first, provide a
            detailed quote, and take final payment only on completion.
          </p>

          {/* ---- Section 7 ---- */}
          <h2>Smart charger regulations</h2>

          <p>
            Since June 2022, all new home EV chargers sold in the UK must meet
            the Electric Vehicles (Smart Charge Points) Regulations. This
            means every charger must default to off-peak charging schedules,
            include a randomised delay at start-up to prevent grid surges, and
            meet baseline cybersecurity standards. All current major charger
            brands comply with these regulations out of the box, so this is
            not something you need to worry about when choosing a unit.
          </p>

          {/* ---- Section 8 ---- */}
          <h2>Timeline</h2>

          <p>
            The physical installation itself typically takes 2 to 6 hours
            depending on complexity. A simple wall-mount close to the consumer
            unit can be done in a morning, while longer cable runs or consumer
            unit upgrades extend the work into a full day.
          </p>

          <p>
            The end-to-end timeline from first enquiry to charging your car
            can range from a few days to several weeks. If a DNO main fuse
            upgrade is needed, that process alone can add months to the
            schedule as you wait for the distribution network operator to
            arrange the work.
          </p>
        </article>

        {/* ---- CTA ---- */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Check your EV&apos;s real-world range
          </h2>
          <p className="mt-2 text-emerald-100">
            See how far your electric car actually goes in UK weather, with
            honest numbers based on physics.
          </p>
          <Link
            href="/cars"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            Browse EV ranges
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* ---- Cross-links ---- */}
        <div className="mt-12">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Related guides
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/guides/best-ev-chargers-uk"
              className="rounded-lg border border-gray-200 p-4 transition-colors hover:border-gray-300 hover:bg-gray-50"
            >
              <span className="text-sm font-medium text-gray-900">
                Best home EV chargers UK
              </span>
            </Link>
            <Link
              href="/guides/ev-charging-cables-guide"
              className="rounded-lg border border-gray-200 p-4 transition-colors hover:border-gray-300 hover:bg-gray-50"
            >
              <span className="text-sm font-medium text-gray-900">
                EV charging cables explained
              </span>
            </Link>
            <Link
              href="/guides/ev-tariffs-compared"
              className="rounded-lg border border-gray-200 p-4 transition-colors hover:border-gray-300 hover:bg-gray-50"
            >
              <span className="text-sm font-medium text-gray-900">
                Best EV charging tariffs
              </span>
            </Link>
            <Link
              href="/guides/home-ev-charging-guide"
              className="rounded-lg border border-gray-200 p-4 transition-colors hover:border-gray-300 hover:bg-gray-50"
            >
              <span className="text-sm font-medium text-gray-900">
                Complete home charging guide
              </span>
            </Link>
          </div>
        </div>
      </main>

      {/* ---- Footer ---- */}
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
    </>
  );
}
