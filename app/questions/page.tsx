import type { Metadata } from "next";
import Link from "next/link";
import { getQuestions } from "@/lib/data/catalogue";
import { Navbar } from "@/components/home/Navbar";

// F5 index. Groups the 20 everyday questions by category.
// Redesigned with engineering-themed icons per category,
// card-based layout, and full navigation.

export const revalidate = 604800;

export const metadata: Metadata = {
  title: "EV Questions Answered Honestly: Real Data, No Spin",
  description:
    "20 real-life questions about electric cars answered with physics and UK data. Charging, cost, winter range and more.",
};

/* Category config: label, icon, gradient, description */
const CATEGORIES: Record<
  string,
  { label: string; desc: string; gradient: string; icon: React.ReactNode }
> = {
  cost: {
    label: "Cost & tax",
    desc: "Running costs, tariffs, VED and how EVs compare to petrol.",
    gradient: "from-emerald-500 to-emerald-700",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  winter: {
    label: "Winter & range",
    desc: "How cold weather, heating and real-world driving affect range.",
    gradient: "from-sky-500 to-sky-700",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  charging: {
    label: "Charging",
    desc: "Home chargers, public networks, speed and cost per charge.",
    gradient: "from-amber-500 to-amber-700",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  practical: {
    label: "Practical",
    desc: "Battery life, depreciation, insurance and everyday ownership.",
    gradient: "from-violet-500 to-violet-700",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
};

const CATEGORY_ORDER = ["cost", "winter", "charging", "practical"] as const;

export default async function QuestionsIndex() {
  const questions = await getQuestions();
  const byCategory = new Map<string, typeof questions>();
  for (const q of questions) {
    const list = byCategory.get(q.category) ?? [];
    list.push(q);
    byCategory.set(q.category, list);
  }

  const totalQuestions = questions.length;

  // FAQPage JSON-LD with all questions for rich results.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.short_answer },
    })),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <div className="relative overflow-hidden bg-white border-b border-gray-100">
        {/* Subtle dot grid */}
        <div className="absolute inset-0 opacity-[0.04]" aria-hidden>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-5xl px-5 py-12 pt-24">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-emerald-600">Home</Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-gray-700 font-medium">Questions</span>
          </nav>

          <div className="flex items-start gap-4">
            <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-500/20">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                <path d="M9 9a3 3 0 015.12 2.13c0 1.87-2.62 2.37-2.62 4.37M12 17.5v.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                Real-life EV questions, answered with physics
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-gray-500">
                Straight answers to the questions people actually ask before going
                electric, worked out with the same physics model behind every car page.
              </p>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-gray-400">
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {totalQuestions} questions answered
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Physics-backed figures
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              No sponsor bias
            </span>
          </div>

          {/* Category jump pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORY_ORDER.map((cat) => {
              const cfg = CATEGORIES[cat];
              if (!cfg) return null;
              return (
                <a
                  key={cat}
                  href={`#${cat}`}
                  className="rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm font-medium text-gray-600 shadow-sm transition-all hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {cfg.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="mx-auto max-w-5xl px-5 py-12 space-y-12">
        {CATEGORY_ORDER.map((cat) => {
          const cfg = CATEGORIES[cat];
          const list = byCategory.get(cat);
          if (!cfg || !list || list.length === 0) return null;

          return (
            <section key={cat} id={cat} className="scroll-mt-24">
              {/* Category header card */}
              <div className={`rounded-2xl bg-gradient-to-br ${cfg.gradient} p-6 text-white shadow-lg`}>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                    {cfg.icon}
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold tracking-tight">
                      {cfg.label}
                    </h2>
                    <p className="mt-0.5 text-sm text-white/80">
                      {cfg.desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Question cards */}
              <div className="mt-4 space-y-3">
                {list.map((q) => (
                  <Link
                    key={q.slug}
                    href={`/questions/${q.slug}`}
                    className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md hover:border-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                  >
                    {/* Question icon */}
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-400 transition-colors group-hover:bg-emerald-50 group-hover:text-emerald-600">
                      <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5">
                        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M7.5 7.5a2.5 2.5 0 014.38 1.67c0 1.5-2.38 1.88-2.38 3.33M10 15h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>

                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                        {q.question}
                      </p>
                      <p className="mt-1.5 text-sm text-gray-500 leading-relaxed">
                        {q.short_answer}
                      </p>
                    </div>

                    {/* Arrow */}
                    <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-50 text-gray-300 transition-all group-hover:bg-emerald-50 group-hover:text-emerald-600">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {/* CTA */}
        <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20 sm:p-10">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            See the numbers for your car
          </h2>
          <p className="mt-3 text-emerald-100">
            Every answer is backed by the same physics model. Pick a car and see your real range and running cost.
          </p>
          <Link
            href="/cars"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3 text-base font-bold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            Browse models
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="mx-auto max-w-5xl px-5 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} HonestRange. Built on physics, not marketing.
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs text-gray-400">
            <a href="mailto:contact@honestrange.co.uk" className="hover:text-gray-600 transition-colors">contact@honestrange.co.uk</a>
            <Link href="/privacy" className="hover:text-gray-600 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-600 transition-colors">Terms</Link>
            <Link href="/cookies" className="hover:text-gray-600 transition-colors">Cookies</Link>
        </div>
      </footer>
    </div>
  );
}
