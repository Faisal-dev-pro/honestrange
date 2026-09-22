import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Guide: Real-world EV efficiency patterns from UK owner data.
// Targets: "real world EV efficiency UK", "EV mi/kWh UK",
// "what efficiency do EVs get in the UK", "EV efficiency summer vs winter"

export const metadata: Metadata = {
  title:
    "Real-world EV Efficiency: Actual Results from UK Owners | HonestRange Guide",
  description:
    "Manufacturer figures indicate laboratory performance. We collected real-world efficiency data from UK EV owners and compared these results to our physics-based model. This report presents the findings and explains the observed patterns.",
};

export default function RealWorldEvEfficiencyUk() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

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
            <Link
              href="/guides"
              className="transition-colors hover:text-emerald-600"
            >
              Guides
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
            <span className="text-gray-700 font-medium">Efficiency</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-sky-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4"
              aria-hidden
            >
              <path
                d="M10 2v16M2 10h16M4 4l12 12M16 4L4 16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            Efficiency
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Real-world EV efficiency: actual results from UK owners
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Manufacturer figures indicate laboratory performance. We collected
            real-world efficiency data from UK EV owners and compared these
            results to our physics-based model. This report presents the findings
            and explains the observed patterns.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Summary of key findings</h2>
            <p>
              Most UK EV owners report summer efficiency of approximately
              3.5&ndash;5.0 mi/kWh in mixed driving conditions, with some
              outliers. This range encompasses vehicles from heavy SUVs on
              motorways to light hatchbacks on urban roads. In winter, efficiency
              typically decreases by 15 to 30 per cent, depending on vehicle type
              and heating system.
            </p>
            <p>
              These figures are based on real-world data collected from trip
              computers, mobile applications, and manual calculations by UK
              drivers. We matched over 30 individual reports from a{" "}
              <Link
                href="https://www.reddit.com/r/ElectricVehiclesUK/"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                UK EV community on Reddit
              </Link>{" "}
              to our catalogue for comparison. The complete dataset is available
              on the{" "}
              <Link
                href="/data/model-vs-owner-efficiency"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                model versus owner efficiency data page
              </Link>
              .
            </p>

            <h2>Seasonal variation: summer versus winter efficiency</h2>
            <p>
              Winter efficiency declines due to two primary physical factors.
              First, colder air is denser; at 2 degrees Celsius, air density is
              approximately 5% higher than at 20 degrees, increasing aerodynamic
              drag at all speeds. Second, the cabin heater draws power from the
              battery. A standard resistive PTC heater can consume 2 to 4 kW
              during severe cold, directly reducing driving range.
            </p>
            <p>
              Owners generally report a 15 to 25 percent reduction in efficiency
              during winter. The precise value depends on ambient temperature,
              journey length, and the presence of a heat pump. Short trips in
              cold conditions are most affected, as the heater operates at
              maximum output for a greater proportion of the journey.
            </p>

            <h2>Impact of heat pumps on efficiency</h2>
            <p>
              A heat pump transfers heat from the outside air into the cabin,
              rather than generating heat directly. Above approximately minus
              five degrees Celsius, a heat pump provides equivalent heating for
              about half the electrical consumption of a PTC heater. Below this
              temperature, the efficiency advantage diminishes, and the heat
              pump&rsquo;s performance approaches that of a resistive heater.
            </p>
            <p>
              This trend is evident in the owner data. Vehicles equipped with
              heat pumps, such as the Hyundai Kona Electric and BMW i3, exhibit
              smaller reductions in winter efficiency compared to similarly sized
              and weighted vehicles with only PTC heaters. Our physics model
              accounts for the two heater types separately, which explains the
              visible differences in winter range between otherwise comparable
              vehicles on the{" "}
              <Link
                href="/questions/do-heat-pumps-in-evs-actually-save-range"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                heat pump comparison page
              </Link>
              .
            </p>

            <h2>Motorway versus urban driving: the influence of speed</h2>
            <p>
              Speed is the most significant factor affecting real-world
              efficiency. Aerodynamic drag increases with the cube of velocity;
              thus, doubling speed results in an eightfold increase in
              aerodynamic power demand. At 30 mph, rolling resistance is the
              dominant force, and most EVs achieve 4.5 to 6 mi/kWh. At 70 mph,
              aerodynamic drag becomes predominant, reducing efficiency to 2.5 to
              3.5 mi/kWh for the same vehicle.
            </p>
            <p>
              Owner-reported data corroborate this relationship. For example, the
              MG5 achieves approximately 3.8 mi/kWh at motorway speeds and over
              5 mi/kWh in urban conditions. The BYD Dolphin demonstrates a
              similar pattern, ranging from 3.3 mi/kWh on the motorway to 5.0
              mi/kWh or higher in urban settings. These differences align with
              the expected effects of aerodynamic drag.
            </p>
            <p>
              For each vehicle in our catalogue, efficiency variations with speed
              are displayed on the respective{" "}
              <Link
                href="/cars"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                car pages
              </Link>
              . The{" "}
              <Link
                href="/data/real-vs-wltp-range-gap"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                WLTP gap data page
              </Link>{" "}
              presents the motorway efficiency penalty for all models in a
              comparative format.
            </p>

            <h2>Aerodynamic vehicles compared to SUVs</h2>
            <p>
              At motorway speeds, vehicle shape has a greater impact on
              efficiency than battery size. For example, the Tesla Model 3, with
              a drag coefficient of 0.23 and a relatively small frontal area,
              experiences less aerodynamic resistance than the Kia e-Niro, which
              has a drag coefficient of 0.29 and a larger cross-sectional area.
              Consequently, the Tesla maintains its efficiency more effectively
              at higher speeds, whereas SUV-shaped vehicles exhibit a more
              pronounced decline.
            </p>
            <p>
              Owner reports support these findings. The Kona Electric, which
              features relatively low aerodynamic drag and a compact body,
              consistently achieves 4.5 to 5.0 mi/kWh. In contrast, the Kia
              Soul EV, with its boxy design and a drag coefficient of 0.31, can
              reach 5.3 mi/kWh at an average speed of 30 mph but experiences a
              significant decrease at higher speeds. The physics model
              incorporates each vehicle&rsquo;s drag coefficient and frontal
              area, explaining the variation in range estimates among models with
              similar battery capacities.
            </p>

            <h2>Model accuracy and limitations</h2>
            <p>
              For the 14 vehicles analysed, the physics model generally aligns
              with owner-reported efficiency ranges. The mean absolute error
              compared to the midpoint of owner reports is typically less than 10
              percent. The model was developed using manufacturer specifications
              and first-principles physics, without calibration to owner data.
            </p>
            <p>
              Instances where the model overestimates efficiency typically occur
              because the reference speed of 40 mph is lower than the
              owner&rsquo;s actual driving conditions. Conversely,
              underestimation often results from predominantly urban driving at
              even lower speeds. The complete comparison for each matched vehicle
              is available on the{" "}
              <Link
                href="/data/model-vs-owner-efficiency"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                model versus owner efficiency page
              </Link>
              .
            </p>

            <h2>Key practical insights</h2>
            <p>
              Drivers who primarily operate in urban and suburban environments
              can expect 4&ndash;5 mi/kWh in summer from most modern EVs. For
              frequent motorway travel, expect 2.5&ndash;3.5 mi/kWh, depending
              on vehicle shape and weight. In winter, reduce these figures by 15
              to 25 per cent. Heat pumps are particularly beneficial on short,
              cold trips. Preheating the vehicle while it is plugged in provides
              additional efficiency gains.
            </p>
            <p>
              Instead of memorising these figures, users are encouraged to input
              their vehicle details on the{" "}
              <Link
                href="/cars"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                model pages
              </Link>{" "}
              and adjust speed and temperature settings to reflect actual driving
              conditions. The model calculates efficiency using the same physical
              principles that underlie observed owner patterns. All equations are
              documented on the{" "}
              <Link
                href="/methodology"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                methodology page
              </Link>
              .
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
              href="/data/model-vs-owner-efficiency"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Model vs owner-reported efficiency data
            </Link>
            <Link
              href="/data/real-vs-wltp-range-gap"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Real-world range vs WLTP at every speed
            </Link>
            <Link
              href="/guides/ev-range-explained"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Real EV range explained
            </Link>
            <Link
              href="/questions/do-heat-pumps-in-evs-actually-save-range"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Do heat pumps save range?
            </Link>
            <Link
              href="/questions/how-far-can-an-electric-car-really-go-on-the-motorway"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              How far on the motorway?
            </Link>
            <Link
              href="/guides/ev-vs-petrol-cost-uk"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              EV vs petrol cost comparison
            </Link>
            <Link
              href="/guides/best-used-evs-under-15k"
              className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
            >
              Best used EVs under £15,000
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            View your vehicle&rsquo;s efficiency
          </h2>
          <p className="mt-2 text-emerald-100">
            Select a model, set your speed and temperature, and observe
            physics-based efficiency estimates tailored to your driving
            conditions.
          </p>
          <Link
            href="/cars"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            Browse models
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
            >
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
