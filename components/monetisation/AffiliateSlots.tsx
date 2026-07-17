"use client";

import { affiliates, type AffiliateSlot } from "@/lib/config/monetisation";

// Affiliate / referral slots for model pages (SPEC §10). Each renders a real
// outbound link with rel="sponsored" ONLY when its URL is configured; otherwise
// an honest "not yet available" placeholder (the battery-check programme, for
// instance, stays a placeholder until approved — SPEC §8/§10). Clicks are
// tracked via a fire-and-forget beacon, so the SEO link points straight at the
// affiliate (no tracking-redirect hop).

function track(slot: AffiliateSlot, car: string) {
  try {
    const body = JSON.stringify({ slot, car });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/track", body);
    } else {
      void fetch("/api/track", { method: "POST", body, keepalive: true });
    }
  } catch {
    /* tracking is best-effort — never block the click */
  }
}

function SlotCard({
  slot,
  car,
  title,
  blurb,
  cta,
  placeholder,
}: {
  slot: AffiliateSlot;
  car: string;
  title: string;
  blurb: string;
  cta: string;
  placeholder: string;
}) {
  const url = affiliates[slot];
  return (
    <div className="rounded-xl border border-gray-200 p-4">
      <p className="font-medium text-gray-900">{title}</p>
      <p className="mt-1 text-sm text-gray-500">{blurb}</p>
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="sponsored noopener noreferrer"
          onClick={() => track(slot, car)}
          className="mt-3 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-white"
        >
          {cta}
        </a>
      ) : (
        <p className="mt-3 inline-block rounded-md bg-gray-100 px-4 py-2 text-sm text-gray-400">
          {placeholder}
        </p>
      )}
    </div>
  );
}

export function AffiliateSlots({ car }: { car: string }) {
  return (
    <section aria-label="Ways to act on this">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <SlotCard
          slot="tariff"
          car={car}
          title="Cut your charging cost"
          blurb="Switch to an EV off-peak tariff — the single biggest lever on running cost."
          cta="Compare EV tariffs"
          placeholder="Tariff links coming soon"
        />
        <SlotCard
          slot="batteryCheck"
          car={car}
          title="Check the battery health"
          blurb="Before you buy a used EV, confirm this car's real state of health."
          cta="Book a battery check"
          placeholder="Battery-check partner pending"
        />
        <SlotCard
          slot="carBuying"
          car={car}
          title="Find this car"
          blurb="Browse used listings for this model from trusted sellers."
          cta="See listings"
          placeholder="Listings coming soon"
        />
      </div>
    </section>
  );
}
