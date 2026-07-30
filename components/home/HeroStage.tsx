"use client";

// Hero configurator stage (design-system/MASTER.md §Pattern), driven by framer-motion.
//
// The car is the navigation: each zone reveals the equation the engine actually runs
// and the constants it actually uses (imported, never transcribed — see zones.ts).
//
// Depth comes from three mouse-parallax layers (aurora 0.5×, particles 0.8×, car 1×),
// the car breathes (float + per-zone glow + running energy flows), and the explode
// view springs each part out and back. All transform/opacity only; every effect is
// gated on prefers-reduced-motion via useReducedMotion, and the data panels stay
// fully reachable with no motion at all.

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ACCENT, ZONES, type Zone, type ZoneKey } from "./zones";

const VIEW_W = 900;
const VIEW_H = 380;

/** Peak parallax travel of the fastest (1×) layer, px. */
const PARALLAX_AMP = 60;

const ZONE_BY_KEY = Object.fromEntries(ZONES.map((z) => [z.key, z])) as Record<
  ZoneKey,
  Zone
>;

/* ------------------------------------------------------------------ particles */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
}

/** Drifting energy motes. Cheap: one arc pass, no shadows. */
function ParticleField({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reduced) return; // reduced-motion: never start the loop
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function seed() {
      const target = Math.round((w * h) / 26000);
      const count = Math.max(24, Math.min(90, target));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -0.06 - Math.random() * 0.16,
        r: 0.6 + Math.random() * 1.6,
        a: 0.15 + Math.random() * 0.45,
      }));
    }

    function resize() {
      const el = ref.current;
      if (!el || !ctx) return;
      const rect = el.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function frame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -4) {
          p.y = h + 4;
          p.x = Math.random() * w;
        }
        if (p.x < -4) p.x = w + 4;
        if (p.x > w + 4) p.x = -4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(20, 224, 160, ${p.a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    frame();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [reduced]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/* ---------------------------------------------------------------- data panel */

function DataPanel({ zone }: { zone: Zone | null }) {
  if (!zone) {
    return (
      <div className="flex h-full flex-col justify-center rounded-2xl border border-hr-border/70 bg-hr-surface/50 p-6 backdrop-blur-md">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-hr-dim">
          The model, opened up
        </p>
        <p className="mt-3 text-lg leading-relaxed text-hr-text">
          Six things decide what your range actually is. Hover any one of them —
          you&apos;ll get the equation we run and the constants we run it with.
        </p>
        <p className="mt-4 text-sm text-hr-dim">
          No hover? Tab through them. Every panel is keyboard-reachable.
        </p>
      </div>
    );
  }

  const accent = ACCENT[zone.accent];

  return (
    <div
      className={`flex h-full flex-col rounded-2xl border bg-hr-surface/60 p-6 backdrop-blur-md transition-colors duration-200 ${accent.ring}`}
    >
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${accent.dot}`} aria-hidden />
        <p
          className={`text-sm font-semibold uppercase tracking-[0.14em] ${accent.text}`}
        >
          {zone.label}
        </p>
      </div>

      <p className="mt-3 text-[15px] leading-relaxed text-hr-text">{zone.claim}</p>

      {zone.equation ? (
        <p className="mt-4 overflow-x-auto rounded-lg border border-hr-border/60 bg-hr-void/60 px-3 py-2.5 font-mono text-[13px] tabular-nums text-hr-text">
          {zone.equation}
        </p>
      ) : (
        <p className="mt-4 rounded-lg border border-hr-dim/30 bg-hr-void/60 px-3 py-2.5 text-[13px] leading-relaxed text-hr-dim">
          {zone.notModelled}
        </p>
      )}

      <dl className="mt-4 space-y-2.5">
        {zone.constants.map((c) => (
          <div key={c.symbol} className="flex gap-3 text-[13px]">
            <dt className="w-[86px] shrink-0 font-mono text-hr-dim">{c.symbol}</dt>
            <dd className="min-w-0 flex-1">
              <span className="font-mono tabular-nums text-hr-text">{c.value}</span>
              <span className="ml-2 text-hr-dim">
                {c.note}
                {c.provisional ? (
                  <span className="ml-1.5 rounded bg-hr-amber/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-hr-amber">
                    provisional
                  </span>
                ) : null}
              </span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <code className="truncate text-[11px] text-hr-dim">{zone.source}</code>
        <Link
          href="/methodology"
          className="shrink-0 rounded-md text-xs font-medium text-hr-energy underline decoration-hr-energy/40 underline-offset-4 transition-colors hover:decoration-hr-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
        >
          How do we know?
        </Link>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- car */

/** Generic premium saloon profile. Deliberately not any manufacturer's trade
 *  dress — the footer claims no manufacturer affiliations (MASTER.md §Content). */
function CarSvg({
  active,
  exploded,
  reduced,
  onZone,
}: {
  active: ZoneKey | null;
  exploded: boolean;
  reduced: boolean;
  onZone: (k: ZoneKey | null) => void;
}) {
  const dim = (k: ZoneKey) => (active && active !== k ? 0.28 : 1);

  // Spring per the brief: parts bounce slightly on separate/reassemble.
  const partTransition = reduced
    ? { duration: 0 }
    : ({ type: "spring", stiffness: 120, damping: 14 } as const);

  // Explode offset for a part, in SVG units → framer animate target.
  const off = (k: ZoneKey) => ({
    x: exploded ? ZONE_BY_KEY[k].explode.x : 0,
    y: exploded ? ZONE_BY_KEY[k].explode.y : 0,
  });

  // Continuous energy flow: dashes march along the path forever.
  const flowAnim = reduced ? undefined : { strokeDashoffset: [0, -40] };
  const flowTransition = reduced
    ? undefined
    : ({ duration: 1.6, repeat: Infinity, ease: "linear" } as const);

  const fadeClass = "transition-opacity duration-200";

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="h-auto w-full overflow-visible"
      role="img"
      aria-label="Cutaway diagram of a saloon car showing where its energy goes"
    >
      <defs>
        <linearGradient id="hr-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2A44" />
          <stop offset="100%" stopColor="#0B1220" />
        </linearGradient>
        <linearGradient id="hr-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A3F63" />
          <stop offset="100%" stopColor="#16233A" />
        </linearGradient>
        <radialGradient id="hr-floor" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#0F6E56" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#0F6E56" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ground bloom — SPEC §9 brand teal, kept as the floor tone */}
      <ellipse cx="460" cy="336" rx="330" ry="26" fill="url(#hr-floor)" />

      {/* ---- Aero: airflow over the nose ---- */}
      <motion.g
        className={fadeClass}
        animate={{ ...off("aero"), opacity: dim("aero") }}
        transition={partTransition}
      >
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M ${40 + i * 6} ${150 + i * 26} q 90 ${-14 - i * 6} 168 ${-34 - i * 4}`}
            fill="none"
            stroke="#FB923C"
            strokeWidth={2}
            strokeLinecap="round"
            strokeDasharray="10 14"
            opacity={active === "aero" ? 0.95 : 0.4}
            className={reduced ? "" : "hr-flow"}
            style={{ animationDelay: `${i * 0.22}s` }}
          />
        ))}
      </motion.g>

      {/* ---- Body shell: the chassis the other parts separate from, so it
           never carries an explode offset ---- */}
      <g className={fadeClass} opacity={active ? 0.55 : 1}>
        <path
          d="M 150 292
             C 150 250, 178 232, 232 226
             L 318 222
             C 356 186, 404 166, 470 164
             L 566 164
             C 632 166, 682 186, 722 222
             L 762 230
             C 796 238, 806 258, 806 288
             L 806 300
             C 806 310, 798 316, 786 316
             L 170 316
             C 156 316, 150 308, 150 296
             Z"
          fill="url(#hr-body)"
          stroke={active === "battery" ? "#14E0A0" : "#1E2C44"}
          strokeWidth={active === "battery" ? 2 : 1.5}
          className="transition-[stroke] duration-200"
        />
        {/* Greenhouse */}
        <path
          d="M 344 220 C 378 190, 420 176, 472 175 L 562 175 C 616 177, 660 191, 694 220 Z"
          fill="url(#hr-glass)"
        />
        <path d="M 505 175 L 505 220" stroke="#0B1220" strokeWidth={3} opacity={0.7} />
      </g>

      {/* ---- Battery pack (floor) ---- */}
      <motion.g
        className={fadeClass}
        animate={{ ...off("battery"), opacity: dim("battery") }}
        transition={partTransition}
      >
        <rect
          x="300"
          y="272"
          width="330"
          height="26"
          rx="6"
          fill="#0C2A22"
          stroke="#14E0A0"
          strokeOpacity={active === "battery" ? 1 : 0.45}
          strokeWidth={active === "battery" ? 2 : 1.25}
          className="transition-all duration-200"
        />
        {Array.from({ length: 9 }, (_, i) => (
          <rect
            key={i}
            x={310 + i * 35}
            y="278"
            width="26"
            height="14"
            rx="2"
            fill="#14E0A0"
            opacity={active === "battery" ? 0.85 : 0.4}
            className={reduced ? "" : "hr-cell"}
            style={{ animationDelay: `${i * 0.11}s` }}
          />
        ))}
      </motion.g>

      {/* ---- Cabin heating ---- */}
      <motion.g
        className={fadeClass}
        animate={{ ...off("cabin"), opacity: dim("cabin") }}
        transition={partTransition}
      >
        <rect
          x="392"
          y="196"
          width="58"
          height="22"
          rx="4"
          fill="#3A2A08"
          stroke="#FBBF24"
          strokeOpacity={active === "cabin" ? 1 : 0.5}
          strokeWidth={active === "cabin" ? 2 : 1.25}
          className="transition-all duration-200"
        />
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M ${404 + i * 17} 194 q 5 -12, 0 -22`}
            fill="none"
            stroke="#FBBF24"
            strokeWidth={2}
            strokeLinecap="round"
            opacity={active === "cabin" ? 0.9 : 0.45}
            className={reduced ? "" : "hr-heat"}
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </motion.g>

      {/* ---- Motor ---- */}
      <motion.g
        className={fadeClass}
        animate={{ ...off("motor"), opacity: dim("motor") }}
        transition={partTransition}
      >
        <circle
          cx="620"
          cy="250"
          r="26"
          fill="#0C2A22"
          stroke="#14E0A0"
          strokeOpacity={active === "motor" ? 1 : 0.5}
          strokeWidth={active === "motor" ? 2 : 1.25}
          className="transition-all duration-200"
        />
        <g
          className={reduced ? "" : "hr-spin"}
          style={{ transformOrigin: "620px 250px" }}
        >
          {[0, 60, 120].map((deg) => (
            <line
              key={deg}
              x1={620 - 15 * Math.cos((deg * Math.PI) / 180)}
              y1={250 - 15 * Math.sin((deg * Math.PI) / 180)}
              x2={620 + 15 * Math.cos((deg * Math.PI) / 180)}
              y2={250 + 15 * Math.sin((deg * Math.PI) / 180)}
              stroke="#14E0A0"
              strokeWidth={2.5}
              strokeLinecap="round"
              opacity={0.8}
            />
          ))}
        </g>
      </motion.g>

      {/* ---- Energy flows: continuous dashes, fade out when exploded ---- */}
      <motion.g animate={{ opacity: exploded ? 0 : 1 }} transition={{ duration: 0.3 }}>
        {/* battery → motor (green) */}
        <motion.path
          d="M 630 285 C 660 285, 620 268, 620 262"
          fill="none"
          stroke="#14E0A0"
          strokeWidth={2.5}
          strokeLinecap="round"
          style={{
            strokeDasharray: "8 12",
            opacity:
              active === null || active === "battery" || active === "motor"
                ? 0.9
                : 0.25,
          }}
          animate={flowAnim}
          transition={flowTransition}
        />
        {/* motor → wheels (green) */}
        <motion.path
          d="M 620 276 L 620 296 L 655 296"
          fill="none"
          stroke="#14E0A0"
          strokeWidth={2.5}
          strokeLinecap="round"
          style={{
            strokeDasharray: "8 12",
            opacity:
              active === null || active === "motor" || active === "tyres"
                ? 0.9
                : 0.25,
          }}
          animate={flowAnim}
          transition={flowTransition ? { ...flowTransition, delay: 0.35 } : undefined}
        />
        {/* battery → cabin (amber) */}
        <motion.path
          d="M 420 272 L 420 218"
          fill="none"
          stroke="#FBBF24"
          strokeWidth={2.5}
          strokeLinecap="round"
          style={{
            strokeDasharray: "8 12",
            opacity:
              active === null || active === "battery" || active === "cabin"
                ? 0.9
                : 0.25,
          }}
          animate={flowAnim}
          transition={flowTransition ? { ...flowTransition, delay: 0.6 } : undefined}
        />
      </motion.g>

      {/* ---- Wheels ---- */}
      <motion.g
        className={fadeClass}
        animate={{ ...off("tyres"), opacity: dim("tyres") }}
        transition={partTransition}
      >
        <circle
          cx="290"
          cy="302"
          r="40"
          fill="#0B1220"
          stroke={active === "tyres" ? "#FB923C" : "#1E2C44"}
          strokeWidth={active === "tyres" ? 3 : 2}
          className="transition-all duration-200"
        />
        <circle cx="290" cy="302" r="17" fill="#16233A" />
      </motion.g>
      <motion.g
        className={fadeClass}
        animate={{ ...off("regen"), opacity: dim("regen") }}
        transition={partTransition}
      >
        <circle
          cx="655"
          cy="302"
          r="40"
          fill="#0B1220"
          stroke={active === "regen" ? "#93A4BC" : "#1E2C44"}
          strokeWidth={active === "regen" ? 3 : 2}
          strokeDasharray={active === "regen" ? "6 6" : undefined}
          className="transition-all duration-200"
        />
        <circle cx="655" cy="302" r="17" fill="#16233A" />
      </motion.g>

      {/* ---- Hotspots: each breathes continuously and springs with its part ---- */}
      {ZONES.map((z) => {
        const a = ACCENT[z.accent];
        const on = active === z.key;
        return (
          <motion.g
            key={z.key}
            animate={off(z.key)}
            transition={partTransition}
          >
            {/* breathing glow (opacity 0.2 → 0.5, 3s loop) */}
            <motion.circle
              cx={z.x}
              cy={z.y}
              r={13}
              fill="none"
              stroke={a.stroke}
              strokeWidth={1.5}
              animate={reduced ? { opacity: 0.35 } : { opacity: [0.2, 0.5, 0.2] }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }
            />
            {/* hit area */}
            <circle
              cx={z.x}
              cy={z.y}
              r={22}
              fill="transparent"
              stroke={on ? a.stroke : "rgba(230,237,246,0.35)"}
              strokeWidth={on ? 2 : 1}
              className="cursor-pointer transition-all duration-200"
              tabIndex={0}
              role="button"
              aria-label={`${z.label} — show the physics`}
              aria-pressed={on}
              onMouseEnter={() => onZone(z.key)}
              onMouseLeave={() => onZone(null)}
              onFocus={() => onZone(z.key)}
              onBlur={() => onZone(null)}
              onClick={() => onZone(on ? null : z.key)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onZone(on ? null : z.key);
                }
              }}
            />
            {/* centre dot */}
            <circle
              cx={z.x}
              cy={z.y}
              r={on ? 6 : 4}
              fill={a.stroke}
              className="pointer-events-none transition-all duration-200"
            />
          </motion.g>
        );
      })}
    </svg>
  );
}

/* -------------------------------------------------------------------- stage */

export function HeroStage() {
  const [active, setActive] = useState<ZoneKey | null>(null);
  const [exploded, setExploded] = useState(false);
  const reduced = !!useReducedMotion();

  // Pointer parallax: one pair of motion values, springed, then scaled per layer
  // for depth (aurora 0.5×, particles 0.8×, car 1× + a little rotateY).
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const sx = useSpring(mvX, { stiffness: 100, damping: 20 });
  const sy = useSpring(mvY, { stiffness: 100, damping: 20 });

  const auroraAX = useTransform(sx, (v) => v * 0.5);
  const auroraAY = useTransform(sy, (v) => v * 0.5);
  const auroraBX = useTransform(sx, (v) => v * -0.5);
  const auroraBY = useTransform(sy, (v) => v * -0.5);
  const particleX = useTransform(sx, (v) => v * 0.8);
  const particleY = useTransform(sy, (v) => v * 0.8);
  const carRotateY = useTransform(sx, (v) => (v / PARALLAX_AMP) * 8);

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2; // -1 … 1
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    mvX.set(nx * PARALLAX_AMP);
    mvY.set(ny * PARALLAX_AMP);
  }
  function onPointerLeave() {
    mvX.set(0);
    mvY.set(0);
  }

  const zone = active ? (ZONES.find((z) => z.key === active) ?? null) : null;
  const onZone = useCallback((k: ZoneKey | null) => setActive(k), []);

  return (
    <section
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative isolate overflow-hidden bg-hr-void"
    >
      {/* Aurora layer (0.5×). Centring lives on the wrapper so framer's transform
          on the motion child doesn't fight a Tailwind translate. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2"
      >
        <motion.div
          className="h-[620px] w-[900px] rounded-full opacity-60 will-change-transform"
          style={{
            x: auroraAX,
            y: auroraAY,
            background:
              "radial-gradient(closest-side, rgba(20,224,160,0.22), rgba(20,224,160,0) 70%)",
          }}
        />
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-56 right-0">
        <motion.div
          className="h-[560px] w-[760px] rounded-full opacity-50 will-change-transform"
          style={{
            x: auroraBX,
            y: auroraBY,
            background:
              "radial-gradient(closest-side, rgba(15,110,86,0.35), rgba(15,110,86,0) 70%)",
          }}
        />
      </div>

      {/* Particle layer (0.8×) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-16 will-change-transform"
        style={{ x: particleX, y: particleY }}
      >
        <ParticleField reduced={reduced} />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-16 sm:pt-20">
        {/* Headline */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-hr-energy">
            HonestRange
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.12] text-hr-text sm:text-5xl lg:text-6xl">
            The range on the advert is a lab number.
            <span className="block text-hr-energy">
              We compute what it does in February.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-hr-dim">
            Every figure on this site is computed by a physics model you can read —
            not copied from a brochure. We&apos;ll tell you an EV is wrong for you
            when the numbers say so.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/cars"
              className="rounded-lg bg-hr-energy px-6 py-3 font-medium text-hr-void transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void active:scale-[0.98]"
            >
              Browse models
            </Link>
            <Link
              href="/ask"
              className="rounded-lg border border-hr-border bg-hr-surface/60 px-6 py-3 font-medium text-hr-text backdrop-blur transition-colors duration-200 hover:border-hr-energy/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
            >
              Ask the advisor
            </Link>
          </div>
        </div>

        {/* Configurator */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[1.55fr_1fr]">
          <div className="relative">
            <div
              style={{ perspective: "1400px" }}
              className="rounded-2xl border border-hr-border/60 bg-hr-surface/30 p-4 backdrop-blur-sm sm:p-6"
            >
              {/* Car layer (1× parallax + rotateY) */}
              <motion.div
                className="will-change-transform"
                style={{
                  x: sx,
                  y: sy,
                  rotateY: carRotateY,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Gentle float, ±6px on a 4s loop */}
                <motion.div
                  animate={reduced ? undefined : { y: [-6, 6, -6] }}
                  transition={
                    reduced
                      ? undefined
                      : { duration: 4, repeat: Infinity, ease: "easeInOut" }
                  }
                >
                  <CarSvg
                    active={active}
                    exploded={exploded}
                    reduced={reduced}
                    onZone={onZone}
                  />
                </motion.div>
              </motion.div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setExploded((v) => !v)}
                aria-pressed={exploded}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-hr-border bg-hr-surface/60 px-4 py-2.5 text-sm font-medium text-hr-text backdrop-blur transition-colors duration-200 hover:border-hr-energy/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
                    exploded ? "bg-hr-energy" : "bg-hr-dim"
                  }`}
                  aria-hidden
                />
                {exploded ? "Assemble" : "Explode view"}
              </button>
              <p className="text-xs text-hr-dim">
                Six components. Six equations. Nothing hidden.
              </p>
            </div>
          </div>

          {/* Panel — announced politely so it isn't a hover-only affordance */}
          <div aria-live="polite" className="min-h-[340px]">
            <DataPanel zone={zone} />
          </div>
        </div>
      </div>
    </section>
  );
}
