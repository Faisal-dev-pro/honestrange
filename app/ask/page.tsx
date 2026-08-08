import type { Metadata } from "next";
import Link from "next/link";
import { getQuestions } from "@/lib/data/catalogue";
import { AdvisorChat } from "@/components/advisor/AdvisorChat";
import { Navbar } from "@/components/home/Navbar";

export const metadata: Metadata = {
  title: "Is an EV Right for Me? Free Honest Advisor | HonestRange",
  description:
    "Describe your life, commute, budget, parking, and get a physics-backed, honest answer on which used EV fits you.",
};

export default async function AskPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const questions = await getQuestions();
  const chips = questions.slice(0, 4).map((q) => q.question);

  const { q } = await searchParams;
  const initialInput = (q ?? "").slice(0, 300);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="relative overflow-hidden bg-white border-b border-gray-100">
        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.03]" aria-hidden>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="agrid" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#agrid)" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-3xl px-5 py-10 pt-24">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-emerald-600">Home</Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-gray-700 font-medium">Advisor</span>
          </nav>

          <div className="flex items-start gap-4">
            {/* Icon */}
            <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-500/20">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                Tell me about your life. I&apos;ll tell you the honest numbers.
              </h1>
              <p className="mt-2 text-gray-500">
                Describe your driving, budget and charging situation. The advisor
                uses the same physics model behind every car page to give you
                a personalised, honest answer.
              </p>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-gray-400">
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Physics-backed answers
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              No upsell
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Free to use
            </span>
          </div>
        </div>
      </div>

      {/* Chat area */}
      <div className="mx-auto max-w-3xl px-5 py-8">
        <AdvisorChat chips={chips} initialInput={initialInput} />

        {/* How it works */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 mb-3">
              <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5" aria-hidden>
                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM10 6v4l3 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Step 1</p>
            <p className="mt-1 font-semibold text-gray-900">Describe your life</p>
            <p className="mt-1 text-sm text-gray-500">
              Your weekly miles, commute, charging situation, and budget.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 mb-3">
              <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5" aria-hidden>
                <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <rect x="7" y="7" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Step 2</p>
            <p className="mt-1 font-semibold text-gray-900">Model runs the numbers</p>
            <p className="mt-1 text-sm text-gray-500">
              The physics model computes range, cost and a petrol comparison.
            </p>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600 mb-3">
              <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5" aria-hidden>
                <path d="M3 10l4.5 4.5L17 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Step 3</p>
            <p className="mt-1 font-semibold text-gray-900">Get an honest answer</p>
            <p className="mt-1 text-sm text-gray-500">
              Including &quot;it might not save you money&quot; when that&apos;s the truth.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="mx-auto max-w-3xl px-5 text-center text-sm text-gray-400">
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
