// Advisor types (SPEC §7). The advisor is a NARRATOR: it explains figures the
// physics engine computed. It never generates numbers (CLAUDE.md rule 2).

/** Structured life facts extracted from the conversation (SPEC §7.2). */
export interface UserProfile {
  region?: string; // free text, e.g. 'Leeds'
  /** Weekly mileage. Either stated directly ("150 miles a week") or derived in
   *  code from annual_miles — never computed by the model (CLAUDE.md rule 2). */
  weekly_miles?: number;
  /** Annual mileage exactly as stated ("8,000 miles a year"). Recorded verbatim
   *  so the ÷52 happens in deterministic code, not in the extractor. */
  annual_miles?: number;
  journey_pattern?: string[]; // ['night_commute_8mi', 'school_run_6mi', ...]
  home_charging?: "driveway" | "on_street" | "none" | "unknown";
  budget_gbp?: number;
  household?: string; // 'kids', 'tows_caravan', etc.
  current_car?: string;
  season_concern?: "winter" | null;
  /** Makes the user has ruled out, e.g. ['Renault']. Extends the SPEC §7.2
   *  schema so "I don't like X" sticks across turns and changes the shortlist. */
  exclude_makes?: string[];

  // --- Advisor-managed state below. NOT user-stated facts and never extracted
  // by Haiku (see sanitiseExtracted). Persisted alongside the profile in
  // advisor_sessions.extracted_profile so no schema migration is needed.

  /** Make of the car last recommended, so "give me an alternative" can rule it out. */
  last_recommended_make?: string;
  /** ISO date the current question_count belongs to (SPEC §7.5 daily allowance). */
  quota_date?: string;
}

/** A single vehicle recommendation with engine-computed figures. */
export interface VehicleResult {
  slug: string;
  make: string;
  model: string;
  variant: string;
  soh_pct: number; // state of health at typical used age
  winter_range_mi: number;
  mild_range_mi: number;
  weekly_need_mi: number | null;
  score: number | null; // winter range ÷ weekly need
  monthly_cost_gbp: number;
  petrol_comparator_gbp: number;
  cost_delta_gbp: number; // petrol − ev (positive = EV cheaper)
  tariff_label: string;
  charging_risk: string | null; // honest caveat
}

/** Week simulation result (SPEC §7.3 simulateWeek). */
export interface WeekResult {
  vehicle_slug: string;
  total_week_miles: number;
  feasible: boolean;
  charging_stops: number;
  week_energy_kwh: number;
  week_cost_home_offpeak_gbp: number;
  week_cost_public_rapid_gbp: number;
  note: string;
}

export type Intent =
  | "recommend"
  | "want_alternative" // "suggest another option" — rule out the last pick
  | "week"
  | "cost"
  | "unknown";

/**
 * The tool payload the narrator is allowed to talk about. Every number the
 * advisor may state must appear here — the guard enforces it.
 */
export interface ToolResults {
  intent: Intent;
  profile: UserProfile;
  recommendation: VehicleResult | null;
  alternatives: VehicleResult[];
  week: WeekResult | null;
}

export interface AdvisorReply {
  text: string; // narration shown to the user
  card: VehicleResult | null; // embedded result card (SPEC §7.6)
  results: ToolResults;
  mode: "llm" | "template"; // 'template' when no ANTHROPIC_API_KEY (dev/fallback)
  guard: "clean" | "regenerated" | "template_fallback";
}

/** What the /api/advisor endpoint returns to the client. */
export interface AdvisorApiResponse {
  ok: boolean;
  gated?: boolean; // email gate reached
  limitReached?: boolean; // max turns per session
  message?: string; // gate / limit / error message
  reply?: AdvisorReply;
  questionsUsed?: number;
  freeLimit?: number;
}
