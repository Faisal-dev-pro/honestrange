import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { getQuestion, getQuestions } from "@/lib/data/catalogue";
import { Navbar } from "@/components/home/Navbar";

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
  if (!q) return { title: "Question not found | HonestRange" };
  return {
    title: `${q.question} | HonestRange`,
    description: q.short_answer,
  };
}

// Category config for the coloured badge
const CATEGORY_CONFIG: Record<
  string,
  { label: string; gradient: string; icon: React.ReactNode }
> = {
  cost: {
    label: "Cost & tax",
    gradient: "from-emerald-500 to-emerald-700",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
        <path d="M10 2v16M14 5H8a3 3 0 000 6h4a3 3 0 010 6H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  winter: {
    label: "Winter & range",
    gradient: "from-sky-500 to-sky-700",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
        <path d="M10 2v16M2 10h16M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  charging: {
    label: "Charging",
    gradient: "from-amber-500 to-amber-700",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
        <path d="M11 2L3 12h7l-1 6 8-10h-7l1-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  practical: {
    label: "Practical",
    gradient: "from-violet-500 to-violet-700",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
        <path d="M12.6 5.3a1 1 0 000 1.4l.7.7a1 1 0 001.4 0l3.1-3.1a5 5 0 01-6.6 6.6L5.5 16.5a1.8 1.8 0 01-2.5-2.5l5.6-5.6a5 5 0 016.6-6.6L12.6 5.3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
};

/** Strip em dashes from text content */
function cleanDashes(text: string): string {
  return text
    .replace(/ — /g, ", ")
    .replace(/ —/g, ",")
    .replace(/— /g, ", ")
    .replace(/—/g, ", ");
}

export default async function QuestionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const q = await getQuestion(slug);
  if (!q) notFound();

  const cleanBody = cleanDashes(q.body_md);
  const cleanShort = cleanDashes(q.short_answer);
  const html = await marked.parse(cleanBody);

  const catCfg = CATEGORY_CONFIG[q.category];

  // FAQPage JSON-LD (SPEC §6).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: cleanShort },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero header */}
      <div className="relative overflow-hidden bg-white border-b border-gray-100">
        {/* Subtle dot pattern */}
        <div className="absolute inset-0 opacity-[0.03]" aria-hidden>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="qdots" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="0.8" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#qdots)" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-3xl px-5 py-12 pt-24">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-emerald-600">Home</Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <Link href="/questions" className="transition-colors hover:text-emerald-600">Questions</Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-gray-700 font-medium truncate max-w-[200px]">Answer</span>
          </nav>

          {/* Category badge */}
          {catCfg && (
            <div className="mb-4">
              <span className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${catCfg.gradient} px-3 py-1 text-xs font-semibold text-white`}>
                {catCfg.icon}
                {catCfg.label}
              </span>
            </div>
          )}

          {/* Question */}
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            {q.question}
          </h1>

          {/* Short answer highlight */}
          <div className="mt-6 rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5" aria-hidden>
                  <path d="M3 10l4.5 4.5L17 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 mb-1.5">
                  Short answer
                </p>
                <p className="text-lg font-semibold text-gray-900 leading-relaxed">
                  {cleanShort}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full answer */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2 mb-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-50 text-gray-400">
              <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5" aria-hidden>
                <path d="M4 5h12M4 10h12M4 15h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
            <h2 className="text-lg font-bold text-gray-900">Full answer</h2>
          </div>

          <article
            className="prose-basic"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>

        {/* Related actions */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/cars"
            className="group flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-emerald-200"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-100">
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden>
                <rect x="2" y="8" width="16" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M5 8V6a3 3 0 016 0v2M11 8V5a3 3 0 016 0v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="6" cy="16" r="2" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="14" cy="16" r="2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
            <div>
              <p className="font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                See real range & cost by car
              </p>
              <p className="mt-0.5 text-sm text-gray-500">
                Pick a model and run the numbers
              </p>
            </div>
          </Link>

          <Link
            href="/questions"
            className="group flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-gray-200"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-400 transition-colors group-hover:bg-gray-100 group-hover:text-gray-600">
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden>
                <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7.5 7.5a2.5 2.5 0 014.38 1.67c0 1.5-2.38 1.88-2.38 3.33M10 15h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <p className="font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                More questions
              </p>
              <p className="mt-0.5 text-sm text-gray-500">
                Browse all answered topics
              </p>
            </div>
          </Link>
        </div>

        {/* Methodology link */}
        <div className="mt-6 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
                <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7 7h6M7 10h6M7 13h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
            <div className="flex-1">
              <p className="text-sm text-gray-500">
                Every figure in this answer is computed by the physics model.{" "}
                <Link href="/methodology" className="font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                  See how it works
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="mx-auto max-w-3xl px-5 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} HonestRange. Built on physics, not marketing.
        </div>
      </footer>
    </div>
  );
}
