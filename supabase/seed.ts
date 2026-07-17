// Seed script (SPEC §12 M1). Populates vehicles (first 5), degradation_profiles,
// and tariffs. Idempotent: upserts on the natural keys.
//
// Usage:
//   1. Copy .env.local.example → .env.local and fill in the Supabase values.
//   2. Apply supabase/schema.sql to your project first.
//   3. npm run seed
//
// Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. The service
// role bypasses RLS, which is why seeding is a server-side script, never client
// code (SPEC §4).

import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import {
  DEGRADATION_PROFILES,
  QUESTIONS,
  TARIFFS,
  VEHICLES,
} from "./seed-data";

config({ path: ".env.local" });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "Missing env. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.",
  );
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false },
});

async function seed() {
  console.log("Seeding degradation_profiles…");
  {
    const { error } = await supabase
      .from("degradation_profiles")
      .upsert(DEGRADATION_PROFILES, { onConflict: "chemistry,thermal_mgmt" });
    if (error) throw error;
    console.log(`  ✓ ${DEGRADATION_PROFILES.length} profiles`);
  }

  console.log("Seeding tariffs…");
  {
    const { error } = await supabase
      .from("tariffs")
      .upsert(TARIFFS, { onConflict: "key" });
    if (error) throw error;
    console.log(`  ✓ ${TARIFFS.length} tariffs`);
  }

  console.log("Seeding vehicles (SPEC §8 launch list)…");
  {
    const { error } = await supabase
      .from("vehicles")
      .upsert(VEHICLES, { onConflict: "slug" });
    if (error) throw error;
    console.log(`  ✓ ${VEHICLES.length} vehicles`);
  }

  console.log("Seeding questions (F5)…");
  {
    const { error } = await supabase
      .from("questions")
      .upsert(QUESTIONS, { onConflict: "slug" });
    if (error) throw error;
    console.log(`  ✓ ${QUESTIONS.length} questions`);
  }

  console.log("Seed complete.");
}

seed().catch((err) => {
  console.error("Seed failed:", err.message ?? err);
  process.exit(1);
});
