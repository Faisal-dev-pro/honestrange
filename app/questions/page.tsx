import type { Metadata } from "next";
import Link from "next/link";
import { getQuestions } from "@/lib/data/catalogue";

// F5 index. Groups the 20 everyday questions by category.

export const revalidate = 604800;

export const metadata: Metadata = {
  title: "Real life, real answers about electric cars | HonestRange",
  description:
    "Honest, physics-led answers to the everyday questions about running a used electric car in the UK — cost, winter range, charging and more.",
};

const CATEGORY_LABELS: Record<string, string> = {
  cost: "Cost & tax",
  winter: "Winter & range",
  charging: "Charging",
  practical: "Practical",
};

export default async function QuestionsIndex() {
  const questions = await getQuestions();
  const byCategory = new Map<string, typeof questions>();
  for (const q of questions) {
    const list = byCategory.get(q.category) ?? [];
    list.push(q);
    byCategory.set(q.category, list);
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <h1 className="font-display text-3xl font-bold text-gray-900">
        Real life, real answers
      </h1>
      <p className="mt-2 text-gray-600">
        Straight answers to the questions people actually ask before going
        electric — worked out with the same physics model behind every car page.
      </p>

      <div className="mt-8 space-y-8">
        {["cost", "winter", "charging", "practical"].map((cat) => {
          const list = byCategory.get(cat);
          if (!list || list.length === 0) return null;
          return (
            <section key={cat}>
              <h2 className="font-display text-lg font-semibold text-primary">
                {CATEGORY_LABELS[cat] ?? cat}
              </h2>
              <ul className="mt-3 divide-y divide-gray-200 rounded-xl border border-gray-200">
                {list.map((q) => (
                  <li key={q.slug}>
                    <Link
                      href={`/questions/${q.slug}`}
                      className="block px-5 py-4 hover:bg-gray-50"
                    >
                      <span className="font-medium text-gray-900">
                        {q.question}
                      </span>
                      <span className="mt-1 block text-sm text-gray-500">
                        {q.short_answer}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
