// Advisor session persistence (SPEC §7.5). Uses the Supabase service role
// (advisor_sessions is service-role-only per SPEC §4 RLS). Falls back to an
// in-memory store when the service key isn't configured, so the advisor runs in
// local dev without Supabase.

import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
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

export async function getOrCreateSession(anonId: string): Promise<SessionState> {
  const db = serviceClient();
  if (!db) {
    const existing = memory.get(anonId);
    if (existing) return existing;
    const fresh: SessionState = {
      anon_id: anonId,
      email: null,
      question_count: 0,
      profile: {},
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
    return {
      anon_id: anonId,
      email: data.email ?? null,
      question_count: data.question_count ?? 0,
      profile: (data.extracted_profile as UserProfile) ?? {},
      total_tokens: data.total_tokens ?? 0,
    };
  }
  const { error: insErr } = await db
    .from("advisor_sessions")
    .insert({ anon_id: anonId, question_count: 0, extracted_profile: {}, total_tokens: 0 });
  if (insErr) throw insErr;
  return { anon_id: anonId, email: null, question_count: 0, profile: {}, total_tokens: 0 };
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
