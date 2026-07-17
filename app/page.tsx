// M1 placeholder home page. The real home (value prop, advisor entry, featured
// models — SPEC §6) is built in M2. This exists only so `npm run dev` renders
// something and the scaffold is verifiable.

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        HonestRange
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold">
        The only UK site that turns physics-based range into what it costs you.
      </h1>
      <p className="mt-6 text-lg text-gray-600">
        Milestone M1 scaffold. The physics engine lives in{" "}
        <code className="rounded bg-gray-100 px-1 py-0.5">lib/physics/</code> and
        is the single source of every number on this site. Model pages, the
        journey twin, and the advisor arrive in later milestones.
      </p>
    </main>
  );
}
