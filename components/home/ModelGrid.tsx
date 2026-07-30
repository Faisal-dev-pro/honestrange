"use client";

// v5 model cards with visual car placeholder headers.
// Each make gets a branded gradient + EV silhouette.
// image_url on FeaturedCar for future real photos.
//
// Every figure is computed upstream by the physics engine (CLAUDE.md rule 1).

import Link from "next/link";
import Image from "next/image";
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
  image_url?: string;
}

// Brand gradient map - each make gets a distinct colour pair
const BRAND_GRADIENTS: Record<string, string> = {
  Tesla: "from-red-500/90 to-red-700/90",
  BMW: "from-blue-500/90 to-blue-700/90",
  Nissan: "from-gray-500/90 to-gray-700/90",
  Renault: "from-amber-500/90 to-amber-700/90",
  Kia: "from-rose-500/90 to-rose-700/90",
  Hyundai: "from-sky-500/90 to-sky-700/90",
  MG: "from-orange-500/90 to-orange-700/90",
  Volkswagen: "from-indigo-500/90 to-indigo-700/90",
  VW: "from-indigo-500/90 to-indigo-700/90",
  Peugeot: "from-blue-600/90 to-blue-800/90",
  Vauxhall: "from-red-600/90 to-red-800/90",
};

const FALLBACK_GRADIENT = "from-emerald-500/90 to-emerald-700/90";

function CarSilhouette() {
  return (
    <svg
      viewBox="0 0 200 80"
      fill="none"
      className="absolute bottom-2 right-4 h-16 w-32 opacity-20"
      aria-hidden
    >
      {/* Simplified EV hatchback silhouette */}
      <path
        d="M20 55 C20 55 28 25 55 22 C70 20 90 18 120 18 C145 18 160 22 168 28 C176 34 182 42 185 50 L190 55 L190 60 L180 60 C180 52 172 46 164 46 C156 46 148 52 148 60 L62 60 C62 52 54 46 46 46 C38 46 30 52 30 60 L15 60 L15 55 Z"
        fill="white"
      />
      {/* Front wheel */}
      <circle cx="46" cy="60" r="10" fill="white" />
      <circle cx="46" cy="60" r="5" fill="currentColor" opacity="0.3" />
      {/* Rear wheel */}
      <circle cx="164" cy="60" r="10" fill="white" />
      <circle cx="164" cy="60" r="5" fill="currentColor" opacity="0.3" />
      {/* Windows */}
      <path
        d="M58 25 C70 23 90 21 115 21 C135 21 150 23 158 27 L155 40 L55 40 Z"
        fill="white"
        opacity="0.3"
      />
    </svg>
  );
}

export function ModelGrid({ cars }: { cars: FeaturedCar[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className="mt-10">
      <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
        {cars.map((c, i) => {
          const rangePct = Math.min(100, (c.winter_range_mi / 250) * 100);
          const gradient =
            BRAND_GRADIENTS[c.make] || FALLBACK_GRADIENT;

          return (
            <motion.div
              key={c.slug}
              className="min-w-[280px] snap-start lg:min-w-0"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={
                reduced || inView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 80,
                      damping: 18,
                      delay: i * 0.07,
                    }
              }
            >
              <Link
                href={`/cars/${c.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-200 hover:shadow-md hover:ring-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                {/* Car image or branded placeholder */}
                <div
                  className={`relative h-40 overflow-hidden bg-gradient-to-br ${gradient}`}
                >
                  {c.image_url ? (
                    <Image
                      src={c.image_url}
                      alt={`${c.year_from} ${c.make} ${c.model}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 280px, 33vw"
                    />
                  ) : (
                    <>
                      <CarSilhouette />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl font-extrabold text-white/30">
                          {c.make}
                        </span>
                      </div>
                    </>
                  )}
                  {/* Year badge overlay */}
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-gray-700 backdrop-blur-sm">
                    {c.year_from}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  {/* Make & model */}
                  <p className="text-sm font-medium text-gray-500">{c.make}</p>
                  <p className="mt-0.5 text-lg font-bold tracking-tight text-gray-900">
                    {c.model}
                  </p>
                  <p className="text-xs text-gray-400">{c.variant}</p>

                  {/* Range bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold uppercase tracking-wider text-gray-400">
                        Winter range
                      </span>
                      <span className="font-bold text-gray-900">
                        {miles(c.winter_range_mi)}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500"
                        style={{ width: `${rangePct}%` }}
                      />
                    </div>
                  </div>

                  {/* Cost + arrow */}
                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                        Monthly
                      </p>
                      <p className="text-xl font-extrabold tabular-nums text-emerald-600">
                        {gbp2(c.monthly_cost_gbp)}
                        <span className="text-xs font-medium text-gray-400">/mo</span>
                      </p>
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-400 transition-colors duration-150 group-hover:bg-emerald-50 group-hover:text-emerald-600">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M6 4L10 8L6 12"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
