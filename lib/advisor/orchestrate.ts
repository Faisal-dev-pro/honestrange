// Advisor pipeline (SPEC §7.1): message → run engine-backed tools → narrate →
// guard. Returns the reply plus token usage for logging. This is where the hard
// rule is enforced: a narration that states an unsupported number is regenerated
// once, then falls back to the deterministic template.

import { hasLLM, narrate } from "./anthropic";
import { describeError } from "./errors";
import { isClean, templateNarration, unsupportedNumbers, allowedNumbers } from "./guard";
import { routeIntent } from "./intent";
import { recommendVehicles, simulateWeek } from "./tools";
import type { AdvisorReply, ToolResults, UserProfile } from "./types";

export async function buildResults(
  message: string,
  profile: UserProfile,
): Promise<ToolResults> {
  const intent = routeIntent(message, profile);
  const { top, alternatives } = await recommendVehicles(profile);

  let week: ToolResults["week"] = null;
  if (intent === "week" && top) {
    week = await simulateWeek(profile, top.slug);
  }

  return { intent, profile, recommendation: top, alternatives, week };
}

export interface OrchestrateResult {
  reply: AdvisorReply;
  tokens: number;
}

export async function orchestrate(
  message: string,
  profile: UserProfile,
): Promise<OrchestrateResult> {
  const results = await buildResults(message, profile);

  // Template mode: no API key → deterministic, guaranteed-safe narration.
  if (!hasLLM()) {
    return {
      reply: {
        text: templateNarration(results),
        card: results.recommendation,
        results,
        mode: "template",
        guard: "template_fallback",
      },
      tokens: 0,
    };
  }

  // LLM narration with the post-response guard (SPEC §7.1).
  let tokens = 0;
  let first: Awaited<ReturnType<typeof narrate>>;
  try {
    first = await narrate(message, results);
  } catch (err) {
    // Surface exactly what the API returned, then rethrow so the route still
    // fails closed with its 500 rather than shipping an unverified answer.
    console.error(
      "[advisor] narrate() failed:",
      JSON.stringify(describeError(err), null, 2),
    );
    throw err;
  }
  tokens += first.usage.input_tokens + first.usage.output_tokens;

  if (isClean(first.text, results)) {
    return {
      reply: { text: first.text, card: results.recommendation, results, mode: "llm", guard: "clean" },
      tokens,
    };
  }

  // Flagged → regenerate once with the offending numbers called out.
  const stray = unsupportedNumbers(first.text, allowedNumbers(results));
  const reminder = `Your previous draft included numbers not present in RESULTS: ${stray.join(", ")}. Rewrite it using ONLY numbers from RESULTS; describe anything else qualitatively.`;
  let second: Awaited<ReturnType<typeof narrate>>;
  try {
    second = await narrate(message, results, reminder);
  } catch (err) {
    console.error(
      "[advisor] narrate() retry failed:",
      JSON.stringify(describeError(err), null, 2),
    );
    throw err;
  }
  tokens += second.usage.input_tokens + second.usage.output_tokens;

  if (isClean(second.text, results)) {
    return {
      reply: { text: second.text, card: results.recommendation, results, mode: "llm", guard: "regenerated" },
      tokens,
    };
  }

  // Still flagged → deterministic template (never ship an unverified number).
  return {
    reply: {
      text: templateNarration(results),
      card: results.recommendation,
      results,
      mode: "llm",
      guard: "template_fallback",
    },
    tokens,
  };
}
