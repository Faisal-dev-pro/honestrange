// Profile patching + a keyword extractor. The keyword extractor is the fallback
// when there's no ANTHROPIC_API_KEY (dev/template mode); when a key is present,
// Haiku does the extraction (SPEC §7.2). Either way, we only ever record what the
// user stated — never invent (CLAUDE.md rule 2).

import type { UserProfile } from "./types";

/** Merge a freshly-extracted patch onto the running profile (SPEC §7.2). */
export function patchProfile(
  base: UserProfile,
  patch: Partial<UserProfile>,
): UserProfile {
  const merged: UserProfile = { ...base };
  for (const [k, v] of Object.entries(patch)) {
    if (v === undefined || v === null) continue;
    if (Array.isArray(v) && v.length === 0) continue;
    (merged as Record<string, unknown>)[k] = v;
  }
  return merged;
}

/**
 * Best-effort keyword/number extraction — deliberately conservative. Only pulls
 * out things the user plainly stated.
 */
export function keywordExtract(message: string): Partial<UserProfile> {
  const p: Partial<UserProfile> = {};
  const lower = message.toLowerCase();

  // Weekly miles: "120 miles a week", "about 200 mi/week"
  const weekly = lower.match(/(\d[\d,]*)\s*(?:miles|mi)\s*(?:a|per|\/)\s*week/);
  if (weekly) p.weekly_miles = Number(weekly[1].replace(/,/g, ""));

  // Budget: "£12,000", "budget of 15000", "under £10k"
  const budgetK = lower.match(/(?:£|budget[^\d]{0,8})(\d{1,3})\s*k\b/);
  const budgetFull = lower.match(/£\s*(\d{1,3}(?:,\d{3})+|\d{4,6})/);
  if (budgetK) p.budget_gbp = Number(budgetK[1]) * 1000;
  else if (budgetFull) p.budget_gbp = Number(budgetFull[1].replace(/,/g, ""));

  // Charging situation
  if (/\b(driveway|home charger|off-?street|garage)\b/.test(lower)) {
    p.home_charging = "driveway";
  } else if (/\b(on-?street|lamppost|no driveway|street parking)\b/.test(lower)) {
    p.home_charging = "on_street";
  } else if (/\b(no home charging|can'?t charge at home|only public)\b/.test(lower)) {
    p.home_charging = "none";
  }

  // Household signals
  if (/\b(kids|children|school run|family)\b/.test(lower)) p.household = "kids";
  if (/\b(caravan|towing|tow a)\b/.test(lower)) p.household = "tows_caravan";

  // Season concern
  if (/\bwinter\b/.test(lower)) p.season_concern = "winter";

  // Simple journey patterns: "8 mile commute", "6mi school run"
  const legs: string[] = [];
  const commute = lower.match(/(\d+(?:\.\d+)?)\s*(?:mile|mi)[^.]*commute/);
  if (commute) legs.push(`commute_${commute[1]}mi`);
  const school = lower.match(/(\d+(?:\.\d+)?)\s*(?:mile|mi)[^.]*school/);
  if (school) legs.push(`school_run_${school[1]}mi`);
  if (legs.length) p.journey_pattern = legs;

  return p;
}
