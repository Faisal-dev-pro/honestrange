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
import { gbp, miles } from "@/lib/format";
import { Navbar } from "@/components/home/Navbar";

// SSG + weekly ISR (SPEC §6).
export const revalidate = 604800;
export const dynamicParams = false;

// Brand gradient map
const BRAND_GRADIENTS: Record<string, string> = {
  Tesla: "from-red-500 to-red-700",
  BMW: "from-blue-500 to-blue-700",
  Nissan: "from-gray-500 to-gray-700",
  Renault: "from-amber-500 to-amber-700",
  Kia: "from-rose-500 to-rose-700",
  Hyundai: "from-sky-500 to-sky-700",
  MG: "from-orange-500 to-orange-700",
  Volkswagen: "from-indigo-500 to-indigo-700",
  VW: "from-indigo-500 to-indigo-700",
  Peugeot: "from-blue-600 to-blue-800",
  Vauxhall: "from-red-600 to-red-800",
};
const FALLBACK_GRADIENT = "from-emerald-500 to-emerald-700";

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
  if (!v) return { title: "Car not found | HonestRange" };
  const title = `${v.year_from} ${v.make} ${v.model} Real Range & Running Cost (2026)`;
  return {
    title,
    description: `Physics-based winter range, personalised running cost and degradation data for the ${v.year_from} ${v.make} ${v.model}. Honest numbers, not WLTP.`,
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
    throw new Error(
      `No degradation profile for ${vehicle.slug} (${vehicle.chemistry}/${vehicle.thermal_mgmt}). Seed one before publishing this page.`,
    );
  }

  const vp = toVehicleParams(vehicle);
  const tariffs = toTariffRates(tariffRows);
  const initial = defaultInput(vehicle.year_from);

  const summary = derive(vp, profile, tariffs, initial);
  const winter = summary.rangeCards.find((c) => c.key === "winter");
  const gradient = BRAND_GRADIENTS[vehicle.make] || FALLBACK_GRADIENT;
  const label = `${vehicle.year_from} ${vehicle.make} ${vehicle.model}`;

  // Model-specific FAQPage JSON-LD for rich results.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What is the real winter range of the ${label}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: winter
            ? `The ${label} achieves approximately ${Math.round(winter.miles)} miles of real-world winter range, computed using physics-based modelling with degradation adjustment, not the WLTP figure.`
            : `See the HonestRange physics-based estimate on this page.`,
        },
      },
      {
        "@type": "Question",
        name: `How much does a ${label} cost to run per month?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Based on typical UK home charging rates and average mileage, the ${label} costs approximately £${summary.costNow.monthly_total_gbp.toFixed(0)} per month to run, including electricity and standing costs.`,
        },
      },
      {
        "@type": "Question",
        name: `How much battery degradation is normal for a ${label}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `At typical used age and mileage, the ${label} retains approximately ${Math.round(summary.soh * 100)}% of its original battery capacity (state of health), based on the ${vehicle.chemistry} chemistry degradation profile.`,
        },
      },
    ],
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
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.03]" aria-hidden>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="cgrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cgrid)" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-5xl px-5 py-10 pt-24">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-emerald-600">Home</Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <Link href="/cars" className="transition-colors hover:text-emerald-600">Electric cars</Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-gray-700 font-medium truncate max-w-[200px]">
              {vehicle.make} {vehicle.model}
            </span>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
            {/* Left: text content */}
            <div>
              {/* Brand badge */}
              <span className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${gradient} px-3 py-1 text-xs font-semibold text-white mb-4`}>
                {vehicle.make} · {vehicle.variant}
              </span>

              <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
                {vehicle.year_from} {vehicle.make} {vehicle.model}
              </h1>
              <p className="mt-1 text-lg text-gray-400">Real range &amp; running cost</p>

              {winter ? (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                      <svg viewBox="0 0 20 20" fill="none" className="h-4.5 w-4.5" aria-hidden>
                        <path d="M3 10l4.5 4.5L17 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 mb-1">
                        Honest winter range
                      </p>
                      <p className="text-2xl font-extrabold text-gray-900">
                        {miles(winter.miles)}
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        At typical used age and mileage. Personalise it below.
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Trust indicators */}
              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Physics-based
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Degradation-adjusted
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 text-emerald-500" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8L6.5 11.5L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Sources cited
                </span>
              </div>
            </div>

            {/* Right: car image on gradient */}
            <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} shadow-lg`} style={{ minHeight: 220 }}>
              {/* Specs overlay */}
              <div className="absolute left-4 top-4 flex flex-col gap-2">
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-gray-700 backdrop-blur-sm">
                  {vehicle.year_from}
                </span>
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-gray-700 backdrop-blur-sm">
                  {vehicle.battery_usable_kwh} kWh
                </span>
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-gray-700 backdrop-blur-sm">
                  {miles(vehicle.wltp_miles)} WLTP
                </span>
              </div>
              {vehicle.typical_used_price_gbp ? (
                <span className="absolute right-4 top-4 rounded-full bg-black/30 px-3 py-1 text-sm font-bold text-white backdrop-blur-sm">
                  from {gbp(vehicle.typical_used_price_gbp)}
                </span>
              ) : null}
              {/* Car illustration */}
              <div className="flex items-end justify-center pt-12 pb-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/cars/${vehicle.slug}.png`}
                  alt={`${vehicle.make} ${vehicle.model}`}
                  className="h-40 w-auto drop-shadow-2xl sm:h-48"
                />
              </div>
            </div>
          </div>

          {/* Quick spec strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Battery</p>
              <p className="mt-1 text-lg font-extrabold text-gray-900">{vehicle.battery_usable_kwh} kWh</p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">WLTP range</p>
              <p className="mt-1 text-lg font-extrabold text-gray-900">{miles(vehicle.wltp_miles)}</p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">DC charge</p>
              <p className="mt-1 text-lg font-extrabold text-gray-900">{vehicle.dc_max_kw} kW</p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm text-center">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Mass</p>
              <p className="mt-1 text-lg font-extrabold text-gray-900">{vehicle.mass_kg.toLocaleString()} kg</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="mx-auto max-w-5xl px-5 py-10">
        {/* Model Explorer (range, personalise, cost, journey twin) */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <ModelExplorer
            vehicle={vp}
            profile={profile}
            tariffs={tariffs}
            initial={initial}
          />
        </div>

        {/* 3-year ownership cost breakdown */}
        <div className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden>
                <path d="M10 2v16M14 5H8a3 3 0 000 6h4a3 3 0 010 6H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <h2 className="text-xl font-extrabold text-gray-900">3-year ownership cost</h2>
              <p className="text-sm text-gray-500">Purchase, running cost, insurance, maintenance and depreciation</p>
            </div>
          </div>

          {(() => {
            const years = 3;
            const purchasePrice = vehicle.typical_used_price_gbp ?? 15000;
            const annualElectricity = summary.costNow.monthly_energy_gbp * 12;
            const annualVed = 195;
            const annualInsurance = 600;
            const annualMaintenance = 300;
            const annualDepreciation = purchasePrice * 0.10;
            const totalEv = purchasePrice + (annualElectricity + annualVed + annualInsurance + annualMaintenance + annualDepreciation) * years;

            const petrolPurchase = 12000;
            const petrolFuelAnnual = summary.costNow.monthly_petrol_comparator_gbp * 12;
            const petrolVed = 195;
            const petrolInsurance = 700;
            const petrolMaintenance = 600;
            const petrolDepreciation = petrolPurchase * 0.15;
            const totalPetrol = petrolPurchase + (petrolFuelAnnual + petrolVed + petrolInsurance + petrolMaintenance + petrolDepreciation) * years;

            const saving = totalPetrol - totalEv;
            const monthlySaving = saving / (years * 12);

            const costRows = [
              { label: "Purchase price", ev: purchasePrice, petrol: petrolPurchase },
              { label: "Fuel / electricity", ev: annualElectricity * years, petrol: petrolFuelAnnual * years },
              { label: "Road tax (VED)", ev: annualVed * years, petrol: petrolVed * years },
              { label: "Insurance (est.)", ev: annualInsurance * years, petrol: petrolInsurance * years },
              { label: "Maintenance (est.)", ev: annualMaintenance * years, petrol: petrolMaintenance * years },
              { label: "Depreciation (est.)", ev: annualDepreciation * years, petrol: petrolDepreciation * years },
            ];

            return (
              <>
                <div className="space-y-2">
                  {costRows.map((row) => {
                    const cheaper = row.ev <= row.petrol ? "ev" : "petrol";
                    return (
                      <div key={row.label} className="grid grid-cols-3 items-center gap-2 rounded-lg border border-gray-50 px-4 py-2.5">
                        <p className="text-sm text-gray-600">{row.label}</p>
                        <p className={`text-sm font-semibold text-right ${cheaper === "ev" ? "text-emerald-600" : "text-gray-900"}`}>
                          {gbp(Math.round(row.ev))}
                        </p>
                        <p className={`text-sm font-semibold text-right ${cheaper === "petrol" ? "text-emerald-600" : "text-gray-900"}`}>
                          {gbp(Math.round(row.petrol))}
                        </p>
                      </div>
                    );
                  })}
                  {/* Headers */}
                  <div className="grid grid-cols-3 items-center gap-2 px-4 pb-0 pt-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Category</p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 text-right">This EV</p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 text-right">Petrol (avg)</p>
                  </div>
                  {/* Totals */}
                  <div className="grid grid-cols-3 items-center gap-2 rounded-lg bg-gray-50 px-4 py-3 mt-2">
                    <p className="text-sm font-bold text-gray-900">3-year total</p>
                    <p className="text-sm font-extrabold text-right text-emerald-600">{gbp(Math.round(totalEv))}</p>
                    <p className="text-sm font-extrabold text-right text-gray-900">{gbp(Math.round(totalPetrol))}</p>
                  </div>
                </div>

                {saving > 0 ? (
                  <div className="mt-6 rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5">
                    <p className="text-sm font-semibold text-emerald-700">
                      Estimated saving vs petrol: {gbp(Math.round(saving))} over 3 years ({gbp(Math.round(monthlySaving))}/month)
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Based on 8,000 miles/year with home charging. Insurance and maintenance are UK average estimates.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5">
                    <p className="text-sm font-semibold text-amber-700">
                      This EV costs roughly the same as petrol over 3 years. Running costs are lower, but the higher purchase price offsets the saving.
                    </p>
                  </div>
                )}

                <div className="mt-4 text-center">
                  <Link
                    href={`/compare`}
                    className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
                  >
                    Customise this comparison with your own numbers →
                  </Link>
                </div>
              </>
            );
          })()}
        </div>

        {/* Next steps */}
        <div className="mt-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden>
                <path d="M10 2l2.5 5 5.5.8-4 3.9 1 5.4-5-2.6-5 2.6 1-5.4-4-3.9 5.5-.8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2 className="text-xl font-extrabold text-gray-900">Next steps</h2>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm space-y-6">
            <AffiliateSlots car={vehicle.slug} />
            <CheckMyStreetForm />
          </div>
        </div>

        {/* First ad slot */}
        <AdSlot slot={adsense.modelSlot1} />

        {/* Methodology + related links */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/methodology"
            className="group flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-emerald-200"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-500 transition-colors group-hover:bg-blue-100">
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden>
                <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7 7h6M7 10h6M7 13h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <p className="font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                How we work these out
              </p>
              <p className="mt-0.5 text-sm text-gray-500">
                Every figure is computed by the physics model, not WLTP
              </p>
            </div>
          </Link>

          <Link
            href="/cars"
            className="group flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-gray-200"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-400 transition-colors group-hover:bg-gray-100 group-hover:text-gray-600">
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden>
                <rect x="2" y="8" width="16" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M5 8V6a3 3 0 016 0v2M11 8V5a3 3 0 016 0v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="6" cy="16" r="2" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="14" cy="16" r="2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
            <div>
              <p className="font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                Compare other models
              </p>
              <p className="mt-0.5 text-sm text-gray-500">
                See range and cost for all used EVs
              </p>
            </div>
          </Link>
        </div>

        {/* Related questions — internal cross-links for cluster SEO */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related questions</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/questions/how-much-range-do-you-lose-in-an-ev-in-winter" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much range do EVs lose in winter?
            </Link>
            <Link href="/questions/how-much-does-it-cost-to-charge-an-electric-car-at-home" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much does it cost to charge at home?
            </Link>
            <Link href="/questions/how-much-battery-degradation-is-normal-after-5-years" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much battery degradation is normal?
            </Link>
            <Link href="/questions/is-an-electric-car-cheaper-than-petrol-in-the-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Is an EV cheaper than petrol in the UK?
            </Link>
          </div>
        </div>

        {/* Second ad slot */}
        <AdSlot slot={adsense.modelSlot2} />
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="mx-auto max-w-5xl px-5 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} HonestRange. Built on physics, not marketing.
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
