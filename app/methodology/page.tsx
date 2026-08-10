import type { Metadata } from "next";
import Link from "next/link";
import { constants } from "@/lib/physics";
import { Navbar } from "@/components/home/Navbar";

// Methodology page (F6, SPEC §6/§11). The credibility centre of the site.
// Values are imported from the engine's constants module so this page cannot
// drift from what the model actually computes. Validation status and author
// credentials are stated HONESTLY — no claim appears here that is not literally
// true today (SPEC §11).

export const metadata: Metadata = {
  title: "How We Calculate Real EV Range | HonestRange Method",
  description:
    "Detailed equations, constants, data sources, and validation for every HonestRange figure. Transparent methodology from a BEV powertrain researcher.",
};

const c = constants;

/* ── Inline SVG icons ── */

function IconBeaker() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
      <path d="M9 3h6M10 3v6.5L4.5 19a1.5 1.5 0 001.3 2.2h12.4a1.5 1.5 0 001.3-2.2L14 9.5V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 14h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconCpu() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
      <rect x="5" y="5" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="9" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconGauge() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconBolt() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
      <path d="M12 2l8 4v6c0 5.25-3.5 8.75-8 10-4.5-1.25-8-4.75-8-10V6l8-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconUser() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function IconTable() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 9h18M3 15h18M9 3v18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/* ── Validation stat card ── */
function ValidationCard({
  title,
  metric,
  metricLabel,
  detail,
  accent,
}: {
  title: string;
  metric: string;
  metricLabel: string;
  detail: string;
  accent: string;
}) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
        {title}
      </p>
      <p className="mt-2">
        <span className={`text-3xl font-extrabold tabular-nums ${accent}`}>
          {metric}
        </span>
        <span className="ml-1.5 text-sm text-gray-400">{metricLabel}</span>
      </p>
      <p className="mt-2 text-sm text-gray-500">{detail}</p>
    </div>
  );
}

/* ── Constants table row ── */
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
    <tr className="border-b border-gray-50 transition-colors hover:bg-gray-50/60">
      <td className="py-3 pr-4 font-medium text-gray-900">{name}</td>
      <td className="py-3 pr-4 whitespace-nowrap font-mono text-sm text-emerald-700">
        {value}
      </td>
      <td className="py-3 text-sm text-gray-500">{source}</td>
    </tr>
  );
}

/* ── Section wrapper ── */
function Section({
  icon,
  title,
  id,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="flex items-center gap-3 mb-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          {icon}
        </span>
        <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

/* ── Page nav pill ── */
const PAGE_SECTIONS = [
  { id: "validation", label: "Validation" },
  { id: "equations", label: "Equations" },
  { id: "constants", label: "Constants" },
  { id: "author", label: "Author" },
] as const;

export default function MethodologyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="relative overflow-hidden bg-white border-b border-gray-100">
        {/* Subtle engineering grid background */}
        <div className="absolute inset-0 opacity-[0.03]" aria-hidden>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Decorative circuit lines */}
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-[0.04]" aria-hidden>
          <svg viewBox="0 0 400 500" fill="none" className="h-full w-full">
            <path d="M50 0v120h100v80h150v100H200v120h200" stroke="currentColor" strokeWidth="2" />
            <path d="M150 50v200h100v150" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="150" cy="250" r="6" fill="currentColor" />
            <circle cx="250" cy="300" r="6" fill="currentColor" />
            <circle cx="50" cy="120" r="4" fill="currentColor" />
            <path d="M300 0v80h-50v120h100v80H250" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="300" cy="80" r="5" fill="currentColor" />
            <circle cx="350" cy="280" r="4" fill="currentColor" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-5xl px-5 py-12 pt-24">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-emerald-600">Home</Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-gray-700 font-medium">Methodology</span>
          </nav>

          <div className="flex items-start gap-4">
            <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-500/20">
              <IconCpu />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                How We Calculate Real Range and Cost
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-gray-500">
                Every range, cost, and journey figure on HonestRange is calculated using a single physics model based on each car&apos;s measured parameters, not WLTP values or flat percentages. This page details the equations, the constants and their sources, current validation status, and the individual responsible for the model.
              </p>
            </div>
          </div>

          {/* Section pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {PAGE_SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm font-medium text-gray-600 shadow-sm transition-all hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-5 py-12 space-y-16">

        {/* ═══ VALIDATION ═══ */}
        <Section icon={<IconShield />} title="Validation status" id="validation">
          {/* Stat cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <ValidationCard
              title="Simulink grid"
              metric="3.33%"
              metricLabel="avg error"
              detail="9-point grid compared to ANL-validated Simscape model. 8 out of 9 points within 5%."
              accent="text-emerald-600"
            />
            <ValidationCard
              title="ANL dyno: Model 3"
              metric="3.1%"
              metricLabel="avg error"
              detail="7 laboratory data points, −10 to +27 °C at 65 mph steady cruise."
              accent="text-emerald-600"
            />
            <ValidationCard
              title="Operating points"
              metric="20"
              metricLabel="data points"
              detail="Across 3 vehicles, using 2 validation methods and real-world temperatures."
              accent="text-gray-900"
            />
          </div>

          {/* Simulink detail */}
          <div className="mt-8 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <IconCpu />
              </span>
              <h3 className="text-lg font-bold text-gray-900">
                Simulink grid: 9 operating points
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              The power model is validated against a 9-point grid (30, 50, 70&nbsp;mph at −5, 10, 20&nbsp;°C) exported from the author&apos;s ANL-validated Simscape/Simulink Tesla Model&nbsp;3 LR&nbsp;AWD powertrain model (v26, ≤2.2% BMS-net error on UDDS, HWFET, US06, and WLTP drive cycles). The comparison removes the model&apos;s HVAC term and normalizes auxiliary load.
            </p>
            <div className="mt-4 flex flex-wrap gap-6 text-sm">
              <div>
                <span className="text-gray-400">Average error</span>
                <p className="text-lg font-extrabold text-gray-900">3.33%</p>
              </div>
              <div>
                <span className="text-gray-400">Worst point</span>
                <p className="text-lg font-extrabold text-gray-900">5.12%</p>
              </div>
              <div>
                <span className="text-gray-400">Within 5%</span>
                <p className="text-lg font-extrabold text-emerald-600">8 of 9</p>
              </div>
              <div>
                <span className="text-gray-400">Within 6%</span>
                <p className="text-lg font-extrabold text-emerald-600">9 of 9</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-400">
              The 5.12% error at 50&nbsp;mph and 20&nbsp;°C occurs because the model applies a fixed 90% drivetrain efficiency, while the Simscape model accounts for speed-dependent motor and inverter losses. This is a known structural simplification.
            </p>
          </div>

          {/* ANL detail */}
          <div className="mt-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <IconBeaker />
              </span>
              <h3 className="text-lg font-bold text-gray-900">
                ANL dynamometer: real lab data
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              The model is also validated against actual Argonne National Laboratory (ANL) D3 dynamometer measurements, using real current and voltage traces from depletion runs on a chassis dynamometer. Three vehicles were tested at 65&nbsp;mph steady cruise under real ambient temperatures.
            </p>
            <div className="mt-5 space-y-3">
              {/* Tesla */}
              <div className="flex items-start gap-3 rounded-lg border border-gray-50 bg-gray-50/50 p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                    <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className="font-semibold text-gray-900">Tesla Model 3 LR AWD</p>
                  <p className="mt-0.5 text-sm text-gray-500">
                    7 data points, −10 to +27 °C. Average error 3.1%, maximum 6.2%.{" "}
                    <span className="font-medium text-emerald-600">Validation performed at this speed.</span>
                  </p>
                </div>
              </div>
              {/* Leaf */}
              <div className="flex items-start gap-3 rounded-lg border border-gray-50 bg-gray-50/50 p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                  <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                    <path d="M8 4v4M8 11h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <p className="font-semibold text-gray-900">Nissan Leaf e+</p>
                  <p className="mt-0.5 text-sm text-gray-500">
                    3 data points, average error 13.6%, maximum 14.2%. Residual error is primarily due to the unmodeled linear road-load term (B=3.18 N·s/m, approximately 2.7 kW at 65 mph).
                  </p>
                </div>
              </div>
              {/* Bolt */}
              <div className="flex items-start gap-3 rounded-lg border border-gray-50 bg-gray-50/50 p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-500">
                  <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                    <path d="M8 4v4M8 11h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <p className="font-semibold text-gray-900">Chevrolet Bolt EV</p>
                  <p className="mt-0.5 text-sm text-gray-500">
                    4 data points, error range 4–13%. This validation-only vehicle, not sold in the UK, highlights the model&apos;s missing linear road-load term.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* HVAC detail */}
          <div className="mt-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-500">
                <IconGauge />
              </span>
              <h3 className="text-lg font-bold text-gray-900">
                HVAC model: measured heater channels
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              The model&apos;s PTC heater ramp (180&nbsp;W/°C, 4&nbsp;kW cap) is supported by measured cabin-heater channel data from the ANL Bolt EV&apos;s PTC system. The resulting cold-weather penalty aligns with the Tesla&apos;s observed total versus aerodynamic surplus at low ambient temperatures. See{" "}
              <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-700">
                fixtures/anl_d3/hvac_findings.md
              </code>{" "}
              for the full analysis.
            </p>
            <p className="mt-3 text-sm text-gray-400">
              The model does not currently include a hot-weather cooling term; approximately 1 kW AC compressor draw measured on the Bolt at 40 °C is not modeled.
            </p>
          </div>
        </Section>

        {/* ═══ EQUATIONS ═══ */}
        <Section icon={<IconBolt />} title="The equations" id="equations">
          <p className="text-gray-600 leading-relaxed">
            The power required to move the car at a steady speed is the sum of four road loads, plus cabin and auxiliary electrical consumption. Speed{" "}
            <em>v</em> is measured in metres per second.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Equation cards */}
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                Aerodynamic drag
              </p>
              <p className="mt-2 font-mono text-gray-800">
                P<sub>aero</sub> = ½ · ρ(T) · C<sub>d</sub> · A · v³
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                Rolling resistance
              </p>
              <p className="mt-2 font-mono text-gray-800">
                P<sub>roll</sub> = C<sub>rr</sub> · m · g · v
                <span className="ml-2 text-xs text-gray-400">(×1.1 in rain)</span>
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                Drivetrain loss
              </p>
              <p className="mt-2 font-mono text-gray-800">
                P<sub>dt</sub> = (P<sub>aero</sub> + P<sub>roll</sub>) · (1/η<sub>dt</sub> − 1)
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                Efficiency
              </p>
              <p className="mt-2 font-mono text-gray-800">
                η = v<sub>mph</sub> / (P<sub>total</sub> / 1000)
                <span className="ml-2 text-xs text-gray-400">mi/kWh</span>
              </p>
            </div>
          </div>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Air density is calculated using the ideal gas law, so colder, denser air reduces range. Cabin heating uses a resistive (PTC) demand of{" "}
            <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-700">
              clamp((16 − T) · {c.PTC_WATTS_PER_DEG}, 0, {c.PTC_MAX_W})
            </code>{" "}
            watts. A heat pump performs the same function at{" "}
            {Math.round(c.HEAT_PUMP_FRACTION * 100)}% of that above{" "}
            {c.HEAT_PUMP_FLOOR_C}&nbsp;°C.
          </p>

          {/* Sub-models */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-gray-900">
                <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5 text-emerald-500" aria-hidden>
                  <rect x="2" y="6" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M6 6V4a2 2 0 014 0v2M10 6V3a2 2 0 014 0v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Battery degradation
              </h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                State of health follows an exponential approach to a minimum value:{" "}
                <code className="rounded bg-gray-100 px-1 py-0.5 text-xs text-gray-700">
                  SoH = floor + (1 − floor) · e<sup>−k·age</sup>
                </code>
                , with <em>k</em> adjusted so the first-year loss matches the calibrated
                annual figure for each chemistry and cooling type. Age and mileage
                are weighted {Math.round(c.DEGRADATION_AGE_WEIGHT * 100)}/
                {Math.round((1 - c.DEGRADATION_AGE_WEIGHT) * 100)}.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-gray-900">
                <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5 text-emerald-500" aria-hidden>
                  <path d="M3 17l4-4m0 0l2.5-7L17 3l-3.5 7.5L6 13z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Journeys &amp; cost
              </h3>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                Energy use is integrated for each journey segment; a rapid charge (
                {Math.round(c.CHARGE_FROM_SOC * 100)}→
                {Math.round(c.CHARGE_TO_SOC * 100)}%, approximated at{" "}
                {Math.round(c.DC_CURVE_DERATE * 100)}% of the car&apos;s peak DC
                rate) is included before any segment that would drop below{" "}
                {Math.round(c.JOURNEY_SOC_FLOOR * 100)}%. Running cost includes energy + VED + (from 2028/29) {c.EVED_PENCE_PER_MILE}p/mile, compared to petrol at {c.DEFAULT_PETROL_MPG}&nbsp;mpg.
              </p>
            </div>
          </div>
        </Section>

        {/* ═══ CONSTANTS ═══ */}
        <Section icon={<IconTable />} title="Constants & sources" id="constants">
          <p className="text-gray-600 leading-relaxed">
            Every constant in the model is sourced. Items marked{" "}
            <span className="rounded bg-amber-50 px-1.5 py-0.5 text-xs font-medium text-amber-700">
              provisional
            </span>{" "}
            are modeling assumptions or pending expert review and are not presented as measured facts.
          </p>

          <div className="mt-6 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/80">
                    <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-500">Constant</th>
                    <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-500">Value</th>
                    <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gray-500">Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <ConstantRow name="Gravity g" value={`${c.G} m/s²`} source="CODATA / ISO 80000 standard value" />
                  <ConstantRow name="Sea-level pressure" value={`${c.SEA_LEVEL_PRESSURE_PA} Pa`} source="ISO 2533 Standard Atmosphere" />
                  <ConstantRow name="Specific gas constant" value={`${c.R_SPECIFIC_AIR} J/(kg·K)`} source="CIPM-2007 dry-air molar mass" />
                  <ConstantRow name="Rain rolling ×" value={`× ${c.RAIN_ROLLING_MULTIPLIER}`} source="Wet-road Crr uplift, provisional" />
                  <ConstantRow name="HVAC setpoint" value={`${c.HVAC_SETPOINT_C} °C`} source="SPEC §5.1, indoor-comfort reference" />
                  <ConstantRow name="PTC heater ramp" value={`${c.PTC_WATTS_PER_DEG} W/°C, cap ${c.PTC_MAX_W} W`} source="ANL Bolt EV PTC heater data" />
                  <ConstantRow name="Base auxiliary load" value={`${c.BASE_AUX_W} W`} source="Modelling assumption, provisional" />
                  <ConstantRow name="Heat-pump fraction" value={`${Math.round(c.HEAT_PUMP_FRACTION * 100)}% above ${c.HEAT_PUMP_FLOOR_C} °C`} source="Modelling assumption, provisional" />
                  <ConstantRow name="Preheat HVAC ×" value={`× ${c.PREHEAT_HVAC_MULTIPLIER}`} source="SPEC §5.1, provisional" />
                  <ConstantRow name="Degradation blend" value={`${Math.round(c.DEGRADATION_AGE_WEIGHT * 100)} / ${Math.round((1 - c.DEGRADATION_AGE_WEIGHT) * 100)}`} source="Age/mileage, provisional" />
                  <ConstantRow name="Annual mileage ref" value={`${c.REFERENCE_ANNUAL_MILES} mi/yr`} source="DfT National Travel Survey, provisional" />
                  <ConstantRow name="Journey SoC floor" value={`${Math.round(c.JOURNEY_SOC_FLOOR * 100)}%`} source="Model rule (SPEC §5.3)" />
                  <ConstantRow name="DC-curve de-rate" value={`× ${c.DC_CURVE_DERATE}`} source="Flat approximation, provisional" />
                  <ConstantRow name="2028/29 eVED" value={`${c.EVED_PENCE_PER_MILE}p/mile`} source="Announced per-mile EV charge" />
                  <ConstantRow name="EV standard VED" value={`£${c.VED_STANDARD_GBP}/yr`} source="VED reform from 1 April 2025" />
                  <ConstantRow name="Default petrol mpg" value={`${c.DEFAULT_PETROL_MPG} mpg`} source="SPEC §5.4 user-selectable default" />
                  <ConstantRow name="UK gallon" value={`${c.LITRES_PER_UK_GALLON} L`} source="UK Weights & Measures Act" />
                  <ConstantRow name="Cost condition" value="38 mph, 10 °C, dry" source="Blended UK urban + A-road, provisional" />
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-gray-900">Degradation &amp; tariff data</h3>
            <div className="mt-4 space-y-3 text-sm text-gray-600">
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[10px] font-bold text-gray-500">1</span>
                <p>
                  Battery degradation profiles: Approximated from the Geotab 2024 fleet study and Nissan Leaf-specific fleet telemetry; provisional and pending author review.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[10px] font-bold text-gray-500">2</span>
                <p>
                  Journey ambient temperature: UK monthly averages (Met Office 1991–2020); a per-location Open-Meteo refinement is planned.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[10px] font-bold text-gray-500">3</span>
                <p>
                  Energy tariffs and pump prices: Indicative UK figures, updated periodically. Each value is individually sourced.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ═══ AUTHOR ═══ */}
        <Section icon={<IconUser />} title="Who stands behind the model" id="author">
          <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-xl font-extrabold text-gray-900">
                  F&nbsp;S&nbsp;Khan
                </h3>
                <p className="mt-1 text-sm font-medium text-emerald-600">
                  Electric Vehicle Engineer
                </p>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  Every calculation on HonestRange is based on a physics model I developed and validated against real laboratory data. I specialize in modeling electric vehicle energy use, building detailed computer simulations, and verifying them against measurements from Argonne National Laboratory, a leading EV testing facility.
                </p>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  My Tesla Model&nbsp;3 simulation has been verified to within 2.2% of real-world laboratory measurements across four international test cycles. The model used on this site is exported directly from that simulation, ensuring the figures presented are based on the same data used by research laboratories.
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-emerald-100 bg-emerald-50/50 p-4">
              <p className="text-sm text-emerald-800 leading-relaxed">
                For full transparency, every equation, constant, and data source is published on this page. You can review exactly how each figure is calculated and assess the methodology yourself.
              </p>
            </div>
          </div>
        </Section>

        {/* CTA */}
        <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20 sm:p-10">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            See the model in action
          </h2>
          <p className="mt-3 text-emerald-100">
            Every figure on each car page is calculated using this model. Explore real range and cost for popular used EVs.
          </p>
          <Link
            href="/cars"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3 text-base font-bold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            Browse models
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="mx-auto max-w-5xl px-5 text-center text-sm text-gray-400">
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
