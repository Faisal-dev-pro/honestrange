"use client";

import { useState, useMemo } from "react";

// ──────────────────────────────────────────
// Default UK figures (November 2026)
// ──────────────────────────────────────────
const DEFAULTS = {
  annualMiles: 7400,
  petrolPricePerLitre: 160, // pence
  dieselPricePerLitre: 185, // pence
  electricityRate: 26.32, // pence per kWh (Ofgem Q4 2026 cap)
  evTariffRate: 7.5, // pence per kWh (Octopus Intelligent Go off-peak)
  publicChargingRate: 76, // pence per kWh (rapid charger average)
};

// Car presets: real-world fuel efficiency
const PETROL_CARS = [
  { label: "Small hatchback (e.g. Fiesta, Polo)", mpg: 38 },
  { label: "Medium hatchback (e.g. Golf, Focus)", mpg: 35 },
  { label: "Large saloon (e.g. 3 Series, A4)", mpg: 32 },
  { label: "Small SUV (e.g. Puma, T-Cross)", mpg: 33 },
  { label: "Medium SUV (e.g. Qashqai, Tucson)", mpg: 30 },
  { label: "Large SUV (e.g. X5, Q7)", mpg: 26 },
  { label: "Custom MPG", mpg: 36 },
];

const DIESEL_CARS = [
  { label: "Small hatchback (e.g. Fiesta, Polo)", mpg: 48 },
  { label: "Medium hatchback (e.g. Golf, Focus)", mpg: 44 },
  { label: "Large saloon (e.g. 3 Series, A4)", mpg: 40 },
  { label: "Small SUV (e.g. Puma, T-Cross)", mpg: 42 },
  { label: "Medium SUV (e.g. Qashqai, Tucson)", mpg: 38 },
  { label: "Large SUV (e.g. X5, Q7)", mpg: 32 },
  { label: "Custom MPG", mpg: 40 },
];

// EV presets: real-world efficiency (mi/kWh)
const EV_MODELS = [
  { label: "Nissan Leaf 40 kWh", milesPerKwh: 3.5 },
  { label: "Nissan Leaf 62 kWh", milesPerKwh: 3.3 },
  { label: "Renault Zoe", milesPerKwh: 3.7 },
  { label: "Hyundai Kona Electric", milesPerKwh: 3.8 },
  { label: "Kia e-Niro", milesPerKwh: 3.7 },
  { label: "MG ZS EV", milesPerKwh: 3.2 },
  { label: "Tesla Model 3 (Standard)", milesPerKwh: 3.6 },
  { label: "Tesla Model 3 (Long Range)", milesPerKwh: 3.5 },
  { label: "VW ID.3", milesPerKwh: 3.4 },
  { label: "Peugeot e-208", milesPerKwh: 3.6 },
  { label: "BMW i3", milesPerKwh: 3.4 },
  { label: "Fiat 500e", milesPerKwh: 3.8 },
  { label: "BYD Dolphin", milesPerKwh: 3.5 },
  { label: "Cupra Born", milesPerKwh: 3.3 },
  { label: "Average small EV", milesPerKwh: 3.6 },
  { label: "Average medium EV", milesPerKwh: 3.4 },
  { label: "Average large EV/SUV", milesPerKwh: 3.0 },
  { label: "Custom efficiency", milesPerKwh: 3.5 },
];

const CHARGING_MIX_OPTIONS = [
  { label: "100% home (EV tariff)", homePercent: 100, tariffType: "ev" as const },
  { label: "100% home (standard tariff)", homePercent: 100, tariffType: "standard" as const },
  { label: "80% home (EV tariff) / 20% public", homePercent: 80, tariffType: "ev" as const },
  { label: "80% home (standard) / 20% public", homePercent: 80, tariffType: "standard" as const },
  { label: "50% home / 50% public", homePercent: 50, tariffType: "standard" as const },
  { label: "100% public chargers", homePercent: 0, tariffType: "standard" as const },
];

// ──────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────
const LITRES_PER_GALLON = 4.54609;

function formatCurrency(pence: number): string {
  const pounds = pence / 100;
  return `£${pounds.toLocaleString("en-GB", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

function formatPence(p: number): string {
  return `${p.toFixed(1)}p`;
}

// ──────────────────────────────────────────
// Component
// ──────────────────────────────────────────
export default function EvSavingsCalculator() {
  // Your current car
  const [fuelType, setFuelType] = useState<"petrol" | "diesel">("petrol");
  const [carIndex, setCarIndex] = useState(0);
  const [customMpg, setCustomMpg] = useState(36);

  // Your driving
  const [annualMiles, setAnnualMiles] = useState(DEFAULTS.annualMiles);

  // Fuel price
  const [fuelPrice, setFuelPrice] = useState(DEFAULTS.petrolPricePerLitre);

  // EV selection
  const [evIndex, setEvIndex] = useState(0);
  const [customMilesPerKwh, setCustomMilesPerKwh] = useState(3.5);

  // Charging
  const [chargingMixIndex, setChargingMixIndex] = useState(0);
  const [electricityRate, setElectricityRate] = useState(DEFAULTS.electricityRate);
  const [evTariffRate, setEvTariffRate] = useState(DEFAULTS.evTariffRate);
  const [publicRate, setPublicRate] = useState(DEFAULTS.publicChargingRate);

  // Show advanced
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Derived values
  const carList = fuelType === "petrol" ? PETROL_CARS : DIESEL_CARS;
  const currentCar = carList[carIndex] || carList[0];
  const mpg = currentCar.label.includes("Custom") ? customMpg : currentCar.mpg;

  const currentEv = EV_MODELS[evIndex] || EV_MODELS[0];
  const milesPerKwh = currentEv.label.includes("Custom") ? customMilesPerKwh : currentEv.milesPerKwh;

  const chargingMix = CHARGING_MIX_OPTIONS[chargingMixIndex] || CHARGING_MIX_OPTIONS[0];

  // Update fuel price when toggling petrol/diesel
  const handleFuelTypeChange = (type: "petrol" | "diesel") => {
    setFuelType(type);
    setFuelPrice(type === "petrol" ? DEFAULTS.petrolPricePerLitre : DEFAULTS.dieselPricePerLitre);
    setCarIndex(0);
  };

  // Calculations
  const results = useMemo(() => {
    // Current car fuel cost
    const litresPerMile = 1 / (mpg / LITRES_PER_GALLON);
    const fuelCostPerMilePence = litresPerMile * fuelPrice;
    const annualFuelCostPence = fuelCostPerMilePence * annualMiles;

    // EV electricity cost
    const kwhPerMile = 1 / milesPerKwh;
    const homeRate = chargingMix.tariffType === "ev" ? evTariffRate : electricityRate;
    const homePercent = chargingMix.homePercent / 100;
    const publicPercent = 1 - homePercent;

    const blendedRatePerKwh = (homeRate * homePercent) + (publicRate * publicPercent);
    const evCostPerMilePence = kwhPerMile * blendedRatePerKwh;
    const annualEvCostPence = evCostPerMilePence * annualMiles;

    // Savings
    const annualSavingPence = annualFuelCostPence - annualEvCostPence;
    const fiveYearSavingPence = annualSavingPence * 5;
    const monthlySavingPence = annualSavingPence / 12;

    // Per-mile comparison
    return {
      fuelCostPerMile: fuelCostPerMilePence,
      evCostPerMile: evCostPerMilePence,
      annualFuelCost: annualFuelCostPence,
      annualEvCost: annualEvCostPence,
      annualSaving: annualSavingPence,
      fiveYearSaving: fiveYearSavingPence,
      monthlySaving: monthlySavingPence,
      blendedRate: blendedRatePerKwh,
    };
  }, [mpg, fuelPrice, annualMiles, milesPerKwh, chargingMix, electricityRate, evTariffRate, publicRate]);

  const isPositiveSaving = results.annualSaving > 0;

  return (
    <div>
      {/* Input section */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">
          Calculate your savings
        </h2>

        {/* Your current car */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Your current car
          </h3>

          {/* Fuel type toggle */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => handleFuelTypeChange("petrol")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                fuelType === "petrol"
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Petrol
            </button>
            <button
              onClick={() => handleFuelTypeChange("diesel")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                fuelType === "diesel"
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Diesel
            </button>
          </div>

          {/* Car type selector */}
          <label className="block text-sm text-gray-600 mb-1">Car type</label>
          <select
            value={carIndex}
            onChange={(e) => setCarIndex(Number(e.target.value))}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
          >
            {carList.map((car, i) => (
              <option key={i} value={i}>
                {car.label} ({car.mpg} mpg)
              </option>
            ))}
          </select>

          {currentCar.label.includes("Custom") && (
            <div className="mt-3">
              <label className="block text-sm text-gray-600 mb-1">
                Your real-world MPG
              </label>
              <input
                type="number"
                value={customMpg}
                onChange={(e) => setCustomMpg(Number(e.target.value) || 1)}
                min={10}
                max={80}
                className="w-32 rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>
          )}
        </div>

        {/* Annual mileage */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Your driving
          </h3>
          <label className="block text-sm text-gray-600 mb-1">
            Annual mileage
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={1000}
              max={30000}
              step={500}
              value={annualMiles}
              onChange={(e) => setAnnualMiles(Number(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <span className="text-sm font-medium text-gray-900 w-20 text-right tabular-nums">
              {annualMiles.toLocaleString()} mi
            </span>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>1,000</span>
            <span>UK avg: 7,400</span>
            <span>30,000</span>
          </div>
        </div>

        {/* EV you&apos;re considering */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            EV you&apos;re considering
          </h3>
          <label className="block text-sm text-gray-600 mb-1">Model</label>
          <select
            value={evIndex}
            onChange={(e) => setEvIndex(Number(e.target.value))}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
          >
            {EV_MODELS.map((ev, i) => (
              <option key={i} value={i}>
                {ev.label} ({ev.milesPerKwh} mi/kWh)
              </option>
            ))}
          </select>

          {currentEv.label.includes("Custom") && (
            <div className="mt-3">
              <label className="block text-sm text-gray-600 mb-1">
                Efficiency (miles per kWh)
              </label>
              <input
                type="number"
                value={customMilesPerKwh}
                onChange={(e) => setCustomMilesPerKwh(Number(e.target.value) || 1)}
                min={1}
                max={6}
                step={0.1}
                className="w-32 rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>
          )}
        </div>

        {/* Charging mix */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            How you&apos;d charge
          </h3>
          <label className="block text-sm text-gray-600 mb-1">
            Charging mix
          </label>
          <select
            value={chargingMixIndex}
            onChange={(e) => setChargingMixIndex(Number(e.target.value))}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
          >
            {CHARGING_MIX_OPTIONS.map((opt, i) => (
              <option key={i} value={i}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Advanced settings */}
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-4"
        >
          <svg
            className={`h-4 w-4 transition-transform ${showAdvanced ? "rotate-90" : ""}`}
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M6 4L10 8L6 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Adjust energy prices
        </button>

        {showAdvanced && (
          <div className="rounded-lg bg-gray-50 p-4 space-y-4 mb-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  {fuelType === "petrol" ? "Petrol" : "Diesel"} price (p/litre)
                </label>
                <input
                  type="number"
                  value={fuelPrice}
                  onChange={(e) => setFuelPrice(Number(e.target.value) || 1)}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Standard electricity (p/kWh)
                </label>
                <input
                  type="number"
                  value={electricityRate}
                  onChange={(e) => setElectricityRate(Number(e.target.value) || 1)}
                  step={0.1}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  EV tariff off-peak (p/kWh)
                </label>
                <input
                  type="number"
                  value={evTariffRate}
                  onChange={(e) => setEvTariffRate(Number(e.target.value) || 1)}
                  step={0.1}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Public rapid charging (p/kWh)
                </label>
                <input
                  type="number"
                  value={publicRate}
                  onChange={(e) => setPublicRate(Number(e.target.value) || 1)}
                  step={1}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>
            <p className="text-xs text-gray-400">
              Defaults: Petrol 160p/L, Diesel 185p/L, Electricity 26.32p/kWh
              (Ofgem Q4 2026 cap), EV tariff 7.5p/kWh (Octopus Intelligent Go),
              Public rapid 76p/kWh (Zapmap avg).
            </p>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="mt-8 rounded-2xl border-2 border-emerald-200 bg-gradient-to-b from-emerald-50 to-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Your results</h2>

        {/* Headline saving */}
        <div className="text-center mb-8">
          <p className="text-sm text-gray-500 mb-1">
            {isPositiveSaving ? "You'd save" : "It would cost you more by"}
          </p>
          <p
            className={`text-5xl sm:text-6xl font-bold tracking-tight ${
              isPositiveSaving ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {formatCurrency(Math.abs(results.annualSaving))}
          </p>
          <p className="text-sm text-gray-500 mt-1">per year on fuel</p>
        </div>

        {/* Three key figures */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="rounded-xl bg-white border border-gray-100 p-4 text-center">
            <p className="text-sm text-gray-500 mb-1">Monthly saving</p>
            <p
              className={`text-2xl font-bold ${
                isPositiveSaving ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {formatCurrency(Math.abs(results.monthlySaving))}
            </p>
          </div>
          <div className="rounded-xl bg-white border border-gray-100 p-4 text-center">
            <p className="text-sm text-gray-500 mb-1">5-year saving</p>
            <p
              className={`text-2xl font-bold ${
                isPositiveSaving ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {formatCurrency(Math.abs(results.fiveYearSaving))}
            </p>
          </div>
          <div className="rounded-xl bg-white border border-gray-100 p-4 text-center">
            <p className="text-sm text-gray-500 mb-1">EV cost per mile</p>
            <p className="text-2xl font-bold text-gray-900">
              {formatPence(results.evCostPerMile)}
            </p>
          </div>
        </div>

        {/* Side by side comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Current car */}
          <div className="rounded-xl bg-gray-50 border border-gray-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                <svg className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900">
                Your {fuelType} car
              </h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Cost per mile</span>
                <span className="font-medium text-gray-900">
                  {formatPence(results.fuelCostPerMile)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Annual fuel cost</span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(results.annualFuelCost)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Efficiency</span>
                <span className="font-medium text-gray-900">{mpg} mpg</span>
              </div>
            </div>
          </div>

          {/* EV */}
          <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-emerald-200 flex items-center justify-center">
                <svg className="w-4 h-4 text-emerald-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900">
                {currentEv.label.includes("Custom") ? "Your EV" : currentEv.label}
              </h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Cost per mile</span>
                <span className="font-medium text-emerald-700">
                  {formatPence(results.evCostPerMile)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Annual electricity cost</span>
                <span className="font-medium text-emerald-700">
                  {formatCurrency(results.annualEvCost)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Blended rate</span>
                <span className="font-medium text-emerald-700">
                  {results.blendedRate.toFixed(1)}p/kWh
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Efficiency</span>
                <span className="font-medium text-emerald-700">
                  {milesPerKwh} mi/kWh
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Methodology note */}
        <p className="text-xs text-gray-400 mt-6 leading-relaxed">
          Fuel costs only. Does not include insurance, road tax, servicing, or
          depreciation. Petrol/diesel calculation: miles / mpg x 4.546 litres
          per gallon x price per litre. EV calculation: miles / efficiency x
          blended electricity rate. Energy prices as of November 2026. Your
          actual costs will vary based on driving style, routes, and local energy
          prices.
        </p>
      </div>
    </div>
  );
}
