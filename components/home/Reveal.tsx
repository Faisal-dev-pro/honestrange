"use client";

// Scroll-reveal primitives. Fail-open: content must never be stranded invisible.
//   - `once: true` means a revealed element never re-hides.
//   - prefers-reduced-motion renders at final state immediately.
//   - `.hr-fadeup` is force-shown by a <noscript> style in app/layout.tsx.

import { Children, useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const SPRING = { type: "spring", stiffness: 80, damping: 18 } as const;
const VIEWPORT_MARGIN = "0px 0px -8% 0px";

/** Staggered container: each direct child fades up on scroll. */
export function Reveal({
  children,
  className,
  stagger = 0.07,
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
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={
            reduced || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
          }
          transition={reduced ? { duration: 0 } : { ...SPRING, delay: i * stagger }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

/** Single block fade-up on scroll. */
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
      initial={reduced ? false : { opacity: 0, y: 20 }}
      animate={reduced || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={reduced ? { duration: 0 } : { ...SPRING, delay }}
    >
      {children}
    </motion.div>
  );
}
