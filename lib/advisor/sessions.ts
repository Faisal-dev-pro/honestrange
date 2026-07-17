// Advisor session persistence (SPEC §7.5). Uses the Supabase service role
// (advisor_sessions is service-role-only per SPEC §4 RLS). Falls back to an
// in-memory store when the service key isn't configured, so the advisor runs in
// local dev without Supabase.

import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { resetIfNewDay, todayIso } from "./quota";
import type { UserProfile } from "./types";

export interface SessionState {
  anon_id: string;
  email: string | null;
  question_count: number;
  profile: UserProfile;
  total_tokens: number;
}

let supabase: SupabaseClient | null | undefined;
function serviceClient(): SupabaseClient | null {
  if (supabase !== undefined) return supabase;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  supabase = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
  return supabase;
}

// In-memory fallback store.
const memory = new Map<string, SessionState>();

/**
 * Apply the daily free-question reset (SPEC §7.5). Without this the count is
 * cumulative for the life of the anon_id, so a returning visitor is gated
 * forever after their first three questions.
 */
function withDailyReset(state: SessionState): SessionState {
  const q = resetIfNewDay(
    { question_count: state.question_count, quota_date: state.profile.quota_date },
    todayIso(),
  );
  state.question_count = q.question_count;
  state.profile = { ...state.profile, quota_date: q.quota_date };
  return state;
}

export async function getOrCreateSession(anonId: string): Promise<SessionState> {
  const db = serviceClient();
  if (!db) {
    const existing = memory.get(anonId);
    if (existing) return withDailyReset(existing);
    const fresh: SessionState = {
      anon_id: anonId,
      email: null,
      question_count: 0,
      profile: { quota_date: todayIso() },
      total_tokens: 0,
    };
    memory.set(anonId, fresh);
    return fresh;
  }

  const { data, error } = await db
    .from("advisor_sessions")
    .select("anon_id, email, question_count, extracted_profile, total_tokens")
    .eq("anon_id", anonId)
    .maybeSingle();
  if (error) throw error;
  if (data) {
    return withDailyReset({
      anon_id: anonId,
      email: data.email ?? null,
      question_count: data.question_count ?? 0,
      profile: (data.extracted_profile as UserProfile) ?? {},
      total_tokens: data.total_tokens ?? 0,
    });
  }
  const freshProfile: UserProfile = { quota_date: todayIso() };
  const { error: insErr } = await db
    .from("advisor_sessions")
    .insert({
      anon_id: anonId,
      question_count: 0,
      extracted_profile: freshProfile,
      total_tokens: 0,
    });
  if (insErr) throw insErr;
  return {
    anon_id: anonId,
    email: null,
    question_count: 0,
    profile: freshProfile,
    total_tokens: 0,
  };
}

export async function saveSession(state: SessionState): Promise<void> {
  const db = serviceClient();
  if (!db) {
    memory.set(state.anon_id, state);
    return;
  }
  const { error } = await db
    .from("advisor_sessions")
    .update({
      email: state.email,
      question_count: state.question_count,
      extracted_profile: state.profile,
      total_tokens: state.total_tokens,
    })
    .eq("anon_id", state.anon_id);
  if (error) throw error;
}
