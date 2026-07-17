// Catalogue data access for the model pages (SPEC §6).
//
// Model pages are SSG/ISR and read the vehicle catalogue, tariffs, and
// degradation profiles from Supabase. When Supabase env vars are absent (local
// dev without credentials, CI), we fall back to the committed M1 seed data so the
// pages still build and render. Production always has the env vars and hits
// Supabase. The two paths return the same row shapes.

import { createClient } from "@supabase/supabase-js";
import {
  DEGRADATION_PROFILES,
  QUESTIONS,
  TARIFFS,
  VEHICLES,
  type DegradationProfileSeed,
  type QuestionSeed,
  type TariffSeed,
  type VehicleSeed,
} from "@/supabase/seed-data";

export type VehicleRow = VehicleSeed;
export type TariffRow = TariffSeed;
export type DegradationRow = DegradationProfileSeed;
export type QuestionRow = QuestionSeed;

const VEHICLE_COLUMNS =
  "slug, make, model, variant, year_from, year_to, battery_gross_kwh, " +
  "battery_usable_kwh, chemistry, thermal_mgmt, heater_type, mass_kg, drag_cd, " +
  "frontal_area_m2, rolling_crr, drivetrain_eff, regen_eff, onboard_ac_kw, " +
  "dc_max_kw, wltp_miles, tow_rated, typical_used_price_gbp";

function browserlessClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null; // → seed fallback
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function getVehicles(): Promise<VehicleRow[]> {
  const supabase = browserlessClient();
  if (!supabase) return VEHICLES;
  const { data, error } = await supabase
    .from("vehicles")
    .select(VEHICLE_COLUMNS)
    .order("slug");
  if (error) throw error;
  return (data as unknown as VehicleRow[]) ?? [];
}

export async function getVehicle(slug: string): Promise<VehicleRow | null> {
  const supabase = browserlessClient();
  if (!supabase) return VEHICLES.find((v) => v.slug === slug) ?? null;
  const { data, error } = await supabase
    .from("vehicles")
    .select(VEHICLE_COLUMNS)
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return (data as unknown as VehicleRow | null) ?? null;
}

export async function getTariffs(): Promise<TariffRow[]> {
  const supabase = browserlessClient();
  if (!supabase) return TARIFFS;
  const { data, error } = await supabase.from("tariffs").select("*");
  if (error) throw error;
  return (data as TariffRow[]) ?? [];
}

export async function getDegradationProfiles(): Promise<DegradationRow[]> {
  const supabase = browserlessClient();
  if (!supabase) return DEGRADATION_PROFILES;
  const { data, error } = await supabase
    .from("degradation_profiles")
    .select("*");
  if (error) throw error;
  return (data as DegradationRow[]) ?? [];
}

export async function getQuestions(): Promise<QuestionRow[]> {
  const supabase = browserlessClient();
  if (!supabase) return QUESTIONS;
  const { data, error } = await supabase.from("questions").select("*").order("slug");
  if (error) throw error;
  return (data as QuestionRow[]) ?? [];
}

export async function getQuestion(slug: string): Promise<QuestionRow | null> {
  const supabase = browserlessClient();
  if (!supabase) return QUESTIONS.find((q) => q.slug === slug) ?? null;
  const { data, error } = await supabase
    .from("questions")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return (data as QuestionRow | null) ?? null;
}
