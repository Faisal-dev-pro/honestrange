import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Used EV buying cluster.
// Targets: "best used electric car under 15000 UK", "cheapest used EV UK",
// "used electric car real range", "best second hand EV 2026"

export const metadata: Metadata = {
  title: "Best Used Electric Cars Under £15,000 UK (2026): Ranked by Real Range",
  description:
    "The best used EVs you can buy under £15k in the UK, ranked by physics-based real winter range, not WLTP. Honest picks from 15 models.",
};

export default function BestUsedEvsUnder15k() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the best electric cars under £15,000 in the UK?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Popular used EVs available under £15k include the Nissan Leaf, Renault Zoe, MG ZS EV, Hyundai Kona Electric, and BMW i3. We rank them by real-world winter range using physics-based modelling rather than WLTP figures, which gives a more honest picture of what each car can actually do."
        }
      },
      {
        "@type": "Question",
        "name": "Which affordable electric cars have the best real-world range?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The best range for the money depends on the car's aerodynamics, battery size, and age-related degradation. Physics-based modelling that accounts for cold weather, heater use, and motorway speeds gives far more accurate results than the WLTP sticker number, which can overstate real range by 20-30%."
        }
      },
      {
        "@type": "Question",
        "name": "What should I check before buying a used EV?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The most important check is battery state of health (SoH), which tells you how much capacity remains. Also check the service history, charging port and cable condition, and rapid charging capability. Battery degradation varies significantly by chemistry and thermal management system — liquid-cooled batteries generally hold up better than air-cooled ones."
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

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-violet-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M12.6 5.3a1 1 0 000 1.4l.7.7a1 1 0 001.4 0l3.1-3.1a5 5 0 01-6.6 6.6L5.5 16.5a1.8 1.8 0 01-2.5-2.5l5.6-5.6a5 5 0 016.6-6.6L12.6 5.3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Practical
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Best used electric cars under £15,000: ranked by real range
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Every car here costs under £15k at typical used prices. We rank them by
            physics-based winter range, not WLTP, because that&apos;s what actually
            matters when you&apos;re driving in January.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>How we rank them</h2>
            <p>
              Every range figure on HonestRange comes from a physics-based model, not
              the WLTP lab test. We simulate real winter driving (heater on, cold
              battery, motorway speeds) because that&apos;s when range matters most.
              For used cars, we also adjust for typical battery age and mileage, so you
              see what the car will actually do when you buy it, not what it did when
              new. Prices are taken from typical used listings at the time of writing.
            </p>

            <h2>The picks</h2>

            <h3>Kia e-Niro 64 kWh: from ~£14,500</h3>
            <p>
              The best overall value in the used EV market right now. A 64 kWh
              liquid-cooled battery that holds up well over time, a heat pump for
              efficient cabin heating, and genuinely strong winter range. It&apos;s
              practical, reliable, and boring in the best possible way.{" "}
              <Link href="/cars/kia-e-niro-64-2019" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the e-Niro&apos;s real range
              </Link>.
            </p>

            <h3>Hyundai Kona Electric 64 kWh: from ~£14,000</h3>
            <p>
              Same platform and powertrain as the e-Niro, so the same strong range and
              battery longevity. Slightly smaller inside but a touch cheaper. If you
              prefer the Kona&apos;s styling, there&apos;s no technical reason to
              avoid it.{" "}
              <Link href="/cars/hyundai-kona-electric-64-2018" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the Kona&apos;s real range
              </Link>.
            </p>

            <h3>MG5 EV Long Range: from ~£13,500</h3>
            <p>
              The only electric estate car in this price range. A 61 kWh battery gives
              decent range, and the estate body means genuinely useful boot space. If
              you need to carry things like pushchairs, dogs, and flat-pack furniture, this
              is the practical choice.{" "}
              <Link href="/cars/mg5-ev-lr-61-2021" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the MG5&apos;s real range
              </Link>.
            </p>

            <h3>VW ID.3 Pro 58 kWh: from ~£14,500</h3>
            <p>
              Volkswagen&apos;s dedicated EV platform with a liquid-cooled 58 kWh
              battery. It&apos;s a modern, well-rounded car with good space inside and
              a decent ride. The infotainment isn&apos;t great, but the engineering
              underneath is solid.{" "}
              <Link href="/cars/vw-id3-pro-58-2020" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the ID.3&apos;s real range
              </Link>.
            </p>

            <h3>Tesla Model 3 SR+: from ~£14,500</h3>
            <p>
              Still feels premium inside, and Tesla&apos;s efficiency is genuinely
              class-leading. Access to the Supercharger network is a real advantage for
              long trips. At this price you&apos;re looking at early 2019 cars with
              some miles on them, but the battery holds up well.{" "}
              <Link href="/cars/tesla-model-3-srplus-2019" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the Model 3&apos;s real range
              </Link>.
            </p>

            <h3>Nissan Leaf e+ 62 kWh: from ~£13,000</h3>
            <p>
              The bigger-battery Leaf gives you a lot of range for the money, but
              there&apos;s a catch: the battery is air-cooled. That means degradation
              can be more aggressive, especially if the previous owner relied on rapid
              charging. Check the battery health bars carefully before buying. Read{" "}
              <Link href="/questions/is-a-used-nissan-leaf-battery-still-any-good" className="text-emerald-600 hover:text-emerald-700 font-medium">
                is a used Nissan Leaf battery still any good
              </Link>{" "}
              for the full picture.{" "}
              <Link href="/cars/nissan-leaf-eplus-62-2019" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the Leaf e+&apos;s real range
              </Link>.
            </p>

            <h3>MG ZS EV 44 kWh: from ~£10,500</h3>
            <p>
              The cheapest way into an electric SUV. The 44 kWh battery is smaller than
              most on this list, so range is more limited, but the entry price is hard
              to argue with. A solid choice if your commute is short and you want the
              raised driving position.{" "}
              <Link href="/cars/mg-zs-ev-44-2019" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the ZS EV&apos;s real range
              </Link>.
            </p>

            <h3>Renault Zoe ZE50: from ~£9,500</h3>
            <p>
              A proper city car with a 52 kWh battery that gives it reasonable range
              for the size. Light, easy to park, and cheap to buy. Just make sure
              you&apos;re buying the battery outright. Some early Zoes had a separate
              battery lease that complicates resale.{" "}
              <Link href="/cars/renault-zoe-ze50-2019" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the Zoe&apos;s real range
              </Link>.
            </p>

            <h3>Nissan Leaf 40 kWh: from ~£9,500</h3>
            <p>
              The cheapest entry point on this list. The 40 kWh battery is modest and,
              like the e+, air-cooled, so degradation is the thing to watch. A good
              first EV if your daily mileage is low, but check that battery health
              reading before you commit — see our{" "}
              <Link href="/questions/is-a-used-nissan-leaf-battery-still-any-good" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Nissan Leaf battery guide
              </Link>.{" "}
              <Link href="/cars/nissan-leaf-40-2018" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the Leaf 40&apos;s real range
              </Link>.
            </p>

            <h3>Peugeot e-208: from ~£13,500</h3>
            <p>
              The best-looking small EV on the used market. A 50 kWh battery gives it
              reasonable range, and the interior is genuinely stylish by small-car
              standards. If looks matter to you, and they do to most people, this is
              the one.{" "}
              <Link href="/cars/peugeot-e208-50-2019" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the e-208&apos;s real range
              </Link>.
            </p>

            <h3>Vauxhall Corsa-e: from ~£13,000</h3>
            <p>
              Same platform and battery as the e-208, with Vauxhall&apos;s more
              conventional styling. Mechanically identical, so the choice is purely
              about which badge and interior you prefer. Often slightly cheaper than
              the Peugeot.{" "}
              <Link href="/cars/vauxhall-corsa-e-50-2020" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the Corsa-e&apos;s real range
              </Link>.
            </p>

            <h3>BMW i3 42 kWh: from ~£12,000</h3>
            <p>
              Lightweight carbon-fibre construction, a tiny turning circle, and a
              genuinely quirky design. The 42 kWh battery is modest, but the i3 is so
              light and efficient that it punches above its weight on range. Not for
              everyone, but if it clicks with you, nothing else feels like it.{" "}
              <Link href="/cars/bmw-i3-42-2018" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the i3&apos;s real range
              </Link>.
            </p>

            <h3>VW e-Golf: from ~£11,500</h3>
            <p>
              It looks and drives like a Golf, because it is one. The 36 kWh battery is
              the smallest on this list, which limits range, but if you want something
              that feels completely normal and your commute is short, the e-Golf
              delivers that.{" "}
              <Link href="/cars/vw-e-golf-36-2017" className="text-emerald-600 hover:text-emerald-700 font-medium">
                See the e-Golf&apos;s real range
              </Link>.
            </p>

            <h2>The honest caveat</h2>
            <p>
              Used EV prices move constantly. The figures above are typical asking
              prices at the time of writing. By the time you read this, they may have
              shifted. Always check current listings and, most importantly, always
              check battery health before buying. This matters on every used EV but
              especially on air-cooled cars like the Nissan Leaf, where degradation can
              vary wildly between individual examples.{" "}
              <Link href="/questions/is-a-used-nissan-leaf-battery-still-any-good" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Is a used Nissan Leaf battery still any good?
              </Link>
            </p>

            <h2>What to check before buying</h2>
            <p>
              <strong>Battery state of health</strong>: the single most important
              number on any used EV. Ask for a diagnostic readout or, at minimum, check
              the dashboard&apos;s battery health indicator. On a Leaf, count the bars.
              On everything else, ask for a dealer health check or bring an OBD reader.{" "}
              <Link href="/questions/how-much-battery-degradation-is-normal-after-5-years" className="text-emerald-600 hover:text-emerald-700 font-medium">
                How much degradation is normal after 5 years?
              </Link>
            </p>
            <p>
              <strong>Service history</strong>: EVs have fewer moving parts, but they
              still need servicing. Check that brake fluid, coolant (on liquid-cooled
              cars), and cabin filters have been changed on schedule.
            </p>
            <p>
              <strong>Charging cable included</strong>: a replacement Type 2 cable
              costs £150–£300. Make sure one comes with the car. Some sellers quietly
              remove them.
            </p>
            <p>
              <strong>Rapid charging capability</strong>: most cars on this list can
              rapid charge, but some early models had it as an option, not standard.
              Check the car has a CCS or CHAdeMO port if you plan to use public rapids.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/questions/is-a-used-nissan-leaf-battery-still-any-good" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Is a used Nissan Leaf battery still any good?
            </Link>
            <Link href="/questions/how-much-battery-degradation-is-normal-after-5-years" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much battery degradation is normal after 5 years?
            </Link>
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/guides/ev-insurance-costs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV insurance costs UK
            </Link>
            <Link href="/compare" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              TCO comparison tool
            </Link>
            <Link href="/guides/ev-leasing-vs-buying-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Leasing vs buying an EV
            </Link>
            <Link href="/guides/ev-grants-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV grants guide
            </Link>
            <Link href="/data/real-vs-wltp-range-gap" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Real vs WLTP range gap data
            </Link>
            <Link href="/guides/best-small-evs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best small electric cars UK
            </Link>
            <Link href="/guides/used-ev-buying-checklist" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Used EV buying checklist
            </Link>
            <Link href="/guides/ev-battery-warranty-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV battery warranty by manufacturer
            </Link>
            <Link href="/guides/ev-depreciation-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV depreciation and resale value
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Run the numbers on any model
          </h2>
          <p className="mt-2 text-emerald-100">
            Pick a car and see its real winter range, monthly cost, and how it compares. Physics, not brochures.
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
