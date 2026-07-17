import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { getQuestion, getQuestions } from "@/lib/data/catalogue";

// F5 question page (SPEC §6). SSG + weekly ISR, FAQPage JSON-LD, answer rendered
// from the seeded markdown body.

export const revalidate = 604800;
export const dynamicParams = false;

export async function generateStaticParams() {
  const questions = await getQuestions();
  return questions.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const q = await getQuestion(slug);
  if (!q) return { title: "Question not found — HonestRange" };
  return {
    title: `${q.question} | HonestRange`,
    description: q.short_answer,
  };
}

export default async function QuestionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const q = await getQuestion(slug);
  if (!q) notFound();

  const html = await marked.parse(q.body_md);

  // FAQPage JSON-LD (SPEC §6). Uses the honest short answer as the answer text.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.short_answer },
      },
    ],
  };

  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        Real life, real answers
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-gray-900">
        {q.question}
      </h1>
      <p className="mt-4 rounded-md bg-primary/5 px-4 py-3 text-lg font-medium text-gray-900">
        {q.short_answer}
      </p>

      <article
        className="prose-basic mt-6"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      <footer className="mt-10 flex flex-wrap gap-3 border-t border-gray-200 pt-6 text-sm">
        <Link
          href="/cars"
          className="rounded-md bg-primary px-4 py-2 font-medium text-white"
        >
          See real range & cost by car
        </Link>
        <Link
          href="/questions"
          className="rounded-md border border-gray-300 px-4 py-2 font-medium text-gray-700"
        >
          More questions
        </Link>
      </footer>
    </main>
  );
}
