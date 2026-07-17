import type { Charging, PersonaliseInput } from "@/lib/cars/derive";

// Controlled inputs for F2 (SPEC §3/§6): age, mileage, annual miles, charging
// situation (+ a fast-charge toggle that feeds the degradation model). Every
// change bubbles up so the parent re-derives via the engine — live recompute.

function Slider({
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-semibold text-gray-900">
          {value.toLocaleString("en-GB")}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full accent-primary"
      />
    </label>
  );
}

export function PersonalisePanel({
  value,
  onChange,
}: {
  value: PersonaliseInput;
  onChange: (next: PersonaliseInput) => void;
}) {
  const set = (patch: Partial<PersonaliseInput>) =>
    onChange({ ...value, ...patch });

  return (
    <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
      <h2 className="font-display text-lg font-semibold text-gray-900">
        Make it about your life
      </h2>
      <p className="mt-1 text-sm text-gray-500">
        Every number on this page updates as you change these.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Slider
          label="Car age"
          value={value.ageYears}
          min={0}
          max={12}
          step={1}
          suffix=" yrs"
          onChange={(ageYears) => set({ ageYears })}
        />
        <Slider
          label="Odometer"
          value={value.odometerMi}
          min={0}
          max={150000}
          step={1000}
          suffix=" mi"
          onChange={(odometerMi) => set({ odometerMi })}
        />
        <Slider
          label="Your annual mileage"
          value={value.annualMiles}
          min={2000}
          max={30000}
          step={500}
          suffix=" mi/yr"
          onChange={(annualMiles) => set({ annualMiles })}
        />

        <label className="block">
          <span className="text-sm font-medium text-gray-700">
            Charging situation
          </span>
          <select
            value={value.charging}
            onChange={(e) => set({ charging: e.target.value as Charging })}
            className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="driveway">Driveway / home charger</option>
            <option value="on_street">On-street / public AC</option>
            <option value="none">No home charging</option>
          </select>
        </label>
      </div>

      <label className="mt-4 flex items-center gap-2 text-sm text-gray-700">
        <input
          type="checkbox"
          checked={value.fastChargeHeavy}
          onChange={(e) => set({ fastChargeHeavy: e.target.checked })}
          className="accent-primary"
        />
        Mostly rapid-charged (heavier battery wear)
      </label>
    </div>
  );
}
