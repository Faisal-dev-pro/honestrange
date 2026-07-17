# HonestRange — MVP Build Specification

**Brand:** HonestRange · **Domains:** honestrange.co.uk (primary, UK audience) + honestrange.com (redirect to .co.uk)

**Purpose of this document:** hand directly to Claude Code as the build brief. It defines scope, architecture, data model, the physics engine contract, the AI advisor, and the build order. Anything not listed under "MVP scope" is explicitly deferred.

---

## 1. Product summary

HonestRange answers one question no UK site answers for free: **"What will this specific electric car actually cost me and actually do for my life?"**

**Competitive note (important context for build decisions):** RealEVRange.com already publishes physics-adjusted range estimates with an "honesty score" at the model level, US-leaning and range-only. HonestRange's differentiation is therefore NOT "physics-based range exists nowhere" — it is the UK-specific whole picture: degradation-adjusted range **plus** personalised running cost (UK tariffs, VED, the 3p/mile eVED from April 2028, petrol comparator), journey simulation, and the AI advisor. Positioning line: *"The only UK site that turns physics-based range into what it costs you."* Every feature decision should reinforce the cost + personalisation layer, since range-alone is contested ground.

Core differentiators:
1. **Physics-honest numbers** — every range and cost figure is computed by a validated vehicle energy model, not WLTP or naive division. The model is authored and validated by a BEV powertrain researcher against laboratory test data.
2. **Degradation-adjusted** — used cars are modelled at their actual age/mileage state of health, calibrated against public fleet telemetry studies.
3. **Personalised** — the user's life (miles, charging situation, region, season) drives the answer.
4. **AI advisor** — natural-language front door; the LLM extracts parameters and narrates results but NEVER generates numbers. All numbers come from the physics engine.
5. **Honest verdicts** — the site will say "an EV isn't right for you" when the numbers say so.

Business model: SEO traffic (programmatic model pages + question pages) → engagement tools → monetisation via energy-tariff referrals, charger-installer/gully leads, car-buying affiliate links, display ads, and email list capture.

---

## 2. Tech stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 15 (App Router, TypeScript) | SSG/ISR for model pages, edge functions for API |
| Hosting | Vercel Pro | Hobby tier prohibits commercial use |
| Database | Supabase (Postgres) | Free tier at launch |
| Styling | Tailwind CSS | Design tokens defined in §9 |
| AI | Claude API via `@anthropic-ai/sdk` | Haiku for extraction/routing, Sonnet for user-facing answers; prompt caching ON |
| Weather | Open-Meteo (free, no key) | Journey twin ambient temperature |
| Email | Resend (free tier) | Plan emails + list capture |
| Analytics | Plausible or Vercel Analytics | Cookieless preferred |

Environment variables (`.env.local`, mirrored in Vercel):
```
ANTHROPIC_API_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
ADVISOR_FREE_QUESTION_LIMIT=3
```

---

## 3. MVP scope

### In scope (v1.0)
- **F1 — Model pages**: one programmatic page per model-year variant (15 launch vehicles, ~60 model-year pages).
- **F2 — Personalise panel**: age/mileage, annual miles, charging-situation inputs recomputing range + cost live on every model page.
- **F3 — Journey twin (simple)**: origin/destination distance + month → simulated arrival state of charge, charging-stop verdict, door-to-door energy cost.
- **F4 — AI advisor**: chat interface, tool-calling architecture, 3 free questions then email gate.
- **F5 — Question pages**: 20 "real life, real answers" pages (one per high-volume everyday query).
- **F6 — Methodology page**: full equations, data sources, validation statement, author credentials.
- **F7 — Monetisation wiring**: affiliate link slots, lead-capture forms, email signup.

### Deferred (do NOT build in v1)
- v1.1: EV X-ray animation, week simulator, comparison pages.
- v2: postcode gully/kerbside checker, saved accounts, price-drop alerts, VIN-specific battery checks.

---

## 4. Supabase schema

```sql
-- Static vehicle catalogue
create table vehicles (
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
create table degradation_profiles (
  id serial primary key,
  chemistry text not null,
  thermal_mgmt text not null,
  annual_pct_base numeric not null,      -- e.g. 1.9
  annual_pct_fastcharge numeric not null,-- e.g. 3.0 (heavy DC use)
  floor_pct numeric not null default 75, -- asymptotic floor for the model
  source text not null                   -- citation string shown on site
);

-- Energy prices, refreshed quarterly by hand or script
create table tariffs (
  id serial primary key,
  key text unique not null,              -- 'ev_offpeak', 'standard_cap', 'public_slow', 'public_rapid'
  label text not null,
  pence_per_kwh numeric not null,
  source text,
  valid_from date not null
);

-- Everyday question pages (F5)
create table questions (
  id serial primary key,
  slug text unique not null,
  question text not null,
  short_answer text not null,            -- one honest sentence
  body_md text not null,                 -- full answer with physics
  category text,                         -- 'charging','winter','cost','practical'
  funnel text                            -- 'tariff','installer','battery_check','none'
);

-- Advisor sessions & rate limiting
create table advisor_sessions (
  id uuid primary key default gen_random_uuid(),
  anon_id text not null,                 -- cookie/localStorage id
  email text,
  question_count int default 0,
  extracted_profile jsonb,               -- structured life facts
  created_at timestamptz default now()
);

-- Leads and email list
create table leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  kind text not null,                    -- 'newsletter','installer','tariff','plan_email'
  payload jsonb,                         -- e.g. the simulated plan
  consented boolean not null default false,
  created_at timestamptz default now()
);
```

Row-level security: public read on `vehicles`, `degradation_profiles`, `tariffs`, `questions`; inserts to `leads` and `advisor_sessions` via edge functions with the service role only.

---

## 5. Physics engine (`/lib/physics/`)

**Contract: one pure, deterministic, unit-tested TypeScript module.** No I/O, no randomness. Every feature (model pages, journey twin, advisor tools) calls the same functions. This is the site's crown jewel and must be testable against the author's Simulink reference outputs.

### 5.1 Core power model

```ts
interface DriveConditions {
  speed_mph: number;
  ambient_c: number;
  rain: boolean;          // adds rolling resistance multiplier
  payload_kg: number;     // passengers + luggage
  preheated: boolean;     // cabin conditioned while on charge
}

interface VehicleParams { /* mirrors vehicles table row */ }

function powerDraw(v: VehicleParams, c: DriveConditions): PowerBreakdown
```

Equations (v is speed in m/s, standard longitudinal model):
- `P_aero = 0.5 * rho(ambient) * Cd * A * v^3`
- `P_roll = Crr * m_total * g * v` (× 1.1 in rain)
- `P_drivetrain = (P_aero + P_roll) * (1/eta_dt − 1)`
- `P_hvac`: heat-pump vs PTC lookup vs ambient; PTC ≈ `clamp((16 − T) × 180 W, 0, 4000)` + 320 W base aux; heat pump ≈ 45% of PTC demand above −5 °C. Preheated journeys halve the first-30-minute HVAC draw.
- Efficiency `mi_per_kwh = v_mph / (P_total / 1000)`.

Return a `PowerBreakdown { aero, rolling, drivetrain, hvac, aux, total }` so the future X-ray feature consumes the same output.

### 5.2 Degradation model

```ts
function stateOfHealth(v: VehicleParams, ageYears: number, odometerMi: number,
                       fastChargeHeavy: boolean): number  // returns 0.75–1.00
```
Exponential-approach model: `SoH = floor + (1 − floor) * exp(−k * ageYears)` with `k` fitted so year-1 loss matches the profile's `annual_pct` figures. Blend age and mileage (weight 70/30). Clamp to the profile floor. **Every constant must carry a source comment.**

### 5.3 Journey simulation

```ts
function simulateJourney(v: VehicleParams, soh: number, legs: JourneyLeg[],
                         startSoc: number): JourneyResult
```
A leg = distance, average speed, ambient, rain. Integrate energy per leg; if SoC would fall below 10%, insert a charging stop (rapid, 20→80% at the vehicle's DC curve approximated as flat `dc_max_kw × 0.75`); return SoC trace, stops, duration, cost at each tariff.

### 5.4 Cost model

```ts
function monthlyCost(v, soh, milesPerYear, tariffKey, includePayPerMile2028: boolean): CostResult
```
Energy + VED + (from tax year 2028/29) 3p/mile eVED. Petrol comparator: user-selectable mpg (default 40) at a configurable pence-per-litre constant stored in `tariffs`.

### 5.5 Validation requirement

`/lib/physics/__tests__/` must include fixture tests comparing `powerDraw` output at 30/50/70 mph, −5/10/20 °C against reference values exported from the author's validated Simulink model (CSV fixtures in `/fixtures/simulink/`). CI fails if error > 5%. The methodology page may only claim the validation error actually achieved.

---

## 6. Pages & routes

```
/                               Home: value prop, advisor entry, featured models
/cars                           Model index, filterable
/cars/[slug]                    Model-year page (F1+F2+F3) — the SEO workhorse
/ask                            AI advisor full-page (F4)
/questions                      Question index
/questions/[slug]               One everyday question (F5)
/methodology                    Equations, sources, validation, author (F6)
/2028-mileage-tax               Standalone eVED explainer + calculator (links to wattsdue.com tool)
/api/advisor                    Edge function: advisor orchestration
/api/simulate                   Edge function: physics engine endpoint (rate-limited)
/api/lead                       Edge function: lead/email capture
```

Model page structure (`/cars/[slug]`), top to bottom:
1. H1 + one-line honest summary + trust badge strip.
2. Real range block: mild / winter / motorway / SoH cards + range-vs-temperature curve (SVG, computed client-side from the engine).
3. Personalise panel (three inputs, live recompute).
4. Cost block: now / from-2028 / petrol comparator + verdict sentence.
5. Journey twin widget (collapsed by default).
6. Funnel buttons: tariff referral, battery-check affiliate, "check my street" lead form.
7. Methodology footnote linking to /methodology.

SEO: SSG with ISR (revalidate weekly). Title pattern: `"{Year} {Make} {Model} real range & running cost (2026 data)"`. JSON-LD: `Vehicle` + `FAQPage` on question blocks. XML sitemap. OpenGraph image generated per model via `@vercel/og` showing the winter-range number.

---

## 7. AI advisor (F4) — detailed spec

### 7.1 Architecture

```
User message
  → Edge function /api/advisor
    → Claude Haiku 4.5: extract/patch structured profile (JSON only)
    → Server code: run physics engine + Supabase queries per intent
    → Claude Sonnet: narrate results in plain English (numbers passed in, never generated)
  → Stream response to client
```

Hard rule enforced in code, not just prompts: **the Sonnet call receives computed numbers as context and its system prompt forbids introducing any figure not present in that context.** A post-response regex check flags responses containing numeric ranges/costs that don't appear in the tool payload; flagged responses are regenerated once, then fall back to a template.

### 7.2 Extraction schema (Haiku)

```ts
interface UserProfile {
  region?: string;               // free text, e.g. 'Leeds'
  weekly_miles?: number;         // estimate from described life
  journey_pattern?: string[];    // ['night_commute_8mi', 'school_run_6mi', ...]
  home_charging?: 'driveway' | 'on_street' | 'none' | 'unknown';
  budget_gbp?: number;
  household?: string;            // 'kids', 'tows_caravan', etc.
  current_car?: string;
  season_concern?: 'winter' | null;
}
```
Prompt: "Extract only what the user stated or clearly implied. Never invent. Return JSON only." Profile persists per `advisor_sessions.extracted_profile` and is patched each turn.

### 7.3 Server-side tools (plain functions, not model-side tool_use in v1)

- `recommendVehicles(profile)` — filter `vehicles` by budget/needs, score by (winter range ÷ weekly need), return top 3 with computed figures.
- `simulateWeek(profile, vehicle)` — expand `journey_pattern` into legs, call `simulateJourney`.
- `costCompare(profile, vehicle)` — `monthlyCost` vs their current car.
Intent routing in v1 is keyword + profile-completeness based (simple switch); upgrade to model-side tool_use in v1.1.

### 7.4 Narration call (Sonnet)

System prompt requirements:
- Warm, plain English, no jargon; lead with the direct answer.
- One recommendation, not a list, unless asked.
- Always include the honest caveat computed by the tools (e.g. `charging_risk` field).
- Never state a number absent from the provided `results` JSON.
- If the numbers say an EV doesn't fit, say so plainly and explain what would change the answer.
- End with at most one follow-up question or one suggested action.

Prompt caching: static system prompt + vehicle context marked as cache breakpoints.

### 7.5 Cost & abuse controls

- `ADVISOR_FREE_QUESTION_LIMIT=3` per `anon_id` per day; then email gate ("Save this plan and keep asking — free").
- Max 8 turns per session, 700-token output cap, 30 req/hour/IP on the edge function.
- All physics results cached in-memory per session; identical questions return cached narration.
- Log token usage per session to `advisor_sessions` for cost monitoring.

### 7.6 UX

Chat panel matching the approved mockup: user bubble, advisor reply, embedded result card (vehicle, winter range, weekly need, cost delta, honest caveat), action buttons (Check my street → lead form; Simulate my week → week view v1.1 placeholder → journey twin in v1; Email me this plan → lead capture with plan JSON). Suggestion chips seeded from `questions` table. Disclaimer line under input: "Answers are computed by a validated physics model; the AI only explains them."

---

## 8. Launch vehicle list (15)

Prioritised for used-market search volume and data availability:

1. Nissan Leaf 40 kWh (2018–22) — air-cooled, PTC → shows honest degradation story
2. Nissan Leaf e+ 62 kWh (2019–22)
3. Renault Zoe ZE50 (2019–24)
4. Kia e-Niro 64 kWh (2019–22)
5. Hyundai Kona Electric 64 kWh (2018–23)
6. MG ZS EV 44.5 kWh (2019–21)
7. MG5 EV Long Range 61 kWh (2021–23)
8. VW ID.3 Pro 58 kWh (2020–24)
9. Tesla Model 3 Standard Range+ (2019–23)
10. Tesla Model 3 Long Range (2019–23)
11. BMW i3 42 kWh (2018–22)
12. Peugeot e-208 50 kWh (2019–23)
13. Vauxhall Corsa-e 50 kWh (2020–23)
14. VW e-Golf 35.8 kWh (2017–20)
15. Kia Soul EV 64 kWh (2020–23)

Seed data task: populate `vehicles` from manufacturer specifications; every row's coefficients reviewed by the author before launch. `typical_used_price_gbp` refreshed monthly by hand in v1.

## 9. Design system

Follow the approved mockups: flat surfaces, generous whitespace, serif display headlines, sans body; teal `#0F6E56` primary, amber for caveats, red only for genuine risk; range-vs-temperature curve on every model page; credibility strip (validated model / methodology / data sources) sitewide in the footer; trust badges only for claims that are literally true at deploy time.

## 10. Monetisation wiring (v1)

- Tariff referral buttons → configurable outbound URLs (start with supplier referral links; comparison-service affiliate later). `rel="sponsored"`, click-tracked.
- Battery-check affiliate slot on model pages (placeholder until programme approved).
- "Check my street" → `leads(kind='installer')` form: postcode + email + consent checkbox (GDPR: named purpose, double opt-in via Resend).
- AdSense: two slots max per page (below fold on model pages, none on /ask). Migrate networks at 50k sessions.
- Every advisor plan email footer carries the newsletter opt-in.

## 11. Credibility rules (non-negotiable)

- No claim ships unless literally true on deploy day. "Peer-reviewed methods" only after publication; until then "methodology published in full".
- The validation error shown on /methodology is the actual CI fixture result.
- Every constant in the physics module carries a source comment; /methodology lists them all.
- The advisor must be able to answer "how do you know?" for any number (link to methodology).

## 12. Build order (milestones)

1. **M1 — Skeleton + engine (week 1):** Next.js scaffold, Supabase schema + seed script for 5 vehicles, physics module with fixture tests passing.
2. **M2 — Model pages (week 2):** `/cars/[slug]` full layout, personalise panel, range curve, SEO plumbing. Deploy to Vercel.
3. **M3 — Journey twin + questions (week 3):** simulateJourney UI, 20 question pages, methodology page. Seed remaining 10 vehicles.
4. **M4 — AI advisor (week 4):** /api/advisor pipeline, chat UI, rate limits, email gate, plan emails.
5. **M5 — Monetisation + launch (week 5):** referral links, lead forms, analytics, sitemap submission, AdSense slots. Soft-launch to EV forums with the journey twin as the hook.

Definition of done for v1: all fixture tests pass, Lighthouse ≥ 90 on model pages, advisor cost per conversation logged and < £0.10, zero untrue credibility claims.
