"use client";

// Scroll-reveal primitives (design-system/MASTER.md §Motion), on framer-motion +
// useInView with spring physics.
//
// Fail-open is non-negotiable on a site whose pitch is credibility: content must
// never be stranded invisible.
//   • `once: true` means a revealed element never re-hides, so a resize/re-measure
//     can't revert it.
//   • prefers-reduced-motion renders everything at its final state with no tween.
//   • For the pure no-JS case, `.hr-fadeup` is force-shown by a <noscript> style
//     in app/layout.tsx — framer's SSR `initial` opacity:0 can't hide content when
//     the script that would reveal it never runs.

import { Children, useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const SPRING = { type: "spring", stiffness: 100, damping: 20 } as const;
const VIEWPORT_MARGIN = "0px 0px -10% 0px";

/** Staggered container: each direct child fades up on scroll, offset by `stagger`. */
export function Reveal({
  children,
  className,
  stagger = 0.1,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: VIEWPORT_MARGIN });
  const reduced = useReducedMotion();
  const items = Children.toArray(children);

  return (
    <div ref={ref} className={className}>
      {items.map((child, i) => (
        <motion.div
          key={i}
          className="hr-fadeup"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={
            reduced || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
          }
          transition={reduced ? { duration: 0 } : { ...SPRING, delay: i * stagger }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

/** Single block fade-up — used to bring whole sections in on scroll. */
export function FadeUp({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: VIEWPORT_MARGIN });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={`hr-fadeup ${className ?? ""}`}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      animate={reduced || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={reduced ? { duration: 0 } : { ...SPRING, delay }}
    >
      {children}
    </motion.div>
  );
}
