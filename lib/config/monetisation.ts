// Monetisation configuration (SPEC §10). Everything is config-gated: a slot
// renders a real link/ad ONLY when its URL/ID is set, otherwise an honest
// placeholder. No fake affiliate links or ad units ever ship (SPEC §11).
//
// NEXT_PUBLIC_* values are inlined into the client bundle, which is fine — they
// are public outbound URLs and publisher IDs, not secrets.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://honestrange.co.uk"
).replace(/\/$/, "");

/** Affiliate / referral slots. `null` when unconfigured → placeholder. */
export const affiliates = {
  tariff: process.env.NEXT_PUBLIC_TARIFF_REFERRAL_URL ?? null,
  batteryCheck: process.env.NEXT_PUBLIC_BATTERY_CHECK_URL ?? null,
  carBuying: process.env.NEXT_PUBLIC_CAR_BUYING_URL ?? null,
} as const;

export type AffiliateSlot = keyof typeof affiliates;

/** AdSense: only active with a real publisher client id (SPEC §10, ≤2 slots/page). */
export const adsense = {
  client: process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? null, // ca-pub-XXXXXXXX
  modelSlot1: process.env.NEXT_PUBLIC_ADSENSE_SLOT_MODEL_1 ?? null,
  modelSlot2: process.env.NEXT_PUBLIC_ADSENSE_SLOT_MODEL_2 ?? null,
} as const;

export const adsenseEnabled = Boolean(adsense.client);

/** Cookieless analytics (SPEC §2, Plausible preferred). Off unless configured. */
export const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ?? null;
