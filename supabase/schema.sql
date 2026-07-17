-- HonestRange schema. SPEC §4.
-- Run in the Supabase SQL editor (or via `supabase db push`) before seeding.

-- Static vehicle catalogue
create table if not exists vehicles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,            -- 'kia-e-niro-64-2020'
  make text not null,
  model text not null,
  variant text,                          -- '64 kWh'
  year_from int not null,
  year_to int,
  battery_gross_kwh numeric not null,
  battery_usable_kwh numeric not null,
  chemistry text,                        -- 'NMC', 'LFP', 'NCA'
  thermal_mgmt text,                     -- 'liquid', 'air'
  heater_type text,                      -- 'heat_pump', 'ptc'
  mass_kg numeric not null,
  drag_cd numeric not null,
  frontal_area_m2 numeric not null,
  rolling_crr numeric not null default 0.009,
  drivetrain_eff numeric not null default 0.90,
  regen_eff numeric not null default 0.65,
  onboard_ac_kw numeric,
  dc_max_kw numeric,
  wltp_miles numeric,
  tow_rated boolean default false,
  typical_used_price_gbp int,
  created_at timestamptz default now()
);

-- Degradation calibration per chemistry/thermal class
create table if not exists degradation_profiles (
  id serial primary key,
  chemistry text not null,
  thermal_mgmt text not null,
  annual_pct_base numeric not null,      -- e.g. 1.9
  annual_pct_fastcharge numeric not null,-- e.g. 3.0 (heavy DC use)
  floor_pct numeric not null default 75, -- asymptotic floor for the model
  source text not null,                  -- citation string shown on site
  unique (chemistry, thermal_mgmt)
);

-- Energy prices, refreshed quarterly by hand or script
create table if not exists tariffs (
  id serial primary key,
  key text unique not null,              -- 'ev_offpeak', 'standard_cap', 'public_slow', 'public_rapid'
  label text not null,
  pence_per_kwh numeric not null,
  source text,
  valid_from date not null
);

-- Everyday question pages (F5)
create table if not exists questions (
  id serial primary key,
  slug text unique not null,
  question text not null,
  short_answer text not null,            -- one honest sentence
  body_md text not null,                 -- full answer with physics
  category text,                         -- 'charging','winter','cost','practical'
  funnel text                            -- 'tariff','installer','battery_check','none'
);

-- Advisor sessions & rate limiting
create table if not exists advisor_sessions (
  id uuid primary key default gen_random_uuid(),
  anon_id text not null,                 -- cookie/localStorage id
  email text,
  question_count int default 0,
  extracted_profile jsonb,               -- structured life facts
  total_tokens int default 0,            -- advisor token usage, for cost monitoring (SPEC §7.5)
  created_at timestamptz default now()
);
-- Advisor looks sessions up by anon_id every turn.
create unique index if not exists advisor_sessions_anon_id_key on advisor_sessions (anon_id);

-- Leads and email list
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  kind text not null,                    -- 'newsletter','installer','tariff','plan_email'
  payload jsonb,                         -- e.g. the simulated plan
  consented boolean not null default false,
  created_at timestamptz default now()
);

-- ---------------------------------------------------------------------------
-- Row-level security (SPEC §4): public read on the catalogue tables; inserts to
-- leads and advisor_sessions only via edge functions using the service role
-- (which bypasses RLS). No public insert/update/delete policies are created, so
-- with RLS enabled the anon key can only read the four public tables.
-- ---------------------------------------------------------------------------

alter table vehicles              enable row level security;
alter table degradation_profiles  enable row level security;
alter table tariffs               enable row level security;
alter table questions             enable row level security;
alter table advisor_sessions      enable row level security;
alter table leads                 enable row level security;

drop policy if exists "public read vehicles" on vehicles;
create policy "public read vehicles" on vehicles
  for select using (true);

drop policy if exists "public read degradation_profiles" on degradation_profiles;
create policy "public read degradation_profiles" on degradation_profiles
  for select using (true);

drop policy if exists "public read tariffs" on tariffs;
create policy "public read tariffs" on tariffs
  for select using (true);

drop policy if exists "public read questions" on questions;
create policy "public read questions" on questions
  for select using (true);

-- advisor_sessions and leads: no anon policies → no anon access. The service
-- role used by edge functions bypasses RLS and is the only writer.
