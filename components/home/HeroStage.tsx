"use client";

// v5 hero: Light theme. Subtle gradient background, centred headline,
// trust indicators, category pills, and a featured stat strip.
// Clean and confident - the data speaks.
//
// Stats are engine-computed (CLAUDE.md rule 1).

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const SPRING = { type: "spring", stiffness: 80, damping: 18 } as const;

export interface HeroStat {
  label: string;
  value: string;
  unit: string;
  note: string;
}

const CATEGORIES = [
  { label: "All EVs", href: "/cars" },
  { label: "Under £200/mo", href: "/cars?cost=200" },
  { label: "150+ mi range", href: "/cars?range=150" },
  { label: "Family size", href: "/cars?type=family" },
  { label: "City cars", href: "/cars?type=city" },
] as const;

export function HeroStage({ stats }: { stats: HeroStat[] }) {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/80 via-white to-white pt-28 sm:pt-32">
      {/* Decorative gradient shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(16,185,129,0.2), transparent 70%)",
          }}
        />
        <div
          className="absolute -left-20 top-40 h-[300px] w-[300px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(59,130,246,0.15), transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 pb-16">
        {/* Centre-aligned headline */}
        <motion.div
          className="text-center"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { ...SPRING, delay: 0.1 }}
        >
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl lg:text-[3.5rem]">
            Accurate winter range and running costs for{" "}
            <span className="text-emerald-600">used electric vehicles in the UK</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-gray-500">
            All figures are calculated using a physics-based model rather than
            manufacturer brochures. Results are degradation-adjusted and the methodology is fully transparent.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/cars"
              className="rounded-xl bg-emerald-600 px-8 py-3.5 text-[15px] font-bold text-white shadow-md shadow-emerald-600/20 transition-all duration-150 hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              Browse all models
            </Link>
            <Link
              href="/ask"
              className="rounded-xl border border-gray-200 bg-white px-8 py-3.5 text-[15px] font-semibold text-gray-700 shadow-sm transition-all duration-150 hover:border-gray-300 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              Ask the advisor
            </Link>
          </div>

          {/* Trust indicator */}
          <p className="mt-6 text-sm text-gray-400">
            Developed by a battery electric vehicle powertrain researcher.{" "}
            <Link href="/methodology" className="text-emerald-600 underline decoration-emerald-600/30 underline-offset-2 transition-colors hover:text-emerald-700">
              Access the complete methodology
            </Link>
          </p>
        </motion.div>

        {/* Category pills */}
        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { ...SPRING, delay: 0.2 }}
        >
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.label}
              href={cat.href}
              className={`rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
                i === 0
                  ? "bg-emerald-600 text-white shadow-sm hover:bg-emerald-700"
                  : "bg-white text-gray-600 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </motion.div>

        {/* Stat strip */}
        <motion.div
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { ...SPRING, delay: 0.3 }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                {s.label}
              </p>
              <p className="mt-2 text-3xl font-extrabold tabular-nums tracking-tight text-gray-900">
                {s.value}
                {s.unit && (
                  <span className="ml-1 text-sm font-medium text-gray-400">
                    {s.unit}
                  </span>
                )}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-gray-400">
                {s.note}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
