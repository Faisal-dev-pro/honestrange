import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDegradationProfiles, getTariffs, getVehicle, getVehicles } from "@/lib/data/catalogue";
import { matchProfile, toTariffRates, toVehicleParams } from "@/lib/data/adapters";
import { defaultInput, derive } from "@/lib/cars/derive";
import { ModelExplorer } from "@/components/cars/ModelExplorer";
import { AffiliateSlots } from "@/components/monetisation/AffiliateSlots";
import { AdSlot } from "@/components/monetisation/AdSlot";
import { CheckMyStreetForm } from "@/components/leads/CheckMyStreetForm";
import { adsense } from "@/lib/config/monetisation";
import { miles } from "@/lib/format";

// SSG + weekly ISR (SPEC §6).
export const revalidate = 604800; // 7 days
export const dynamicParams = false;

export async function generateStaticParams() {
  const vehicles = await getVehicles();
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const v = await getVehicle(slug);
  if (!v) return { title: "Car not found — HonestRange" };
  // SPEC §6 title pattern.
  const title = `${v.year_from} ${v.make} ${v.model} real range & running cost (2026 data)`;
  return {
    title,
    description: `Physics-based real-world range and personalised running cost for the ${v.year_from} ${v.make} ${v.model} ${v.variant}, degradation-adjusted for age and mileage.`,
  };
}

export default async function ModelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [vehicle, tariffRows, profiles] = await Promise.all([
    getVehicle(slug),
    getTariffs(),
    getDegradationProfiles(),
  ]);

  if (!vehicle) notFound();

  const profile = matchProfile(profiles, vehicle.chemistry, vehicle.thermal_mgmt);
  if (!profile) {
    // Fail loudly rather than guess a degradation rate (SPEC §11).
    throw new Error(
      `No degradation profile for ${vehicle.slug} (${vehicle.chemistry}/${vehicle.thermal_mgmt}). Seed one before publishing this page.`,
    );
  }

  const vp = toVehicleParams(vehicle);
  const tariffs = toTariffRates(tariffRows);
  const initial = defaultInput(vehicle.year_from);

  // Server-side default derivation, used only for the honest H1 summary line.
  const summary = derive(vp, profile, tariffs, initial);
  const winter = summary.rangeCards.find((c) => c.key === "winter");

  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      {/* 1. H1 + honest summary + trust strip */}
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          {vehicle.make} · {vehicle.variant}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-gray-900 sm:text-4xl">
          {vehicle.year_from} {vehicle.make} {vehicle.model}: real range &amp;
          running cost
        </h1>
        {winter ? (
          <p className="mt-3 text-lg text-gray-600">
            Honest winter range around{" "}
            <strong className="text-gray-900">{miles(winter.miles)}</strong> at
            typical used age and mileage — then make it about your life below.
          </p>
        ) : null}

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
          <li>Physics-based estimates</li>
          <li aria-hidden>·</li>
          <li>Degradation-adjusted</li>
          <li aria-hidden>·</li>
          <li>Sources cited on the methodology page</li>
        </ul>
      </header>

      <hr className="my-8 border-gray-200" />

      {/* 2–5. Range, personalise, cost, journey twin — engine-driven */}
      <ModelExplorer
        vehicle={vp}
        profile={profile}
        tariffs={tariffs}
        initial={initial}
      />

      {/* 6. Funnel: affiliate slots + "check my street" lead form (SPEC §6/§10) */}
      <section className="mt-10 space-y-6">
        <h2 className="font-display text-xl font-semibold text-gray-900">
          Next steps
        </h2>
        <AffiliateSlots car={vehicle.slug} />
        <CheckMyStreetForm />
      </section>

      {/* First below-the-fold ad slot (SPEC §10: max 2 per page) */}
      <AdSlot slot={adsense.modelSlot1} />

      {/* 7. Methodology footnote (SPEC §6). */}
      <footer className="mt-8 border-t border-gray-200 pt-6 text-sm text-gray-500">
        <p>
          Every figure here is computed by the HonestRange physics engine from the
          car&apos;s measured parameters — not WLTP, not a flat percentage.{" "}
          <Link href="/methodology" className="text-primary underline">
            How we work these out
          </Link>
          .
        </p>
      </footer>

      {/* Second (final) ad slot — two total, both below the fold. */}
      <AdSlot slot={adsense.modelSlot2} />
    </main>
  );
}
