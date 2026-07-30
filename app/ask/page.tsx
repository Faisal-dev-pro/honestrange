import type { Metadata } from "next";
import { getQuestions } from "@/lib/data/catalogue";
import { AdvisorChat } from "@/components/advisor/AdvisorChat";

export const metadata: Metadata = {
  title: "Ask the HonestRange advisor — is an EV right for you?",
  description:
    "Describe your life and get an honest, physics-backed answer on which used EV fits, what it'll really cost, and whether it's worth it.",
};

export default async function AskPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  // Suggestion chips seeded from the questions table (SPEC §7.6).
  const questions = await getQuestions();
  const chips = questions.slice(0, 4).map((q) => q.question);

  // Handed over from the home advisor teaser. Capped so a crafted link can't
  // stuff the box; it only prefills, so nothing is sent until the user chooses.
  const { q } = await searchParams;
  const initialInput = (q ?? "").slice(0, 300);

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col px-4 py-6">
      <header className="mb-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          The advisor
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-gray-900">
          Tell me about your life — I&apos;ll tell you the honest numbers.
        </h1>
      </header>
      <AdvisorChat chips={chips} initialInput={initialInput} />
    </main>
  );
}
