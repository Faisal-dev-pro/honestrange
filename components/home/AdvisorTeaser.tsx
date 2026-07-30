"use client";

// Light-theme advisor entry. Clean input with focus ring.
// CLAUDE.md rule 2 lives on the other side of this link.

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdvisorTeaser({ chips }: { chips: string[] }) {
  const router = useRouter();
  const [value, setValue] = useState("");

  function go(text: string) {
    const q = text.trim();
    router.push(q ? `/ask?q=${encodeURIComponent(q)}` : "/ask");
  }

  return (
    <div className="mx-auto max-w-xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go(value);
        }}
        className="flex items-center gap-2 rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-gray-200 transition-all duration-200 focus-within:ring-2 focus-within:ring-emerald-500"
      >
        <label htmlFor="advisor-teaser" className="sr-only">
          Describe your driving, budget and charging
        </label>
        <input
          id="advisor-teaser"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="School run, 40 mi motorway Fridays, no driveway..."
          className="min-h-[48px] w-full bg-transparent px-4 text-[15px] text-gray-900 placeholder:text-gray-400 focus:outline-none"
        />
        <button
          type="submit"
          className="min-h-[48px] shrink-0 rounded-xl bg-emerald-600 px-6 text-sm font-bold text-white transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          Ask
        </button>
      </form>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {chips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => go(chip)}
            className="rounded-full bg-white px-4 py-2.5 text-[13px] font-medium text-gray-500 shadow-sm ring-1 ring-gray-200 transition-all duration-150 hover:bg-gray-50 hover:text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
