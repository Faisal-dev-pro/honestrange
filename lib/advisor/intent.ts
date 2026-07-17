// Intent routing (SPEC §7.3): keyword + profile-completeness based (simple
// switch in v1; model-side tool_use is a v1.1 upgrade).

import type { Intent, UserProfile } from "./types";

const WEEK_WORDS = /\b(week|commute|school run|journey|trip|daily|drive to)\b/i;
const COST_WORDS = /\b(cost|cheap|save|saving|petrol|diesel|per month|monthly|price to run|running cost)\b/i;
const RECOMMEND_WORDS = /\b(which|recommend|best|should i (buy|get)|suggest|what car|good for me)\b/i;
/** "Show me a different one" — asks to move off the current pick. */
const ALTERNATIVE_WORDS =
  /\b(another (option|one|car|suggestion)|alternative|something else|anything else|what else|any others?|other options?|different (car|one|option)|instead of (that|this)|not that one)\b/i;

export function routeIntent(message: string, profile: UserProfile): Intent {
  // Checked first: "suggest another option" also matches RECOMMEND_WORDS
  // ("suggest"), so recommend would otherwise swallow it.
  if (ALTERNATIVE_WORDS.test(message)) return "want_alternative";
  if (RECOMMEND_WORDS.test(message)) return "recommend";
  if (WEEK_WORDS.test(message) && (profile.journey_pattern?.length ?? 0) > 0) {
    return "week";
  }
  if (COST_WORDS.test(message)) return "cost";
  // Front door: if we don't have a clear signal, recommend a vehicle — that's
  // what the advisor is primarily for.
  return "recommend";
}
