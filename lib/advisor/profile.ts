// Profile patching + a keyword extractor. The keyword extractor is the fallback
// when there's no ANTHROPIC_API_KEY (dev/template mode); when a key is present,
// Haiku does the extraction (SPEC §7.2). Either way, we only ever record what the
// user stated — never invent (CLAUDE.md rule 2).

import { KNOWN_MAKES, normaliseMake } from "./makes";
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

    // exclude_makes accumulates rather than replaces: a later turn saying
    // "not Tesla either" must not drop an earlier "not Renault".
    if (k === "exclude_makes" && Array.isArray(v)) {
      const union = [...(base.exclude_makes ?? []), ...(v as string[])].map(
        normaliseMake,
      );
      merged.exclude_makes = [...new Set(union)];
      continue;
    }
    (merged as Record<string, unknown>)[k] = v;
  }
  return merged;
}

/** Weeks per year, for the annual↔weekly mileage conversion. */
const WEEKS_PER_YEAR = 52;

/**
 * Derive weekly_miles from a stated annual figure. The extractor records what
 * the user said ("8,000 miles a year") and this does the arithmetic — the model
 * never divides (CLAUDE.md rule 2).
 *
 * Operates on the PATCH, not the merged profile, so a later correction
 * ("actually 12,000 a year") recomputes weekly_miles instead of leaving a stale
 * value from an earlier turn. An explicitly stated weekly figure always wins.
 */
export function deriveMileage(patch: Partial<UserProfile>): Partial<UserProfile> {
  if (
    patch.annual_miles &&
    patch.annual_miles > 0 &&
    patch.weekly_miles === undefined
  ) {
    return {
      ...patch,
      weekly_miles: Math.round(patch.annual_miles / WEEKS_PER_YEAR),
    };
  }
  return patch;
}

/**
 * Strip advisor-managed keys from an extracted patch. The extractor should only
 * ever report user-stated facts; this makes sure a stray model output can't
 * overwrite our own bookkeeping (quota date, last recommendation).
 */
export function sanitiseExtracted(patch: Partial<UserProfile>): Partial<UserProfile> {
  const clean = { ...patch };
  delete clean.last_recommended_make;
  delete clean.quota_date;
  return clean;
}

/** Makes the user has ruled out, e.g. "I don't like Renault", "anything but MG". */
function extractExcludedMakes(lower: string): string[] {
  const NEGATIVE =
    /\b(?:don'?t|do not|dont)\s+(?:like|want)\b|\bnot?\s+(?:a\s+)?keen\b|\bavoid\b|\banything but\b|\bexcept\b|\bno\b|\bnot\b|\brather not\b|\bhate\b/;
  const out: string[] = [];
  for (const make of KNOWN_MAKES) {
    const m = make.toLowerCase();
    // Look for the make mentioned within ~40 chars after a negative cue.
    const re = new RegExp(
      `(?:${NEGATIVE.source})[^.!?]{0,40}?\\b${m}\\b`,
      "i",
    );
    if (re.test(lower)) out.push(make);
  }
  // "vw" alias needs its own pass since it isn't the canonical string.
  if (/(?:don'?t\s+(?:like|want)|avoid|anything but|except|not|no)[^.!?]{0,40}?\bvw\b/i.test(lower)) {
    out.push("Volkswagen");
  }
  return [...new Set(out)];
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

  // Annual miles: "8,000 miles a year", "12000 miles per annum", "9000 miles annually".
  // Recorded as stated; deriveMileage() does the ÷52.
  const annual = lower.match(
    /(\d[\d,]*)\s*(?:miles|mi)\s*(?:(?:a|per|\/)\s*(?:year|annum)|annually)/,
  );
  if (annual) p.annual_miles = Number(annual[1].replace(/,/g, ""));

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

  // Makes ruled out ("I don't like Renault")
  const excluded = extractExcludedMakes(lower);
  if (excluded.length) p.exclude_makes = excluded;

  return p;
}
