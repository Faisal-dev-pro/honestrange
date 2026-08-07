"use client";

import { useState } from "react";
import { gbp } from "@/lib/format";

// ── Types ────────────────────────────────────────────────────────────────────

export interface CompareCarData {
  slug: string;
  make: string;
  model: string;
  variant: string;
  year_from: number;
  typical_used_price_gbp: number;
  winter_range_mi: number;
  /** Monthly electricity cost from the physics model (driveway charging). */
  monthly_energy_gbp: number;
  /** Monthly petrol comparator from the physics model. */
  monthly_petrol_comparator_gbp: number;
}

type Period = 3 | 5;

// ── Cost computation ─────────────────────────────────────────────────────────

interface CostBreakdown {
  purchasePrice: number;
  fuel: number;
  roadTax: number;
  insurance: number;
  maintenance: number;
  depreciation: number;
  total: number;
}

const VED_PER_YEAR = 195;
const LITRES_PER_UK_GALLON = 4.54609;

function computeEvCosts(
  car: CompareCarData,
  years: Period,
): CostBreakdown {
  const purchasePrice = car.typical_used_price_gbp;
  const fuel = car.monthly_energy_gbp * 12 * years;
  const roadTax = VED_PER_YEAR * years;
  const insurance = 600 * years;
  const maintenance = 300 * years;

  // Depreciation: 10% per year on the purchase price (simplified straight-line)
  const depreciation = purchasePrice * 0.1 * years;

  const total = purchasePrice + fuel + roadTax + insurance + maintenance + depreciation;
  return { purchasePrice, fuel, roadTax, insurance, maintenance, depreciation, total };
}

function computePetrolCosts(
  petrolPriceGbp: number,
  annualMiles: number,
  mpg: number,
  years: Period,
  purchasePrice: number,
): CostBreakdown {
  // Fuel: (annual miles / mpg) * litres per gallon * price per litre
  const annualGallons = annualMiles / mpg;
  const annualLitres = annualGallons * LITRES_PER_UK_GALLON;
  const fuelPerYear = annualLitres * petrolPriceGbp;
  const fuel = fuelPerYear * years;

  const roadTax = VED_PER_YEAR * years;
  const insurance = 700 * years;
  const maintenance = 600 * years;

  // Depreciation: 15% per year (simplified straight-line)
  const depreciation = purchasePrice * 0.15 * years;

  const total = purchasePrice + fuel + roadTax + insurance + maintenance + depreciation;
  return { purchasePrice, fuel, roadTax, insurance, maintenance, depreciation, total };
}

// ── Stacked bar chart (pure CSS) ─────────────────────────────────────────────

const COST_CATEGORIES: { key: keyof Omit<CostBreakdown, "total">; label: string; evColor: string; petrolColor: string }[] = [
  { key: "purchasePrice", label: "Purchase", evColor: "bg-emerald-600", petrolColor: "bg-gray-600" },
  { key: "fuel", label: "Fuel / electricity", evColor: "bg-emerald-400", petrolColor: "bg-gray-400" },
  { key: "roadTax", label: "Road tax", evColor: "bg-emerald-300", petrolColor: "bg-gray-300" },
  { key: "insurance", label: "Insurance", evColor: "bg-teal-400", petrolColor: "bg-slate-400" },
  { key: "maintenance", label: "Maintenance", evColor: "bg-teal-300", petrolColor: "bg-slate-300" },
  { key: "depreciation", label: "Depreciation", evColor: "bg-emerald-200", petrolColor: "bg-gray-200" },
];

function StackedBar({ breakdown, maxTotal, colors }: { breakdown: CostBreakdown; maxTotal: number; colors: "ev" | "petrol" }) {
  const barWidth = maxTotal > 0 ? (breakdown.total / maxTotal) * 100 : 0;
  return (
    <div className="h-8 rounded-lg overflow-hidden flex" style={{ width: `${barWidth}%`, minWidth: "20%" }}>
      {COST_CATEGORIES.map((cat) => {
        const value = breakdown[cat.key];
        const pct = breakdown.total > 0 ? (value / breakdown.total) * 100 : 0;
        if (pct < 0.5) return null;
        return (
          <div
            key={cat.key}
            className={`${colors === "ev" ? cat.evColor : cat.petrolColor} transition-all duration-300`}
            style={{ width: `${pct}%` }}
            title={`${cat.label}: ${gbp(value)}`}
          />
        );
      })}
    </div>
  );
}

// ── Cumulative spend timeline ────────────────────────────────────────────────

function CumulativeTimeline({
  evCosts,
  petrolCosts,
  years,
}: {
  evCosts: CostBreakdown;
  petrolCosts: CostBreakdown;
  years: Period;
}) {
  // Build year-by-year cumulative totals (starting from purchase)
  const evAnnualRunning = (evCosts.total - evCosts.purchasePrice) / years;
  const petrolAnnualRunning = (petrolCosts.total - petrolCosts.purchasePrice) / years;

  const points: { year: number; ev: number; petrol: number }[] = [];
  for (let y = 0; y <= years; y++) {
    points.push({
      year: y,
      ev: evCosts.purchasePrice + evAnnualRunning * y,
      petrol: petrolCosts.purchasePrice + petrolAnnualRunning * y,
    });
  }

  const maxSpend = Math.max(...points.map((p) => Math.max(p.ev, p.petrol)));
  const chartHeight = 200;

  return (
    <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Cumulative spend over {years} years</h3>
      <div className="relative" style={{ height: chartHeight + 40 }}>
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-gray-400 w-16">
          <span>{gbp(maxSpend)}</span>
          <span>{gbp(maxSpend / 2)}</span>
          <span>{gbp(0)}</span>
        </div>
        {/* Chart area */}
        <div className="ml-18 relative" style={{ height: chartHeight, marginLeft: 72 }}>
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((frac) => (
            <div
              key={frac}
              className="absolute w-full border-t border-gray-100"
              style={{ top: `${frac * 100}%` }}
            />
          ))}
          {/* Bars for each year */}
          <div className="absolute inset-0 flex items-end justify-around">
            {points.map((p) => {
              const evH = maxSpend > 0 ? (p.ev / maxSpend) * chartHeight : 0;
              const petrolH = maxSpend > 0 ? (p.petrol / maxSpend) * chartHeight : 0;
              return (
                <div key={p.year} className="flex flex-col items-center gap-1">
                  <div className="flex items-end gap-1">
                    <div
                      className="w-6 sm:w-8 rounded-t bg-emerald-500 transition-all duration-300"
                      style={{ height: evH }}
                      title={`EV year ${p.year}: ${gbp(p.ev)}`}
                    />
                    <div
                      className="w-6 sm:w-8 rounded-t bg-gray-400 transition-all duration-300"
                      style={{ height: petrolH }}
                      title={`Petrol year ${p.year}: ${gbp(p.petrol)}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {/* X-axis labels */}
        <div className="flex justify-around text-xs text-gray-400 mt-2" style={{ marginLeft: 72 }}>
          {points.map((p) => (
            <span key={p.year}>Year {p.year}</span>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-6 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-emerald-500" />
          EV
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-gray-400" />
          Petrol
        </span>
      </div>
    </div>
  );
}

// ── Cost row ─────────────────────────────────────────────────────────────────

function CostRow({
  label,
  evValue,
  petrolValue,
  note,
}: {
  label: string;
  evValue: number;
  petrolValue: number;
  note?: string;
}) {
  const cheaper = evValue < petrolValue ? "ev" : evValue > petrolValue ? "petrol" : "tie";
  return (
    <div className="grid grid-cols-3 items-center gap-4 py-3 border-b border-gray-50 last:border-b-0">
      <div className="text-sm text-gray-600">
        {label}
        {note ? <span className="block text-xs text-gray-400 mt-0.5">{note}</span> : null}
      </div>
      <div className={`text-sm font-medium text-right ${cheaper === "ev" ? "text-emerald-700" : "text-gray-700"}`}>
        {gbp(evValue)}
      </div>
      <div className={`text-sm font-medium text-right ${cheaper === "petrol" ? "text-emerald-700" : "text-gray-700"}`}>
        {gbp(petrolValue)}
      </div>
    </div>
  );
}

// ── Main component ───────────────────────────────────────────────────────────

export function CompareCalculator({ cars }: { cars: CompareCarData[] }) {
  const [selectedSlug, setSelectedSlug] = useState(cars[0]?.slug ?? "");
  const [annualMiles, setAnnualMiles] = useState(8000);
  const [petrolMpg, setPetrolMpg] = useState(40);
  const [petrolPurchasePrice, setPetrolPurchasePrice] = useState(12000);
  const [years, setYears] = useState<Period>(3);

  const selectedCar = cars.find((c) => c.slug === selectedSlug) ?? cars[0];
  if (!selectedCar) {
    return <p className="text-gray-500">No vehicle data available.</p>;
  }

  // Scale energy cost by user mileage vs the default 8000
  const mileageRatio = annualMiles / 8000;
  const scaledCar: CompareCarData = {
    ...selectedCar,
    monthly_energy_gbp: selectedCar.monthly_energy_gbp * mileageRatio,
  };

  const evCosts = computeEvCosts(scaledCar, years);
  const petrolCosts = computePetrolCosts(1.45, annualMiles, petrolMpg, years, petrolPurchasePrice);

  const totalSavings = petrolCosts.total - evCosts.total;
  const evIsCheaper = totalSavings > 0;

  const maxTotal = Math.max(evCosts.total, petrolCosts.total);

  return (
    <div>
      {/* Input controls */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-5">Your details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* EV selector */}
          <div>
            <label htmlFor="ev-select" className="block text-sm font-medium text-gray-700 mb-1.5">
              Electric car
            </label>
            <select
              id="ev-select"
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            >
              {cars.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.year_from} {c.make} {c.model} ({c.variant})
                </option>
              ))}
            </select>
          </div>

          {/* Annual mileage */}
          <div>
            <label htmlFor="annual-miles" className="block text-sm font-medium text-gray-700 mb-1.5">
              Annual mileage
            </label>
            <input
              id="annual-miles"
              type="number"
              min={1000}
              max={50000}
              step={500}
              value={annualMiles}
              onChange={(e) => setAnnualMiles(Math.max(1000, Number(e.target.value)))}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Petrol MPG */}
          <div>
            <label htmlFor="petrol-mpg" className="block text-sm font-medium text-gray-700 mb-1.5">
              Petrol car MPG
            </label>
            <input
              id="petrol-mpg"
              type="number"
              min={15}
              max={70}
              step={1}
              value={petrolMpg}
              onChange={(e) => setPetrolMpg(Math.max(15, Number(e.target.value)))}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Petrol purchase price */}
          <div>
            <label htmlFor="petrol-price" className="block text-sm font-medium text-gray-700 mb-1.5">
              Petrol car price
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">&#163;</span>
              <input
                id="petrol-price"
                type="number"
                min={1000}
                max={100000}
                step={500}
                value={petrolPurchasePrice}
                onChange={(e) => setPetrolPurchasePrice(Math.max(1000, Number(e.target.value)))}
                className="w-full rounded-lg border border-gray-200 bg-white pl-7 pr-3 py-2.5 text-sm text-gray-900 shadow-sm focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Period selector */}
        <div className="mt-5 flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700">Comparison period:</span>
          <div className="flex rounded-lg border border-gray-200 overflow-hidden">
            {([3, 5] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setYears(p)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  years === p
                    ? "bg-emerald-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                {p} years
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Side-by-side comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* EV column */}
        <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
              <svg className="h-5 w-5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor">
                <path d="M11.983 1.907a.75.75 0 00-1.292-.657l-8.5 9.5A.75.75 0 002.75 12h6.572l-1.305 6.093a.75.75 0 001.292.657l8.5-9.5A.75.75 0 0017.25 8h-6.572l1.305-6.093z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Electric</h2>
              <p className="text-sm text-gray-500">
                {selectedCar.year_from} {selectedCar.make} {selectedCar.model}
              </p>
            </div>
          </div>

          <div className="space-y-0">
            <div className="grid grid-cols-3 items-center gap-4 pb-2 border-b border-gray-100 mb-1">
              <div className="text-xs font-semibold uppercase tracking-wide text-gray-400">Category</div>
              <div className="text-xs font-semibold uppercase tracking-wide text-gray-400 text-right">EV</div>
              <div className="text-xs font-semibold uppercase tracking-wide text-gray-400 text-right">Petrol</div>
            </div>
            <CostRow label="Purchase price" evValue={evCosts.purchasePrice} petrolValue={petrolCosts.purchasePrice} />
            <CostRow label="Fuel / electricity" evValue={evCosts.fuel} petrolValue={petrolCosts.fuel} note={`${annualMiles.toLocaleString("en-GB")} mi/year`} />
            <CostRow label="Road tax (VED)" evValue={evCosts.roadTax} petrolValue={petrolCosts.roadTax} />
            <CostRow label="Insurance" evValue={evCosts.insurance} petrolValue={petrolCosts.insurance} note="typical, varies by driver" />
            <CostRow label="Maintenance" evValue={evCosts.maintenance} petrolValue={petrolCosts.maintenance} />
            <CostRow label="Depreciation" evValue={evCosts.depreciation} petrolValue={petrolCosts.depreciation} note="simplified estimate" />
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-3 items-center gap-4">
            <div className="text-sm font-bold text-gray-900">Total ({years} yr)</div>
            <div className="text-right text-lg font-bold text-emerald-700">{gbp(evCosts.total)}</div>
            <div className="text-right text-lg font-bold text-gray-700">{gbp(petrolCosts.total)}</div>
          </div>
        </div>

        {/* Visual breakdown column */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-5">Cost breakdown</h2>

          {/* Stacked bars */}
          <div className="space-y-4 mb-6">
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="font-medium text-emerald-700">EV total</span>
                <span className="font-bold text-emerald-700">{gbp(evCosts.total)}</span>
              </div>
              <StackedBar breakdown={evCosts} maxTotal={maxTotal} colors="ev" />
            </div>
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <span className="font-medium text-gray-600">Petrol total</span>
                <span className="font-bold text-gray-700">{gbp(petrolCosts.total)}</span>
              </div>
              <StackedBar breakdown={petrolCosts} maxTotal={maxTotal} colors="petrol" />
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500 mb-6">
            {COST_CATEGORIES.map((cat) => (
              <span key={cat.key} className="flex items-center gap-1.5">
                <span className={`inline-block h-2.5 w-2.5 rounded-sm ${cat.evColor}`} />
                {cat.label}
              </span>
            ))}
          </div>

          {/* Savings callout */}
          <div
            className={`rounded-xl p-5 ${
              evIsCheaper
                ? "bg-emerald-50 border border-emerald-200"
                : "bg-amber-50 border border-amber-200"
            }`}
          >
            <p
              className={`text-2xl font-extrabold ${
                evIsCheaper ? "text-emerald-700" : "text-amber-700"
              }`}
            >
              {evIsCheaper ? `${gbp(totalSavings)} cheaper` : `${gbp(-totalSavings)} more expensive`}
            </p>
            <p
              className={`text-sm mt-1 ${
                evIsCheaper ? "text-emerald-600" : "text-amber-600"
              }`}
            >
              {evIsCheaper
                ? `The EV saves you ${gbp(totalSavings)} over ${years} years compared to the petrol car.`
                : `The EV costs ${gbp(-totalSavings)} more over ${years} years compared to the petrol car.`}
            </p>
            <p className="text-xs text-gray-500 mt-2">
              That&apos;s {gbp(Math.round(Math.abs(totalSavings) / (years * 12)))}/month {evIsCheaper ? "saved" : "extra"}.
            </p>
          </div>
        </div>
      </div>

      {/* Cumulative timeline */}
      <CumulativeTimeline evCosts={evCosts} petrolCosts={petrolCosts} years={years} />

      {/* Assumptions and methodology */}
      <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Assumptions and methodology</h3>
        <div className="text-xs text-gray-500 space-y-1.5">
          <p>
            Running costs computed by the HonestRange physics model. Insurance and
            maintenance are UK average estimates. Depreciation uses simplified
            straight-line assumptions.
          </p>
          <p>
            EV electricity cost is based on driveway (off-peak) charging. Petrol
            priced at 145p/litre. Road tax (VED) at the standard rate of
            &#163;{VED_PER_YEAR}/year for both sides (post-2025 rules).
          </p>
          <p>
            EV insurance estimated at &#163;600/year, petrol at &#163;700/year. EV
            maintenance estimated at &#163;300/year (tyres, wipers, brake fluid),
            petrol at &#163;600/year (oil, filters, brakes, exhaust, timing). EV
            depreciation at 10%/year on used vehicles, petrol at 15%/year.
          </p>
          <p>
            These are broad estimates for comparison purposes. Your actual costs
            will depend on your specific vehicle, driving habits, location, and
            insurance profile.
          </p>
        </div>
      </div>
    </div>
  );
}
