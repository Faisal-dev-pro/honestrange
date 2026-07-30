"use client";

// Advisor entry point. This is a doorway, not the advisor: it hands the text to
// /ask, which owns the conversation, the gating and the number guard. Nothing here
// answers anything — CLAUDE.md rule 2 lives on the other side of this link.
//
// The border carries a slow pulsing glow to read as "alive / type here"; it stops
// under prefers-reduced-motion.

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const GLOW_LOW = "0 0 0 2px rgba(20,224,160,0.10)";
const GLOW_HIGH = "0 0 20px 4px rgba(20,224,160,0.15)";

export function AdvisorTeaser({ chips }: { chips: string[] }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const reduced = useReducedMotion();

  function go(text: string) {
    const q = text.trim();
    router.push(q ? `/ask?q=${encodeURIComponent(q)}` : "/ask");
  }

  return (
    <div>
      <motion.form
        onSubmit={(e) => {
          e.preventDefault();
          go(value);
        }}
        className="group flex items-center gap-2 rounded-xl border border-hr-border bg-hr-surface/60 p-2 backdrop-blur focus-within:border-hr-energy/60"
        animate={
          reduced ? { boxShadow: GLOW_LOW } : { boxShadow: [GLOW_LOW, GLOW_HIGH, GLOW_LOW] }
        }
        transition={
          reduced
            ? { duration: 0 }
            : { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <label htmlFor="advisor-teaser" className="sr-only">
          Describe your driving, budget and charging
        </label>
        <input
          id="advisor-teaser"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="School run, 40 miles of motorway on Fridays, no driveway…"
          className="min-h-[44px] w-full bg-transparent px-3 text-[15px] text-hr-text placeholder:text-hr-dim/70 focus:outline-none"
        />
        <button
          type="submit"
          className="min-h-[44px] shrink-0 rounded-lg bg-hr-energy px-5 text-sm font-semibold text-hr-void transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void active:scale-[0.98]"
        >
          Ask
        </button>
      </motion.form>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {chips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => go(chip)}
            className="min-h-[44px] rounded-full border border-hr-border bg-hr-surface/40 px-4 text-sm text-hr-dim transition-colors duration-200 hover:border-hr-energy/50 hover:text-hr-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
