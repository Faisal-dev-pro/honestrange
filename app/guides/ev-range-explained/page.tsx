import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Range cluster.
// Targets: "how far can an electric car go", "real EV range UK",
// "EV range vs WLTP", "what affects electric car range"

export const metadata: Metadata = {
  title: "Real EV Range Explained: What Affects It & How Far You'll Actually Go",
  description:
    "What really determines electric car range: winter cold, speed, heating, battery age and driving style. How much range do EVs lose in winter? Physics-based UK figures, not WLTP.",
};

export default function EvRangeExplained() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the real-world range of an electric car?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Real-world EV range depends on your speed, the outside temperature, how much you use heating or air conditioning, and the age of the battery. Most modern EVs achieve 150 to 250 miles in mild weather at moderate speeds, but this can drop by 20 to 30 percent on the motorway or in winter."
        }
      },
      {
        "@type": "Question",
        "name": "Does using climate control or heated seats reduce electric car range?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, the cabin heater is one of the biggest drains on EV range, especially in winter. A standard resistive heater can use 2 to 4 kW, reducing range by 10 to 20 percent on a typical journey. Heat pumps use roughly half the energy. Heated seats use very little power compared to heating the whole cabin."
        }
      },
      {
        "@type": "Question",
        "name": "Why is WLTP range different from real-world range?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "WLTP is a laboratory test with an average speed of about 29 mph and moderate temperatures. Real driving at motorway speeds or in cold weather uses significantly more energy. The gap between WLTP and real range varies by car shape and weight, with large SUVs showing the biggest difference."
        }
      },
      {
        "@type": "Question",
        "name": "How much range do EVs lose in winter?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most EVs lose 15 to 30 percent of their range in cold weather, depending on the temperature and whether the car has a heat pump. The two main causes are denser cold air increasing aerodynamic drag and the cabin heater drawing power from the battery."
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

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-sky-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M10 2v16M2 10h16M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Range
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Real EV range explained: what affects it and how far you&apos;ll actually go
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            The WLTP number on the sticker is a lab test, not a promise. Here&apos;s what
            actually determines how far your electric car will go on a charge, and why it
            changes with the seasons.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Why WLTP range doesn&apos;t match real life</h2>
            <p>
              WLTP is a lab test done at moderate speeds and comfortable temperatures. It
              helps you compare cars fairly, but it was never designed to predict how far
              you&apos;ll actually drive on a cold Tuesday in February.
            </p>
            <p>
              Your real driving range depends on four main factors the lab test doesn&apos;t
              fully consider: how fast you drive, the outside temperature, how much you use
              heating or cooling, and how old the battery is. HonestRange calculates each of
              these from the ground up, instead of just taking a set percentage off the WLTP
              number. Check out the{" "}
              <Link href="/data/real-vs-wltp-range-gap" className="text-emerald-600 hover:text-emerald-700 font-medium">real vs WLTP range gap data</Link>{" "}
              to see how much the difference can be for different models.
            </p>

            <h2>The physics: speed, drag and mass</h2>
            <p>
              When you drive, the motor has to fight two main forces: <strong>aerodynamic
              drag</strong>, which gets much stronger as you go faster, and <strong>rolling
              resistance</strong>, which stays about the same. At 30 mph, rolling resistance
              matters most, but at 70 mph, aerodynamic drag is much bigger. That&apos;s why
              you get fewer miles on the motorway than in town. It&apos;s simply how physics works.
            </p>
            <p>
              Weight is important too, especially if you drive on hilly roads. Heavier cars
              use more energy to go uphill, and while regenerative braking helps on the way
              down, it doesn&apos;t get all that energy back. Our model takes into account each
              car&apos;s weight, drag, and size. You can find the full equations on the{" "}
              <Link href="/methodology" className="text-emerald-600 hover:text-emerald-700 font-medium">
                methodology page
              </Link>.
            </p>

            <h2>EV winter range: how much do you lose in the cold?</h2>
            <p>
              Most electric cars lose between 15 and 30 percent of their range in winter.
              A car with a WLTP range of 300 miles might manage 210 to 255 miles on a cold
              day, depending on the temperature, whether it has a heat pump, and how much
              motorway driving you do.
            </p>
            <p>
              Cold weather affects your range in two ways. First, cold air is denser, so
              your car faces more aerodynamic drag at any speed. Second, using the cabin
              heater takes power from the battery that could have been used for driving.
            </p>
            <p>
              A standard resistive heater can draw 2 to 4 kW continuously, while a heat pump does
              the same job using roughly half as much energy when it&apos;s warmer than -5°C.
              That&apos;s why our{" "}
              <Link href="/questions/do-heat-pumps-in-evs-actually-save-range" className="text-emerald-600 hover:text-emerald-700 font-medium">
                heat pump comparison
              </Link>{" "}
              shows that cars with heat pumps do noticeably better in winter. Check{" "}
              <Link href="/questions/how-much-range-do-you-lose-in-an-ev-in-winter" className="text-emerald-600 hover:text-emerald-700 font-medium">
                how much range EVs lose in winter
              </Link>{" "}
              for model-by-model figures.
            </p>

            <h2>Battery degradation and state of health</h2>
            <p>
              All EV batteries lose some capacity as they age. For example, a battery that
              started with 60 kWh might only hold 54 kWh after five years, so the maximum
              range drops too. Liquid-cooled batteries usually lose a few percent each year,
              while air-cooled ones, like in the early Nissan Leaf, lose more.
            </p>
            <p>
              Our model works out battery health based on the car&apos;s age and mileage,
              using a curve that matches each battery type and cooling system. You can enter
              your car&apos;s age and mileage on any{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>{" "}
              to see your real range. For more details, check out{" "}
              <Link href="/questions/how-much-battery-degradation-is-normal-after-5-years" className="text-emerald-600 hover:text-emerald-700 font-medium">
                how much battery degradation is normal
              </Link>
              . If you&apos;re looking at a used Leaf specifically, read{" "}
              <Link href="/questions/is-a-used-nissan-leaf-battery-still-any-good" className="text-emerald-600 hover:text-emerald-700 font-medium">
                is a used Nissan Leaf battery still any good
              </Link>{" "}
              — air-cooled packs degrade differently to liquid-cooled ones.
            </p>

            <h2>Motorway vs. town: the practical gap</h2>
            <p>
              Since aerodynamic drag increases quickly as you go faster, it takes about
              twice as much energy to keep 70 mph as it does to keep 50 mph, just from drag.
              If you have a headwind, it&apos;s even harder. On every{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>
              , you&apos;ll see separate range estimates for mild weather, winter, and
              motorway driving, instead of just one number. For a real example, see{" "}
              <Link href="/questions/how-far-can-an-electric-car-really-go-on-the-motorway" className="text-emerald-600 hover:text-emerald-700 font-medium">
                how far an EV can go on the motorway
              </Link>
              , or check our{" "}
              <Link href="/guides/ev-road-trip-planning-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV road trip guide
              </Link>{" "}
              for tips on long journeys.
            </p>

            <h2>What you can control</h2>
            <p>
              You can&apos;t change the laws of physics, but you can work with them. If you
              preheat your car while it&apos;s still plugged in, you use electricity from the
              grid instead of your battery. Driving at 60 mph instead of 70 on the motorway
              can give you more miles. Picking a car with the right shape and weight for your
              driving habits is often better than just looking for the biggest battery. Use
              our{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                model comparison
              </Link>{" "}
              to see which cars perform best in your real-world conditions.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/questions/how-much-range-do-you-lose-in-an-ev-in-winter" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much range do EVs lose in winter?
            </Link>
            <Link href="/questions/how-accurate-is-wltp-range" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How accurate is the WLTP range figure?
            </Link>
            <Link href="/questions/is-it-worth-preheating-your-ev-in-winter" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Is it worth preheating your EV in winter?
            </Link>
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost in the UK
            </Link>
            <Link href="/data/real-vs-wltp-range-gap" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Real vs WLTP range gap data
            </Link>
            <Link href="/guides/ev-road-trip-planning-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV road trip planning UK
            </Link>
            <Link href="/compare" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              TCO comparison tool
            </Link>
            <Link href="/data/model-vs-owner-efficiency" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Model vs owner-reported efficiency
            </Link>
            <Link href="/guides/real-world-ev-efficiency-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Real-world EV efficiency UK
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15,000
            </Link>
            <Link href="/questions/is-a-used-nissan-leaf-battery-still-any-good" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Is a used Nissan Leaf battery still any good?
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See real range for your car
          </h2>
          <p className="mt-2 text-emerald-100">
            Pick a model, set your age and mileage, and see physics-based mild, winter, and motorway range.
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
