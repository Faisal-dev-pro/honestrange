// Advisor orchestration endpoint (SPEC §6 /api/advisor, §7).
//
// Runtime note: SPEC calls this an "edge function", but it uses in-memory rate
// limiting + session caching and the Anthropic SDK, which are unreliable on the
// edge runtime (per-isolate memory). Node runtime is the correct choice for M4;
// production multi-instance rate limiting should move to a shared store.

import { NextResponse } from "next/server";
import { extractProfile, hasLLM } from "@/lib/advisor/anthropic";
import { describeError } from "@/lib/advisor/errors";
import {
  deriveMileage,
  keywordExtract,
  patchProfile,
  sanitiseExtracted,
} from "@/lib/advisor/profile";
import { routeIntent } from "@/lib/advisor/intent";
import { recommendVehicles } from "@/lib/advisor/tools";
import { orchestrate } from "@/lib/advisor/orchestrate";
import {
  allowRequest,
  getCachedReply,
  setCachedReply,
} from "@/lib/advisor/ratelimit";
import { getOrCreateSession, saveSession } from "@/lib/advisor/sessions";
import type { AdvisorApiResponse } from "@/lib/advisor/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FREE_LIMIT = Number(process.env.ADVISOR_FREE_QUESTION_LIMIT ?? 3);
const MAX_TURNS = 8; // SPEC §7.5

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || "unknown";
}

export async function POST(req: Request) {
  let body: { anon_id?: string; message?: string; email?: string };
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, message: "Invalid request body." }, 400);
  }

  const anonId = (body.anon_id ?? "").trim();
  if (!anonId) return json({ ok: false, message: "Missing anon_id." }, 400);

  // 30 req/hour/IP (SPEC §7.5).
  if (!allowRequest(clientIp(req))) {
    return json(
      { ok: false, message: "You've hit the hourly limit. Please try again later." },
      429,
    );
  }

  // --- Email submission (unlocks the gate) ---
  if (body.email !== undefined) {
    const email = body.email.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return json({ ok: false, message: "Please enter a valid email." }, 400);
    }
    const state = await getOrCreateSession(anonId);
    state.email = email;
    await saveSession(state);
    return json({ ok: true, message: "Thanks — keep asking." });
  }

  // --- Advisor turn ---
  const message = (body.message ?? "").trim();
  if (!message) return json({ ok: false, message: "Empty message." }, 400);

  const state = await getOrCreateSession(anonId);

  if (state.question_count >= MAX_TURNS) {
    return json({
      ok: true,
      limitReached: true,
      message: "We've covered a lot in this session — start a fresh one to keep going.",
      questionsUsed: state.question_count,
      freeLimit: FREE_LIMIT,
    });
  }

  // Email gate after the free allowance (SPEC §7.5).
  if (state.question_count >= FREE_LIMIT && !state.email) {
    return json({
      ok: true,
      gated: true,
      message: "Save this plan and keep asking — free.",
      questionsUsed: state.question_count,
      freeLimit: FREE_LIMIT,
    });
  }

  const intent = routeIntent(message, state.profile);

  // Identical question → cached narration (SPEC §7.5), no extra charge/turn.
  // Skipped for "give me another" — the whole point is a different answer each
  // time, and the exclusion list has moved on since the cached reply.
  const cached = intent === "want_alternative" ? null : getCachedReply(anonId, message);
  if (cached) {
    return json({
      ok: true,
      reply: cached,
      questionsUsed: state.question_count,
      freeLimit: FREE_LIMIT,
    });
  }

  // Extract & patch the profile (Haiku when available, else keywords).
  try {
    const raw = hasLLM() ? await extractProfile(message) : keywordExtract(message);
    const patch = deriveMileage(sanitiseExtracted(raw));
    state.profile = patchProfile(state.profile, patch);

    // "Suggest another option" with no brand named → rule out the make we just
    // recommended, so the shortlist actually moves on. If they named a brand
    // themselves, that exclusion stands on its own and we don't add to it.
    if (intent === "want_alternative" && !patch.exclude_makes?.length) {
      // Cold start: sessions that predate this feature (or whose last turn
      // produced no card) have no last_recommended_make. The recommendation is
      // deterministic for a given profile, so the current top pick IS the car
      // they were just shown — exclude that rather than repeat it.
      const lastMake =
        state.profile.last_recommended_make ??
        (await recommendVehicles(state.profile)).top?.make;
      if (lastMake) {
        state.profile = patchProfile(state.profile, { exclude_makes: [lastMake] });
      }
    }

    const { reply, tokens } = await orchestrate(message, state.profile);

    // Remember the pick so the next "another one" can rule it out too.
    if (reply.card) state.profile.last_recommended_make = reply.card.make;

    state.question_count += 1;
    state.total_tokens += tokens;
    await saveSession(state);
    if (intent !== "want_alternative") setCachedReply(anonId, message, reply);

    return json({
      ok: true,
      reply,
      questionsUsed: state.question_count,
      freeLimit: FREE_LIMIT,
    });
  } catch (err) {
    // Covers extractProfile() (Haiku) as well as orchestrate() — the former runs
    // before orchestrate, so its failures never reach that catch.
    console.error(
      "[advisor] request failed:",
      JSON.stringify(describeError(err), null, 2),
    );
    return json(
      { ok: false, message: "Something went wrong working that out. Please try again." },
      500,
    );
  }
}

function json(body: AdvisorApiResponse, status = 200) {
  return NextResponse.json(body, { status });
}
