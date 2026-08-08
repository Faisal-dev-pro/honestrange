import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Range cluster.
// Targets: "how far can an electric car go", "real EV range UK",
// "EV range vs WLTP", "what affects electric car range"

export const metadata: Metadata = {
  title: "Real EV Range Explained: What Affects It & How Far You'll Actually Go",
  description:
    "What really determines electric car range: speed, temperature, heating, battery age and driving style. Physics-based UK figures, not WLTP.",
};

export default function EvRangeExplained() {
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
            actually determines how far your electric car will go on a charge, and why
            it changes with the seasons.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Why WLTP range doesn&apos;t match real life</h2>
            <p>
              WLTP is a standardised laboratory cycle run at gentle average speeds and a mild
              ambient temperature. It exists so you can compare cars on a level playing field,
              but it was never meant to predict how far <em>you</em> will go on a Tuesday in
              February.
            </p>
            <p>
              Real range depends on four physical variables the lab ignores or softens: your
              actual speed, the outside temperature, your heating or cooling demand, and the
              age of the battery. HonestRange computes each one from first principles rather
              than discounting WLTP by a flat percentage. See the{" "}
              <Link href="/data/real-vs-wltp-range-gap" className="text-emerald-600 hover:text-emerald-700 font-medium">real vs WLTP range gap data</Link>{" "}
              for how much the gap varies across models.
            </p>

            <h2>The physics: speed, drag and mass</h2>
            <p>
              At any road speed, the motor must overcome two forces: <strong>aerodynamic
              drag</strong>, which rises with the cube of speed, and <strong>rolling
              resistance</strong>, which is roughly constant. At 30 mph, rolling resistance
              dominates; by 70 mph, aero drag is several times larger. That&apos;s why
              motorway range is always shorter than town range. There&apos;s no fault or
              trick, just physics.
            </p>
            <p>
              Mass matters too, especially on hilly routes. A heavier car needs more energy
              to climb a gradient, and regenerative braking recovers only part of that on
              the descent. Our model uses each car&apos;s kerb weight, drag coefficient and
              frontal area. See the full equations on the{" "}
              <Link href="/methodology" className="text-emerald-600 hover:text-emerald-700 font-medium">
                methodology page
              </Link>.
            </p>

            <h2>Temperature and cabin heating</h2>
            <p>
              Cold weather hits range from two directions. First, cold air is denser, which
              raises aerodynamic drag at any speed. Second, the cabin heater draws power the
              battery would otherwise spend on miles.
            </p>
            <p>
              A resistive PTC heater can pull several kilowatts; a heat pump does the same
              job for roughly half the energy above about −5 °C. That&apos;s why our{" "}
              <Link href="/questions/do-heat-pumps-in-evs-actually-save-range" className="text-emerald-600 hover:text-emerald-700 font-medium">
                heat pump comparison
              </Link>{" "}
              shows a visible winter-range advantage for heat-pump cars.
            </p>

            <h2>Battery degradation and state of health</h2>
            <p>
              Every EV battery loses capacity over time. A pack that started at 60 kWh
              usable might hold 54 kWh after five years, so its range ceiling drops
              proportionally. Liquid-cooled packs typically degrade a couple of percent a
              year; air-cooled packs like the early Nissan Leaf lose more.
            </p>
            <p>
              Our model estimates state of health from the car&apos;s age and mileage using
              an exponential-approach curve calibrated per chemistry and cooling type. You
              can set the exact age and odometer on any{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>{" "}
              to see the resulting real range. For more, see{" "}
              <Link href="/questions/how-much-battery-degradation-is-normal-after-5-years" className="text-emerald-600 hover:text-emerald-700 font-medium">
                how much degradation is normal
              </Link>.
            </p>

            <h2>Motorway vs. town: the practical gap</h2>
            <p>
              Because drag rises with the cube of speed, the energy to maintain 70 mph is
              roughly double that at 50 mph from drag alone. Add a headwind and the
              effective airspeed climbs further. Every{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>{" "}
              shows separate mild, winter and motorway range cards, not one headline
              figure that hides the spread. See{" "}
              <Link href="/questions/how-far-can-an-electric-car-really-go-on-the-motorway" className="text-emerald-600 hover:text-emerald-700 font-medium">
                how far can an EV go on the motorway
              </Link>{" "}
              for a worked example, or our{" "}
              <Link href="/guides/ev-road-trip-planning-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV road trip planning guide
              </Link>{" "}
              for practical long-distance advice.
            </p>

            <h2>What you can control</h2>
            <p>
              You can&apos;t change physics, but you can manage it. Preheating the cabin
              while still plugged in spends grid energy instead of range.
              Keeping speed at 60 rather than 70 on the motorway can add meaningful
              miles. And choosing a car whose drag coefficient and mass suit your driving
              pattern matters more than chasing the biggest battery. Use the{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                model comparison
              </Link>{" "}
              to see which cars hold up best in the conditions you actually drive.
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
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See real range for your car
          </h2>
          <p className="mt-2 text-emerald-100">
            Pick a model, set your age and mileage, and see physics-based mild, winter and motorway range.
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
