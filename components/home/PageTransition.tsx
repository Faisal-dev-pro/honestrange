"use client";

// Whole-page mount fade (design-system/MASTER.md §Motion). AnimatePresence is here
// so the entrance is declarative and future route-level exits have a home; the
// visible effect is the 0.8s opacity rise on first mount.
//
// Reduced motion renders at full opacity immediately — no fade.

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        // hr-fadeup → forced visible by the <noscript> rule in app/layout.tsx, so a
        // no-JS load is never stranded. The page's dark background lives OUTSIDE
        // this wrapper (see app/page.tsx), so even a stalled fade shows the brand
        // surface, never a washed-out white page.
        className="hr-fadeup"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduced ? { duration: 0 } : { duration: 0.8, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
