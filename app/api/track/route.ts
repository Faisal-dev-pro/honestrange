// Affiliate click tracking (SPEC §10 "click-tracked"). Records the click
// server-side (Vercel logs / analytics sink). Deliberately stores no PII and
// performs no redirect — the visible link points straight at the affiliate.

import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KNOWN_SLOTS = new Set(["tariff", "batteryCheck", "carBuying"]);

export async function POST(req: Request) {
  try {
    const { slot, car } = await req.json();
    if (typeof slot === "string" && KNOWN_SLOTS.has(slot)) {
      // Structured log — forward to Plausible/BigQuery/etc. in production.
      console.log(
        JSON.stringify({
          event: "affiliate_click",
          slot,
          car: typeof car === "string" ? car.slice(0, 64) : null,
          at: new Date().toISOString(),
        }),
      );
    }
  } catch {
    /* ignore malformed beacons */
  }
  // 204 — beacons don't read the body.
  return new NextResponse(null, { status: 204 });
}
