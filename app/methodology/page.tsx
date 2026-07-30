import type { Metadata } from "next";
import Link from "next/link";
import { constants } from "@/lib/physics";

// Methodology page (F6, SPEC §6/§11). The credibility centre of the site.
// Values are imported from the engine's constants module so this page cannot
// drift from what the model actually computes. Validation status and author
// credentials are stated HONESTLY — no claim appears here that is not literally
// true today (SPEC §11).

export const metadata: Metadata = {
  title: "Methodology — how HonestRange works out real range & cost",
  description:
    "The equations, constants, data sources and validation status behind every HonestRange figure.",
};

const c = constants;

function ConstantRow({
  name,
  value,
  source,
}: {
  name: string;
  value: string;
  source: string;
}) {
  return (
    <tr className="border-b border-gray-100 align-top">
      <td className="py-2 pr-4 font-medium text-gray-900">{name}</td>
      <td className="py-2 pr-4 whitespace-nowrap font-mono text-sm text-gray-700">
        {value}
      </td>
      <td className="py-2 text-sm text-gray-500">{source}</td>
    </tr>
  );
}

export default function MethodologyPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <h1 className="font-display text-3xl font-bold text-gray-900">
        How we work out real range &amp; cost
      </h1>
      <p className="mt-3 text-lg text-gray-600">
        Every range, cost and journey figure on HonestRange is computed by one
        physics model from each car&apos;s measured parameters — not WLTP, not a
        flat percentage. This page shows the equations, the constants and their
        sources, the current validation status, and who stands behind the model.
      </p>

      {/* Validation status — stated first and honestly.
          These numbers come from CI fixture tests (npm test); per CLAUDE.md
          rule 3, every figure below is exactly what the test suite computes.
          If the engine changes and these numbers move, update here AND the
          fixture gates together, deliberately. */}
      <section className="mt-8 rounded-xl border border-green-300/60 bg-green-50/30 p-5">
        <h2 className="font-display text-xl font-semibold text-gray-900">
          Validation status
        </h2>

        {/* --- Simulink grid validation --- */}
        <h3 className="mt-4 font-display text-base font-semibold text-gray-900">
          Simulink grid — 9 operating points
        </h3>
        <p className="mt-2 text-gray-700">
          The power model is validated against a 9-point grid (30/50/70&nbsp;mph
          × −5/10/20&nbsp;°C) exported from the author&apos;s ANL-validated
          Simscape/Simulink Tesla Model&nbsp;3 LR&nbsp;AWD powertrain model
          (v26, ≤2.2% BMS-net error on UDDS/HWFET/US06/WLTP drive cycles).
          The comparison strips the engine&apos;s HVAC term and normalises
          auxiliary load (the Simulink model has no cabin HVAC model; HVAC is
          validated separately below).
        </p>
        <p className="mt-2 font-medium text-gray-900">
          Average error: <strong>3.33%</strong>. Worst single point:{" "}
          <strong>5.12%</strong> (50&nbsp;mph, 20&nbsp;°C). 8 of 9 points are
          within 5%; all 9 are within 6%.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          The 5.12% point arises because the engine uses a flat 90% drivetrain
          efficiency whereas the Simscape model captures speed-dependent
          motor/inverter losses. This is a known structural simplification.
        </p>

        {/* --- ANL D3 direct-dyno validation --- */}
        <h3 className="mt-5 font-display text-base font-semibold text-gray-900">
          ANL dynamometer — real lab data
        </h3>
        <p className="mt-2 text-gray-700">
          The engine is also checked against genuine Argonne National Laboratory
          (ANL) D3 dynamometer measurements — not a simulation, but real
          current/voltage traces from depletion runs on a chassis dyno. Three
          vehicles, all at 65&nbsp;mph steady cruise across real ambient
          temperatures:
        </p>
        <ul className="mt-2 list-disc pl-5 text-gray-700 space-y-1">
          <li>
            <strong>Tesla Model&nbsp;3 LR AWD</strong> — 7 points, −10 to
            +27&nbsp;°C. Average error 3.1%, max 6.2%.{" "}
            <em>Validated at this speed.</em>
          </li>
          <li>
            <strong>Nissan Leaf e+</strong> — 3 points, average error 13.6%,
            max 14.2%. Aero/rolling re-derived from EPA coastdown target
            coefficients; heater corrected to heat pump (confirmed by ANL
            cabin-heater channel data). Residual error dominated by the
            unmodelled linear road-load term (B=3.18&nbsp;N·s/m,
            ~2.7&nbsp;kW at 65&nbsp;mph).
          </li>
          <li>
            <strong>Chevrolet Bolt EV</strong> — 4 points, error 4–13%.
            Validation-only vehicle (never UK-sold). Exposes the engine&apos;s
            missing linear road-load term.
          </li>
        </ul>

        {/* --- HVAC check --- */}
        <h3 className="mt-5 font-display text-base font-semibold text-gray-900">
          HVAC model — measured heater channels
        </h3>
        <p className="mt-2 text-gray-700">
          The engine&apos;s PTC heater ramp (180&nbsp;W/°C, 4&nbsp;kW cap) is
          supported by measured cabin-heater channel data from the ANL Bolt
          EV&apos;s PTC system. The effective cold-weather penalty this term
          produces (lumping unmodelled battery-conditioning and cold-drivetrain
          losses) is consistent with the Tesla&apos;s observed total-vs-aero
          surplus at low ambient. See{" "}
          <code className="text-xs">fixtures/anl_d3/hvac_findings.md</code>{" "}
          for the full analysis.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          The engine currently has no hot-weather cooling term (~1&nbsp;kW AC
          compressor draw measured on the Bolt at 40&nbsp;°C is unmodelled).
        </p>
      </section>

      {/* Equations */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-gray-900">
          The equations
        </h2>
        <p className="mt-2 text-gray-600">
          Power to move the car at a steady speed is the sum of four road loads
          plus cabin and auxiliary electrical draw. Speed{" "}
          <em>v</em> is in metres per second.
        </p>
        <div className="mt-4 space-y-3 rounded-lg bg-gray-50 p-5 font-mono text-sm text-gray-800">
          <p>P_aero = ½ · ρ(T) · Cd · A · v³</p>
          <p>P_roll = Crr · m_total · g · v &nbsp;(× 1.1 in rain)</p>
          <p>P_drivetrain = (P_aero + P_roll) · (1/η_dt − 1)</p>
          <p>
            P_hvac = heat-pump vs PTC model (below); P_aux = constant base load
          </p>
          <p>efficiency (mi/kWh) = v_mph / (P_total / 1000)</p>
        </div>
        <p className="mt-4 text-gray-600">
          Air density comes from the ideal gas law, so cold air (denser) costs
          more range. Cabin heating uses a resistive (PTC) demand of{" "}
          <span className="font-mono">
            clamp((16 − T) · {c.PTC_WATTS_PER_DEG}, 0, {c.PTC_MAX_W})
          </span>{" "}
          watts; a heat pump does the same job for{" "}
          {Math.round(c.HEAT_PUMP_FRACTION * 100)}% of that above{" "}
          {c.HEAT_PUMP_FLOOR_C}&nbsp;°C.
        </p>

        <h3 className="mt-6 font-display text-lg font-semibold text-gray-900">
          Battery degradation
        </h3>
        <p className="mt-2 text-gray-600">
          State of health follows an exponential approach to a floor:{" "}
          <span className="font-mono">
            SoH = floor + (1 − floor) · exp(−k · age)
          </span>
          , with <span className="font-mono">k</span> fitted so the first-year
          loss matches the calibrated annual figure for that chemistry and
          cooling type. Age and mileage are blended{" "}
          {Math.round(c.DEGRADATION_AGE_WEIGHT * 100)}/
          {Math.round((1 - c.DEGRADATION_AGE_WEIGHT) * 100)}.
        </p>

        <h3 className="mt-6 font-display text-lg font-semibold text-gray-900">
          Journeys &amp; cost
        </h3>
        <p className="mt-2 text-gray-600">
          Journeys integrate energy leg by leg; a rapid charge (
          {Math.round(c.CHARGE_FROM_SOC * 100)}→
          {Math.round(c.CHARGE_TO_SOC * 100)}%, approximated at{" "}
          {Math.round(c.DC_CURVE_DERATE * 100)}% of the car&apos;s peak DC rate)
          is inserted before any leg that would fall below{" "}
          {Math.round(c.JOURNEY_SOC_FLOOR * 100)}%. Running cost is energy +
          VED + (from the 2028/29 tax year) a {c.EVED_PENCE_PER_MILE}p/mile
          charge, compared against petrol at a default{" "}
          {c.DEFAULT_PETROL_MPG}&nbsp;mpg.
        </p>
      </section>

      {/* Constants + sources */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-gray-900">
          Constants &amp; sources
        </h2>
        <p className="mt-2 text-gray-600">
          Every constant in the model carries a source. Items marked{" "}
          <em>provisional</em> are modelling assumptions or pending expert review
          and are not presented as measured fact.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-gray-200 text-xs uppercase tracking-wide text-gray-500">
                <th className="py-2 pr-4">Constant</th>
                <th className="py-2 pr-4">Value</th>
                <th className="py-2">Source</th>
              </tr>
            </thead>
            <tbody>
              <ConstantRow
                name="Gravity g"
                value={`${c.G} m/s²`}
                source="CODATA / ISO 80000 standard value"
              />
              <ConstantRow
                name="Sea-level pressure"
                value={`${c.SEA_LEVEL_PRESSURE_PA} Pa`}
                source="ISO 2533 Standard Atmosphere"
              />
              <ConstantRow
                name="Specific gas constant, dry air"
                value={`${c.R_SPECIFIC_AIR} J/(kg·K)`}
                source="CIPM-2007 dry-air molar mass"
              />
              <ConstantRow
                name="Rain rolling multiplier"
                value={`× ${c.RAIN_ROLLING_MULTIPLIER}`}
                source="Wet-road Crr uplift — provisional, pending review"
              />
              <ConstantRow
                name="HVAC setpoint"
                value={`${c.HVAC_SETPOINT_C} °C`}
                source="SPEC §5.1 — indoor-comfort reference for heating demand ramp"
              />
              <ConstantRow
                name="PTC heater ramp"
                value={`${c.PTC_WATTS_PER_DEG} W/°C, cap ${c.PTC_MAX_W} W`}
                source="Ramp/cap supported by ANL Bolt EV PTC heater data; acts as effective cold-weather penalty (lumped term — see fixtures/anl_d3/hvac_findings.md)"
              />
              <ConstantRow
                name="Base auxiliary load"
                value={`${c.BASE_AUX_W} W`}
                source="Modelling assumption — provisional (Simulink model uses 690 W measured at BMS level)"
              />
              <ConstantRow
                name="Heat-pump fraction of PTC"
                value={`${Math.round(c.HEAT_PUMP_FRACTION * 100)}% above ${c.HEAT_PUMP_FLOOR_C}°C`}
                source="Modelling assumption — ~21% below Leaf measured data at 65 mph; provisional"
              />
              <ConstantRow
                name="Preheat HVAC multiplier"
                value={`× ${c.PREHEAT_HVAC_MULTIPLIER}`}
                source="SPEC §5.1 (first-30-minute benefit) — provisional"
              />
              <ConstantRow
                name="Degradation age/mileage blend"
                value={`${Math.round(c.DEGRADATION_AGE_WEIGHT * 100)} / ${Math.round((1 - c.DEGRADATION_AGE_WEIGHT) * 100)}`}
                source="Modelling assumption — provisional"
              />
              <ConstantRow
                name="Reference annual mileage"
                value={`${c.REFERENCE_ANNUAL_MILES} mi/yr`}
                source="DfT National Travel Survey (rounded) — provisional"
              />
              <ConstantRow
                name="Journey SoC floor"
                value={`${Math.round(c.JOURNEY_SOC_FLOOR * 100)}%`}
                source="Model rule (SPEC §5.3)"
              />
              <ConstantRow
                name="DC-curve de-rate"
                value={`× ${c.DC_CURVE_DERATE}`}
                source="Flat approximation of the DC taper — provisional"
              />
              <ConstantRow
                name="2028/29 eVED"
                value={`${c.EVED_PENCE_PER_MILE}p/mile`}
                source="Announced per-mile charge for EVs (indicative)"
              />
              <ConstantRow
                name="EV standard VED"
                value={`£${c.VED_STANDARD_GBP}/yr`}
                source="VED reform from 1 April 2025 — refresh each tax year"
              />
              <ConstantRow
                name="Default petrol mpg"
                value={`${c.DEFAULT_PETROL_MPG} mpg`}
                source="SPEC §5.4 user-selectable default"
              />
              <ConstantRow
                name="Litres per UK gallon"
                value={`${c.LITRES_PER_UK_GALLON}`}
                source="UK Weights & Measures Act"
              />
              <ConstantRow
                name="Cost representative condition"
                value="38 mph, 10 °C, dry"
                source="Provisional blended UK urban + A-road operating point"
              />
            </tbody>
          </table>
        </div>

        <h3 className="mt-6 font-display text-lg font-semibold text-gray-900">
          Degradation & tariff data
        </h3>
        <ul className="mt-2 list-disc pl-5 text-gray-600">
          <li>
            Battery degradation profiles — approximated from the Geotab 2024
            fleet study and Nissan Leaf-specific fleet telemetry; provisional,
            pending author review.
          </li>
          <li>
            Journey ambient temperature — UK monthly means (Met Office 1991–2020
            averages); a per-location Open-Meteo refinement is planned.
          </li>
          <li>
            Energy tariffs and pump prices — indicative UK figures, refreshed
            periodically; each carries its own source in the data.
          </li>
        </ul>
      </section>

      {/* Author */}
      <section className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
        <h2 className="font-display text-xl font-semibold text-gray-900">
          Who stands behind the model
        </h2>
        <p className="mt-2 text-gray-700">
          HonestRange&apos;s physics model is authored by{" "}
          <strong>F&nbsp;S&nbsp;Khan</strong>, a BEV powertrain researcher
          whose work centres on Simulink/Simscape vehicle energy simulation
          validated against ANL dynamometer test data. The
          author&apos;s Simscape Tesla Model&nbsp;3 LR AWD model (v26) achieves
          ≤2.2% BMS-net error on UDDS, HWFET, US06, and WLTP drive cycles;
          HonestRange&apos;s Simulink grid fixture (above) is exported from
          that same model.
        </p>

        <ul className="mt-4 space-y-2 text-gray-700">
          <li>
            <a
              href="https://orcid.org/0009-0000-8392-0280"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              ORCID: 0009-0000-8392-0280
            </a>
          </li>
          <li>
            The author&apos;s validated BEV powertrain models are publicly
            available on{" "}
            <a
              href="https://github.com/Faisal-dev-pro"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              GitHub
            </a>
            .
          </li>
          {/* Publications: upgrades to full citations with DOI links ONLY after
              peer-reviewed journal acceptance (SPEC §11 — no peer-review claim
              until publication). Do not add titles or DOIs before then. */}
          <li className="text-gray-500">
            → Publications: to be added upon journal acceptance
          </li>
        </ul>

        <p className="mt-4 text-gray-700">
          The methodology here is <em>published in full</em> rather than
          peer-reviewed — you can see exactly how every number is produced and
          judge it for yourself.
        </p>
      </section>

      <footer className="mt-10 border-t border-gray-200 pt-6 text-sm">
        <Link href="/cars" className="text-primary underline">
          See it applied to real cars →
        </Link>
      </footer>
    </main>
  );
}
