// Lead persistence (SPEC §4/§10). leads is service-role-only per RLS, so this
// runs server-side with the service key. Falls back to an in-memory store when
// the key is absent, so lead flows work in local dev.

import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type LeadKind = "installer" | "newsletter" | "plan_email" | "tariff";

export interface LeadRow {
  id: string;
  email: string;
  kind: LeadKind;
  payload: Record<string, unknown>;
  consented: boolean;
}

let supabase: SupabaseClient | null | undefined;
function serviceClient(): SupabaseClient | null {
  if (supabase !== undefined) return supabase;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  supabase = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
  return supabase;
}

const memory = new Map<string, LeadRow>();

export async function insertLead(input: {
  email: string;
  kind: LeadKind;
  payload: Record<string, unknown>;
  consented: boolean;
}): Promise<void> {
  const db = serviceClient();
  if (!db) {
    const id = crypto.randomUUID();
    memory.set(id, { id, ...input });
    return;
  }
  const { error } = await db.from("leads").insert({
    email: input.email,
    kind: input.kind,
    payload: input.payload,
    consented: input.consented,
  });
  if (error) throw error;
}

/** Confirm a double-opt-in lead by its token. Returns the kind, or null. */
export async function confirmByToken(token: string): Promise<LeadKind | null> {
  const db = serviceClient();
  if (!db) {
    for (const row of memory.values()) {
      if (row.payload.confirm_token === token) {
        row.consented = true;
        return row.kind;
      }
    }
    return null;
  }
  const { data, error } = await db
    .from("leads")
    .select("id, kind")
    .eq("payload->>confirm_token", token)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const { error: updErr } = await db
    .from("leads")
    .update({ consented: true })
    .eq("id", data.id);
  if (updErr) throw updErr;
  return data.kind as LeadKind;
}
