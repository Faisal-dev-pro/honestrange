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
import { gbp2, miles } from "@/lib/format";

// Home (SPEC §6): value prop, featured models, everyday answers, journey-twin
// teaser, credibility strip, advisor entry, footer.
//
// Every figure on this page is computed by the physics engine (CLAUDE.md rule 1)
// — the featured cards call the same derive() the model pages use. Claims in the
// credibility strip are limited to what is literally true today (SPEC §11):
// "physics-based" and "published in full", never "validated" or "peer-reviewed".

export const revalidate = 604800; // weekly, matching the model pages

export const metadata: Metadata = {
  title: "HonestRange — real EV range & running cost, computed not copied",
  description:
    "The only UK site that turns physics-based range into what it costs you. Degradation-adjusted range and personalised running cost for used electric cars.",
};

interface FeaturedCar {
  slug: string;
  make: string;
  model: string;
  variant: string;
  year_from: number;
  winter_range_mi: number;
  monthly_cost_gbp: number;
}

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
  const featuredQuestions = pickFeaturedQuestions(questions, 6);

  return (
    <>
      <main>
        {/* 1. Hero */}
        <section className="mx-auto max-w-3xl px-5 pb-14 pt-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            HonestRange
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
            The only UK site that turns physics-based range into what it costs
            you.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Every number is computed by a physics model, not copied from a
            brochure. We&apos;ll say an EV isn&apos;t right for you when the
            numbers say so.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/cars"
              className="rounded-md bg-primary px-6 py-3 font-medium text-white"
            >
              Browse models
            </Link>
            <Link
              href="/ask"
              className="rounded-md border border-gray-300 px-6 py-3 font-medium text-gray-700 hover:bg-gray-50"
            >
              Ask the advisor
            </Link>
          </div>
        </section>

        {/* 2. Featured models */}
        <section className="mx-auto max-w-5xl px-5 py-12">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-gray-900">
              Real numbers, real cars
            </h2>
            <Link href="/cars" className="text-sm text-primary underline">
              All models
            </Link>
          </div>
          <p className="mt-2 text-gray-600">
            Winter range and running cost at typical used age and mileage, on
            home off-peak charging.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {cars.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/cars/${c.slug}`}
                  className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-4 hover:border-primary/40"
                >
                  <p className="text-xs uppercase tracking-wide text-gray-500">
                    {c.year_from} {c.make}
                  </p>
                  <p className="font-display text-lg font-semibold text-gray-900">
                    {c.model}
                  </p>
                  <p className="text-xs text-gray-500">{c.variant}</p>
                  <dl className="mt-4 space-y-2">
                    <div>
                      <dt className="text-xs text-gray-500">Winter range</dt>
                      <dd className="font-display text-xl font-bold text-gray-900">
                        {miles(c.winter_range_mi)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-gray-500">Running cost</dt>
                      <dd className="font-display text-xl font-bold text-primary">
                        {gbp2(c.monthly_cost_gbp)}
                        <span className="text-xs font-normal text-gray-500">
                          /mo
                        </span>
                      </dd>
                    </div>
                  </dl>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. Real life, real answers */}
        <section className="bg-gray-50 py-14">
          <div className="mx-auto max-w-5xl px-5">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-gray-900">
                Real life, real answers
              </h2>
              <Link href="/questions" className="text-sm text-primary underline">
                All questions
              </Link>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {featuredQuestions.map((q) => (
                <li key={q.slug}>
                  <Link
                    href={`/questions/${q.slug}`}
                    className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 hover:border-primary/40"
                  >
                    <p className="font-medium text-gray-900">{q.question}</p>
                    <p className="mt-2 text-sm text-gray-500">
                      {q.short_answer}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Journey twin teaser */}
        <section className="mx-auto max-w-3xl px-5 py-16 text-center">
          <h2 className="font-display text-2xl font-bold text-gray-900">
            Will it actually do your journey?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Put in a trip and a month, and the journey twin simulates your
            arrival charge, any charging stops, and what the energy costs —
            door to door.
          </p>
          <Link
            href="/cars"
            className="mt-6 inline-block rounded-md bg-primary px-6 py-3 font-medium text-white"
          >
            Try it on any model
          </Link>
        </section>

        {/* 5. Credibility strip */}
        <section className="border-y border-gray-200 bg-white py-6">
          <ul className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-5 text-center text-sm text-gray-500">
            <li>Physics-based estimates</li>
            <li aria-hidden>·</li>
            <li>Degradation-adjusted</li>
            <li aria-hidden>·</li>
            <li>
              <Link href="/methodology" className="text-primary underline">
                Methodology published in full
              </Link>
            </li>
            <li aria-hidden>·</li>
            <li>No manufacturer affiliations</li>
          </ul>
        </section>

        {/* 6. Advisor teaser */}
        <section className="mx-auto max-w-2xl px-5 py-16">
          <h2 className="text-center font-display text-2xl font-bold text-gray-900">
            Describe your life, not your spec sheet
          </h2>
          <p className="mt-3 text-center text-gray-600">
            Tell the advisor how you actually drive. It explains the numbers the
            physics model works out for you.
          </p>
          <Link
            href="/ask"
            className="mt-6 flex items-center justify-between rounded-md border border-gray-300 bg-white px-4 py-3 text-gray-400 hover:border-primary/40"
          >
            <span>Describe your driving, budget, charging…</span>
            <span className="ml-3 shrink-0 rounded-md bg-primary px-4 py-1.5 text-sm font-medium text-white">
              Ask
            </span>
          </Link>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {ADVISOR_CHIPS.map((chip) => (
              <Link
                key={chip}
                href="/ask"
                className="rounded-full border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
              >
                {chip}
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 py-10">
        <div className="mx-auto max-w-5xl px-5">
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/cars" className="text-gray-700 hover:text-primary">
              Models
            </Link>
            <Link href="/questions" className="text-gray-700 hover:text-primary">
              Real life, real answers
            </Link>
            <Link href="/methodology" className="text-gray-700 hover:text-primary">
              Methodology
            </Link>
            <Link
              href="/2028-mileage-tax"
              className="text-gray-700 hover:text-primary"
            >
              2028 mileage tax
            </Link>
          </nav>
          <p className="mt-6 text-sm text-gray-500">
            Built by a BEV powertrain researcher.{" "}
            <a
              href="https://github.com/Faisal-dev-pro"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              GitHub
            </a>
          </p>
          <p className="mt-2 text-sm text-gray-400">© 2026 HonestRange</p>
        </div>
      </footer>
    </>
  );
}
