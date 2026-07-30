"use client";

// Featured model grid. Cards stagger in (100ms apart) on scroll and lift on hover.
//
// Every figure here is computed upstream by the physics engine and passed in as
// props (CLAUDE.md rule 1) — this component only presents them.

import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { gbp2, miles } from "@/lib/format";

export interface FeaturedCar {
  slug: string;
  make: string;
  model: string;
  variant: string;
  year_from: number;
  winter_range_mi: number;
  monthly_cost_gbp: number;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
} as const;

export function ModelGrid({ cars }: { cars: FeaturedCar[] }) {
  const ref = useRef<HTMLUListElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();

  return (
    <motion.ul
      ref={ref}
      className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      variants={reduced ? undefined : container}
      initial={reduced ? false : "hidden"}
      animate={reduced ? undefined : inView ? "show" : "hidden"}
    >
      {cars.map((c) => (
        <motion.li
          key={c.slug}
          className="hr-fadeup list-none"
          variants={reduced ? undefined : item}
        >
          <motion.div
            className="h-full"
            whileHover={reduced ? undefined : { scale: 1.03, y: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Link
              href={`/cars/${c.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hr-border/70 bg-hr-surface/50 p-5 backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-hr-energy/60 hover:shadow-[0_0_50px_-12px_rgba(20,224,160,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-hr-energy/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <p className="text-xs uppercase tracking-[0.14em] text-hr-dim">
                {c.year_from} {c.make}
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-hr-text">
                {c.model}
              </p>
              <p className="text-xs text-hr-dim">{c.variant}</p>

              <dl className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-xs text-hr-dim">Winter range</dt>
                  <dd className="mt-0.5 font-display text-2xl font-bold tabular-nums text-hr-text">
                    {miles(c.winter_range_mi)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-hr-dim">Running cost</dt>
                  <dd className="mt-0.5 font-display text-2xl font-bold tabular-nums text-hr-energy">
                    {gbp2(c.monthly_cost_gbp)}
                    <span className="text-xs font-normal text-hr-dim">/mo</span>
                  </dd>
                </div>
              </dl>
            </Link>
          </motion.div>
        </motion.li>
      ))}
    </motion.ul>
  );
}
