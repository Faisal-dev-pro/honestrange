// Claude calls for the advisor (SPEC §7.1/§7.2/§7.4). Server-only.
// Haiku extracts the structured profile; Sonnet narrates the computed results.
// The narrator receives numbers as context and is forbidden (in the system
// prompt AND by the code-side guard) from introducing any figure not present.

import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import type { ToolResults, UserProfile } from "./types";

// SPEC §2/§7: Haiku 4.5 for extraction/routing, Sonnet for user-facing answers.
const EXTRACT_MODEL = "claude-haiku-4-5-20251001";
const NARRATE_MODEL = "claude-sonnet-5";

let cached: Anthropic | null | undefined;
/** Returns a client, or null when ANTHROPIC_API_KEY is unset (→ template mode). */
export function getClient(): Anthropic | null {
  if (cached !== undefined) return cached;
  const key = process.env.ANTHROPIC_API_KEY;
  cached = key ? new Anthropic({ apiKey: key }) : null;
  return cached;
}

export function hasLLM(): boolean {
  return getClient() !== null;
}

const EXTRACT_SYSTEM = `You extract structured facts about a UK driver from their message, to help a car advisor.
Return ONLY a JSON object (no prose, no code fences) with any of these keys that the user stated or clearly implied — omit the rest. Never invent values.
{
  "region": string,
  "weekly_miles": number,               // ONLY when they state a WEEKLY figure ("150 miles a week"). Never convert from a yearly figure.
  "annual_miles": number,               // ONLY when they state a YEARLY figure ("8,000 miles a year", "12k per annum"). Record the number exactly as stated — do NOT divide it or convert it to weekly; our code does that.
  "journey_pattern": string[],          // e.g. ["night_commute_8mi","school_run_6mi"]
  "home_charging": "driveway" | "on_street" | "none" | "unknown",
  "budget_gbp": number,
  "household": string,                  // e.g. "kids", "tows_caravan"
  "current_car": string,
  "season_concern": "winter" | null,
  "exclude_makes": string[]            // makes they ruled out, e.g. ["Renault"] for "I don't like Renault". Canonical make names only ("Volkswagen", not "VW"). Omit unless they clearly rejected a make.
}`;

const NARRATE_SYSTEM = `You are the HonestRange advisor. You EXPLAIN figures that a physics model has already computed. You never calculate or invent numbers yourself.

Rules:
- Warm, plain English, no jargon. Lead with the direct answer.
- Recommend ONE car, not a list, unless the user asked to compare.
- You may ONLY state numbers that appear in the RESULTS JSON provided in the user message. Do not introduce any range, cost, percentage, or other figure that is not in RESULTS. If you're unsure of a number, describe it qualitatively instead.
- Always include the honest caveat from the "charging_risk" field when it is present.
- If the numbers say an EV doesn't fit or won't save money, say so plainly and explain what would change the answer (usually home off-peak charging).
- If asked how you know a figure, say it's computed by the physics model and point them to the methodology page (/methodology).
- End with at most ONE short follow-up question or one suggested action.
- Keep it under ~150 words.`;

/** Haiku extraction (SPEC §7.2). Returns a partial profile patch. */
export async function extractProfile(
  message: string,
): Promise<Partial<UserProfile>> {
  const client = getClient();
  if (!client) return {};
  const res = await client.messages.create({
    model: EXTRACT_MODEL,
    max_tokens: 400,
    system: EXTRACT_SYSTEM,
    messages: [{ role: "user", content: message }],
  });
  const text = res.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
  return parseProfileJson(text);
}

function parseProfileJson(text: string): Partial<UserProfile> {
  // Tolerate stray prose / code fences: grab the first {...} block.
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return {};
  try {
    const obj = JSON.parse(text.slice(start, end + 1));
    return obj && typeof obj === "object" ? (obj as Partial<UserProfile>) : {};
  } catch {
    return {};
  }
}

export interface NarrateUsage {
  input_tokens: number;
  output_tokens: number;
}

/**
 * Sonnet narration (SPEC §7.4). Non-streaming so the guard can validate the
 * complete response before it reaches the user (the guard is a post-response
 * check by design — SPEC §7.1). `extraReminder` is appended on the single
 * regeneration attempt after a guard flag.
 */
export async function narrate(
  userMessage: string,
  results: ToolResults,
  extraReminder?: string,
): Promise<{ text: string; usage: NarrateUsage }> {
  const client = getClient();
  if (!client) throw new Error("narrate() called without ANTHROPIC_API_KEY");

  const resultsJson = JSON.stringify(results, null, 2);
  const userContent =
    `User asked: ${userMessage}\n\nRESULTS (the only numbers you may state):\n${resultsJson}` +
    (extraReminder ? `\n\n${extraReminder}` : "");

  const res = await client.messages.create({
    model: NARRATE_MODEL,
    max_tokens: 700, // SPEC §7.5 output cap
    // Sonnet 5 runs adaptive thinking by default; disable it so the whole
    // 700-token budget goes to the answer and cost/latency stay low.
    thinking: { type: "disabled" },
    system: [
      {
        type: "text",
        text: NARRATE_SYSTEM,
        // Static prompt is a cache breakpoint (SPEC §7.4).
        cache_control: { type: "ephemeral" },
      },
    ],
    messages: [{ role: "user", content: userContent }],
  });

  const text = res.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();

  return {
    text,
    usage: {
      input_tokens: res.usage.input_tokens,
      output_tokens: res.usage.output_tokens,
    },
  };
}
