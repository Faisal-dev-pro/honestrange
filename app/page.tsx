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
import { Navbar } from "@/components/home/Navbar";
import { HeroStage, type HeroStat } from "@/components/home/HeroStage";
import { Reveal, FadeUp } from "@/components/home/Reveal";
import { ModelGrid, type FeaturedCar } from "@/components/home/ModelGrid";
import { AdvisorTeaser } from "@/components/home/AdvisorTeaser";
import { PageTransition } from "@/components/home/PageTransition";

// v5: Light-theme homepage. White backgrounds, professional cards, refined
// typography. Inspired by Carwow's content-focused approach but elevated
// with better visual hierarchy, subtle gradients, and polished cards.
//
// Every figure on this page is computed by the physics engine (CLAUDE.md rule 1).
// Claims limited to what is literally true today (SPEC ss11).

export const revalidate = 604800; // weekly

export const metadata: Metadata = {
  title: "HonestRange: Real EV Range & Running Cost (UK 2026)",
  description:
    "Physics-based real-world range estimates for 15 used electric vehicles. Degradation-adjusted and tailored to individual usage. Not based on WLTP figures. Transparent, data-driven results.",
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
    if (!profile) continue;

    const input = defaultInput(row.year_from);
    input.charging = "driveway";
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

/** Build hero stats from the first car in the catalogue. */
function heroStats(cars: FeaturedCar[]): HeroStat[] {
  const first = cars[0];
  if (!first) {
    return [
      { label: "Winter range", value: "---", unit: "mi", note: "Computed from physics" },
      { label: "Monthly cost", value: "---", unit: "/mo", note: "Home off-peak" },
      { label: "Models", value: "---", unit: "", note: "UK used EVs" },
      { label: "Open source", value: "100", unit: "%", note: "Methodology published" },
    ];
  }
  return [
    {
      label: "Winter range",
      value: String(Math.round(first.winter_range_mi)),
      unit: "mi",
      note: `${first.year_from} ${first.make} ${first.model}`,
    },
    {
      label: "Monthly cost",
      value: `£${Math.round(first.monthly_cost_gbp)}`,
      unit: "/mo",
      note: "Home off-peak charging",
    },
    {
      label: "Models",
      value: String(cars.length),
      unit: "",
      note: "UK used EVs computed",
    },
    {
      label: "Open source",
      value: "100",
      unit: "%",
      note: "Methodology published in full",
    },
  ];
}

/** Pick a spread of questions across the four categories (SPEC ss4). */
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
    if (!addedThisRound) break;
  }
  return out;
}

const ADVISOR_CHIPS = [
  "Will an EV cover my commute?",
  "No driveway, is it worth it?",
  "What does winter cost me?",
];

export default async function Home() {
  const [cars, questions] = await Promise.all([featuredCars(), getQuestions()]);
  const featuredQuestions = pickFeaturedQuestions(questions, 4);
  const stats = heroStats(cars);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <PageTransition>
        <main>
          {/* 1. Hero */}
          <HeroStage stats={stats} />

          {/* 2. Featured models */}
          <section className="bg-gray-50/80 py-20">
            <div className="mx-auto max-w-6xl px-5">
              <FadeUp>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                      Featured models
                    </h2>
                    <p className="mt-2 max-w-xl text-gray-500">
                      Winter range and running costs are calculated for vehicles at typical used ages, assuming home off-peak charging. All figures are model-derived.
                    </p>
                  </div>
                  <Link
                    href="/cars"
                    className="group flex items-center gap-1 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                  >
                    View all models
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    >
                      <path
                        d="M6 4L10 8L6 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </FadeUp>

              <ModelGrid cars={cars.slice(0, 6)} />
            </div>
          </section>

          {/* 3. Advisor */}
          <section className="bg-white py-20">
            <FadeUp className="mx-auto max-w-2xl px-5 text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-700">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1.5v4M7 8.5v4M1.5 7h4M8.5 7h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                AI Advisor
              </div>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Focus on your driving habits, not just vehicle specifications
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-gray-500">
                Provide information about your driving patterns. The advisor explains the outcomes generated by the physics model and does not fabricate data.
              </p>
              <div className="mt-8">
                <AdvisorTeaser chips={ADVISOR_CHIPS} />
              </div>
            </FadeUp>
          </section>

          {/* 4. Questions */}
          <section className="bg-gray-50/80 py-20">
            <div className="mx-auto max-w-6xl px-5">
              <FadeUp>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                      Real life, real answers
                    </h2>
                    <p className="mt-2 max-w-xl text-gray-500">
                      Frequently asked questions are addressed using physics-based analysis rather than subjective opinions.
                    </p>
                  </div>
                  <Link
                    href="/questions"
                    className="group flex items-center gap-1 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                  >
                    All questions
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    >
                      <path
                        d="M6 4L10 8L6 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </FadeUp>

              <Reveal className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {featuredQuestions.map((q) => (
                  <Link
                    key={q.slug}
                    href={`/questions/${q.slug}`}
                    className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition-all duration-200 hover:shadow-md hover:ring-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                  >
                    <p className="font-semibold leading-snug text-gray-900">
                      {q.question}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">
                      {q.short_answer}
                    </p>
                    <div className="mt-auto flex items-center gap-1 pt-4 text-sm font-medium text-emerald-600 transition-colors duration-150 group-hover:text-emerald-700">
                      <span>Read more</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                      >
                        <path
                          d="M6 4L10 8L6 12"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </Link>
                ))}
              </Reveal>
            </div>
          </section>

          {/* 5. Guides */}
          <section className="bg-white py-20">
            <div className="mx-auto max-w-6xl px-5">
              <FadeUp>
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                      Guides &amp; data
                    </h2>
                    <p className="mt-2 max-w-xl text-gray-500">
                      Comprehensive articles on electric vehicle ownership, including range, cost, charging, and additional topics.
                    </p>
                  </div>
                  <Link
                    href="/guides"
                    className="group flex items-center gap-1 text-sm font-semibold text-emerald-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                  >
                    All guides
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    >
                      <path
                        d="M6 4L10 8L6 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </FadeUp>

              <Reveal className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Link
                  href="/guides/ev-range-explained"
                  className="group flex flex-col rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-100 transition-all duration-200 hover:shadow-md hover:ring-gray-200"
                >
                  <span className="inline-flex w-fit items-center rounded-full bg-gradient-to-r from-sky-500 to-sky-700 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Range
                  </span>
                  <p className="mt-3 font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                    Real electric vehicle range explained
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Key factors influencing distance per charge.
                  </p>
                </Link>
                <Link
                  href="/guides/ev-vs-petrol-cost-uk"
                  className="group flex flex-col rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-100 transition-all duration-200 hover:shadow-md hover:ring-gray-200"
                >
                  <span className="inline-flex w-fit items-center rounded-full bg-gradient-to-r from-emerald-500 to-emerald-700 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Cost
                  </span>
                  <p className="mt-3 font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                    Electric vehicle versus petrol running costs
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    A transparent comparison based on charging location.
                  </p>
                </Link>
                <Link
                  href="/data/real-vs-wltp-range-gap"
                  className="group flex flex-col rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-100 transition-all duration-200 hover:shadow-md hover:ring-gray-200"
                >
                  <span className="inline-flex w-fit items-center rounded-full bg-gradient-to-r from-sky-500 to-sky-700 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Data
                  </span>
                  <p className="mt-3 font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                    Real versus WLTP range gap
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Ranking electric vehicles by the extent of discrepancy between official and actual range.
                  </p>
                </Link>
                <Link
                  href="/data/model-vs-owner-efficiency"
                  className="group flex flex-col rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-100 transition-all duration-200 hover:shadow-md hover:ring-gray-200"
                >
                  <span className="inline-flex w-fit items-center rounded-full bg-gradient-to-r from-sky-500 to-sky-700 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Data
                  </span>
                  <p className="mt-3 font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                    Model versus owner-reported efficiency
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Physics-model predictions compared with real-world figures from UK EV owners.
                  </p>
                </Link>
              </Reveal>
            </div>
          </section>

          {/* 6. Journey twin */}
          <section className="bg-white py-20">
            <FadeUp className="mx-auto max-w-6xl px-5">
              <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-700 p-8 sm:p-12">
                <div className="max-w-lg">
                  <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Will it do your journey?
                  </h2>
                  <p className="mt-3 text-emerald-100">
                    Input your trip details and month. The journey twin simulates arrival charge, required charging stops, and total energy cost from departure to destination.
                  </p>
                  <Link
                    href="/cars"
                    className="mt-6 inline-flex items-center rounded-xl bg-white px-7 py-3.5 text-[15px] font-bold text-emerald-700 shadow-sm transition-all duration-150 hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-700"
                  >
                    Try it on any model
                  </Link>
                </div>
              </div>
            </FadeUp>
          </section>

          {/* 6. Credibility strip */}
          <section className="border-y border-gray-100 bg-gray-50/50 py-8">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 text-center">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Physics-based estimates
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Degradation-adjusted results
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <Link
                  href="/methodology"
                  className="font-medium text-emerald-600 underline decoration-emerald-600/30 underline-offset-2 hover:text-emerald-700"
                >
                  Fully published methodology
                </Link>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                No affiliations with manufacturers
              </div>
            </div>
          </section>
        </main>

        {/* 7. Footer */}
        <footer className="bg-gray-900 py-16 text-gray-400">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
              <div className="max-w-xs">
                <p className="text-lg font-bold tracking-tight text-white">
                  Honest<span className="text-emerald-400">Range</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  Physics-based range and running cost estimates for UK used electric vehicles, developed by a battery electric vehicle powertrain researcher.
                </p>
              </div>

              <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
                <nav className="grid grid-cols-1 gap-y-3 text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Explore</p>
                  <Link href="/cars" className="transition-colors hover:text-white">
                    Models
                  </Link>
                  <Link href="/compare" className="transition-colors hover:text-white">
                    Compare
                  </Link>
                  <Link href="/questions" className="transition-colors hover:text-white">
                    Questions
                  </Link>
                  <Link href="/guides" className="transition-colors hover:text-white">
                    Guides
                  </Link>
                  <Link href="/ask" className="transition-colors hover:text-white">
                    Advisor
                  </Link>
                  <Link href="/methodology" className="transition-colors hover:text-white">
                    Methodology
                  </Link>
                </nav>

                <nav className="grid grid-cols-1 gap-y-3 text-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Legal</p>
                  <Link href="/privacy" className="transition-colors hover:text-white">
                    Privacy policy
                  </Link>
                  <Link href="/terms" className="transition-colors hover:text-white">
                    Terms and conditions
                  </Link>
                  <Link href="/cookies" className="transition-colors hover:text-white">
                    Cookie policy
                  </Link>
                  <a href="mailto:contact@honestrange.co.uk" className="transition-colors hover:text-white">
                    contact@honestrange.co.uk
                  </a>
                </nav>
              </div>
            </div>

            <div className="mt-10 border-t border-gray-800 pt-8">
              <p className="max-w-xl text-xs leading-relaxed text-gray-500">
                A personal project. Not affiliated with, or endorsed by, any
                vehicle manufacturer.
              </p>
              <p className="mt-3 text-xs text-gray-600">
                © 2026 HonestRange
              </p>
            </div>
          </div>
        </footer>
      </PageTransition>
    </div>
  );
}
