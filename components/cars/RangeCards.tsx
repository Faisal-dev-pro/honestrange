import type { RangeCard } from "@/lib/cars/derive";
import { miles, pct } from "@/lib/format";

// Presentational: shows the mild/winter/motorway range cards plus a state-of-
// health card. Every number arrives pre-computed by the engine (see derive.ts).

export function RangeCards({
  cards,
  soh,
}: {
  cards: RangeCard[];
  soh: number;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {cards.map((c) => (
        <div
          key={c.key}
          className={`rounded-lg border p-4 ${
            c.key === "winter"
              ? "border-caveat/40 bg-caveat/5"
              : "border-gray-200 bg-white"
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            {c.label}
          </p>
          <p className="mt-1 font-display text-3xl font-bold text-gray-900">
            {miles(c.miles)}
          </p>
          <p className="mt-1 text-xs text-gray-500">{c.description}</p>
        </div>
      ))}

      <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
          Battery health
        </p>
        <p className="mt-1 font-display text-3xl font-bold text-primary">
          {pct(soh)}
        </p>
        <p className="mt-1 text-xs text-gray-500">
          state of health at your age &amp; mileage
        </p>
      </div>
    </div>
  );
}
