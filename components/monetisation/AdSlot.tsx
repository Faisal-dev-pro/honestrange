"use client";

import { useEffect, useRef } from "react";
import { adsense, adsenseEnabled } from "@/lib/config/monetisation";

// A single AdSense unit (SPEC §10). Renders a real ad ONLY when a publisher
// client id + slot id are configured. Never inject fake ad markup (SPEC §11).
// Callers must place at most TWO of these per page, below the fold.

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({ slot }: { slot: string | null }) {
  const ref = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!adsenseEnabled || !slot) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* adblockers / not-yet-loaded: ignore */
    }
  }, [slot]);

  if (!adsenseEnabled || !slot) {
    // Non-production: a neutral placeholder so the layout is visible. Production
    // renders nothing when unconfigured — no empty or fake ad units.
    if (process.env.NODE_ENV !== "production") {
      return (
        <div className="my-6 rounded-md border border-dashed border-gray-300 py-6 text-center text-xs text-gray-400">
          ad slot (below the fold) — inactive until AdSense is configured
        </div>
      );
    }
    return null;
  }

  return (
    <ins
      ref={ref}
      className="adsbygoogle my-6 block"
      style={{ display: "block" }}
      data-ad-client={adsense.client!}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
