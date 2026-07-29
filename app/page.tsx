import type { Metadata } from "next";
import Link from "next/link";
import {
  getDegradationProfiles,
  getQuestions,
  getTariffs,
  getVehicles,
  type QuestionRow,
} from "@/lib/data/catalogue";
import { matchProfile, toTariffRates, toVehicleParams } from "@/lib/data/adapters";
import { defaultInput, derive } from "@/lib/cars/derive";
import { HeroStage } from "@/components/home/HeroStage";
import { Reveal, FadeUp } from "@/components/home/Reveal";
import { ModelGrid, type FeaturedCar } from "@/components/home/ModelGrid";
import { AdvisorTeaser } from "@/components/home/AdvisorTeaser";
import { PageTransition } from "@/components/home/PageTransition";

// Home (SPEC §6): value prop, featured models, everyday answers, journey-twin
// teaser, credibility strip, advisor entry, footer. Dark premium surface per
// design-system/MASTER.md.
//
// Every figure on this page is computed by the physics engine (CLAUDE.md rule 1)
// — the featured cards call the same derive() the model pages use, and the hero
// panels import their constants straight from lib/physics/constants.ts rather
// than transcribing them.
//
// Claims are limited to what is literally true today (SPEC §11): "computed",
// "physics-based", "published in full". Never "validated", never "peer-reviewed",
// and no validation-error figure — the Simulink reference data does not exist yet
// (CLAUDE.md rule 1, open item).

export const revalidate = 604800; // weekly, matching the model pages

export const metadata: Metadata = {
  title: "HonestRange — real EV range & running cost, computed not copied",
  description:
    "The only UK site that turns physics-based range into what it costs you. Degradation-adjusted range and personalised running cost for used electric cars.",
};

/** Engine-computed headline figures for the featured strip. */
async function featuredCars(): Promise<FeaturedCar[]> {
  const [vehicles, tariffRows, profiles] = await Promise.all([
    getVehicles(),
    getTariffs(),
    getDegradationProfiles(),
  ]);
  const tariffs = toTariffRates(tariffRows);

  const cards: FeaturedCar[] = [];
  for (const row of vehicles) {
    const profile = matchProfile(profiles, row.chemistry, row.thermal_mgmt);
    if (!profile) continue; // no degradation data → never guess (SPEC §11)

    const input = defaultInput(row.year_from);
    input.charging = "driveway"; // home off-peak
    const d = derive(toVehicleParams(row), profile, tariffs, input);
    const winter = d.rangeCards.find((c) => c.key === "winter")?.miles ?? 0;

    cards.push({
      slug: row.slug,
      make: row.make,
      model: row.model,
      variant: row.variant,
      year_from: row.year_from,
      winter_range_mi: winter,
      monthly_cost_gbp: d.costNow.monthly_total_gbp,
    });
  }
  return cards;
}

/** Pick a spread of questions across the four categories (SPEC §4). */
function pickFeaturedQuestions(all: QuestionRow[], n: number): QuestionRow[] {
  const order = ["cost", "winter", "charging", "practical"] as const;
  const buckets = order.map((c) => all.filter((q) => q.category === c));
  const out: QuestionRow[] = [];
  for (let i = 0; out.length < n; i++) {
    let addedThisRound = false;
    for (const bucket of buckets) {
      if (bucket[i] && out.length < n) {
        out.push(bucket[i]);
        addedThisRound = true;
      }
    }
    if (!addedThisRound) break; // buckets exhausted
  }
  return out;
}

const ADVISOR_CHIPS = [
  "Will an EV cover my commute?",
  "I've got no driveway — is it still worth it?",
  "What will it cost me in winter?",
];

export default async function Home() {
  const [cars, questions] = await Promise.all([featuredCars(), getQuestions()]);
  const featuredQuestions = pickFeaturedQuestions(questions, 4);

  return (
    <div className="bg-hr-void text-hr-text">
      <PageTransition>
        <main>
        {/* 1. Hero configurator */}
        <HeroStage />

        {/* 2. Featured models */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <FadeUp className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold text-hr-text">
                Real numbers, real cars
              </h2>
              <p className="mt-2 max-w-2xl text-hr-dim">
                Winter range and running cost at typical used age and mileage, on
                home off-peak charging. Computed, not quoted.
              </p>
            </div>
            <Link
              href="/cars"
              className="rounded-md text-sm font-medium text-hr-energy underline decoration-hr-energy/40 underline-offset-4 transition-colors hover:decoration-hr-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
            >
              All models
            </Link>
          </FadeUp>

          <ModelGrid cars={cars.slice(0, 6)} />
        </section>

        {/* 3. Advisor teaser */}
        <section className="relative overflow-hidden border-y border-hr-border/60 bg-hr-surface/20 py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[720px] -translate-x-1/2 rounded-full opacity-60"
            style={{
              background:
                "radial-gradient(closest-side, rgba(20,224,160,0.16), rgba(20,224,160,0) 70%)",
            }}
          />
          <FadeUp className="relative mx-auto max-w-2xl px-5">
            <h2 className="text-center font-display text-3xl font-bold text-hr-text">
              Describe your life, not your spec sheet
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-hr-dim">
              Tell the advisor how you actually drive. It explains the numbers the
              physics model works out — it never invents them.
            </p>
            <div className="mt-8">
              <AdvisorTeaser chips={ADVISOR_CHIPS} />
            </div>
          </FadeUp>
        </section>

        {/* 4. Real life, real answers */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <FadeUp className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl font-bold text-hr-text">
              Real life, real answers
            </h2>
            <Link
              href="/questions"
              className="rounded-md text-sm font-medium text-hr-energy underline decoration-hr-energy/40 underline-offset-4 transition-colors hover:decoration-hr-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
            >
              All questions
            </Link>
          </FadeUp>

          <Reveal className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredQuestions.map((q) => (
              <Link
                key={q.slug}
                href={`/questions/${q.slug}`}
                className="flex h-full flex-col rounded-2xl border border-hr-border/70 bg-hr-surface/50 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-hr-energy/50 hover:shadow-[0_0_50px_-12px_rgba(20,224,160,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
              >
                <p className="font-medium leading-snug text-hr-text">
                  {q.question}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-hr-dim">
                  {q.short_answer}
                </p>
              </Link>
            ))}
          </Reveal>
        </section>

        {/* 5. Journey twin teaser */}
        <section className="mx-auto max-w-3xl px-5 pb-20 text-center">
          <FadeUp>
            <h2 className="font-display text-3xl font-bold text-hr-text">
              Will it actually do your journey?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-hr-dim">
              Put in a trip and a month, and the journey twin simulates your
              arrival charge, any charging stops, and what the energy costs — door
              to door.
            </p>
            <Link
              href="/cars"
              className="mt-7 inline-block rounded-lg bg-hr-energy px-6 py-3 font-medium text-hr-void transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void active:scale-[0.98]"
            >
              Try it on any model
            </Link>
          </FadeUp>
        </section>

        {/* 6. Credibility strip — SPEC §11: only claims true on deploy day.
             No "validated", no error figure: the reference data isn't in yet. */}
        <section className="border-y border-hr-border/60 bg-hr-surface/20 py-8">
          <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-5 gap-y-3 px-5 text-center text-sm text-hr-dim">
            <li>Physics-based estimates</li>
            <li aria-hidden className="text-hr-border">
              ·
            </li>
            <li>Degradation-adjusted</li>
            <li aria-hidden className="text-hr-border">
              ·
            </li>
            <li>
              <Link
                href="/methodology"
                className="rounded-md text-hr-energy underline decoration-hr-energy/40 underline-offset-4 transition-colors hover:decoration-hr-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
              >
                Methodology published in full
              </Link>
            </li>
            <li aria-hidden className="text-hr-border">
              ·
            </li>
            <li>No manufacturer affiliations</li>
          </ul>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="bg-hr-void py-14">
        <div className="mx-auto max-w-6xl px-5">
          <nav className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
            <Link
              href="/cars"
              className="rounded-md text-hr-dim transition-colors hover:text-hr-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
            >
              Models
            </Link>
            <Link
              href="/questions"
              className="rounded-md text-hr-dim transition-colors hover:text-hr-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
            >
              Real life, real answers
            </Link>
            <Link
              href="/ask"
              className="rounded-md text-hr-dim transition-colors hover:text-hr-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
            >
              Ask the advisor
            </Link>
            <Link
              href="/methodology"
              className="rounded-md text-hr-dim transition-colors hover:text-hr-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
            >
              Methodology
            </Link>
            <Link
              href="/2028-mileage-tax"
              className="rounded-md text-hr-dim transition-colors hover:text-hr-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
            >
              2028 mileage tax
            </Link>
          </nav>

          <div className="mt-8 border-t border-hr-border/60 pt-8">
            <p className="text-sm text-hr-dim">
              Built by a BEV powertrain researcher.{" "}
              <a
                href="https://github.com/Faisal-dev-pro"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md text-hr-energy underline decoration-hr-energy/40 underline-offset-4 transition-colors hover:decoration-hr-energy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hr-energy focus-visible:ring-offset-2 focus-visible:ring-offset-hr-void"
              >
                GitHub
              </a>
            </p>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-hr-dim/70">
              A personal project. Not affiliated with, or endorsed by, any
              vehicle manufacturer.
            </p>
            <p className="mt-4 text-sm text-hr-dim/60">© 2026 HonestRange</p>
          </div>
        </div>
      </footer>
      </PageTransition>
    </div>
  );
}
