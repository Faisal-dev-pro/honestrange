import type { CostResult } from "@/lib/physics";
import { gbp2 } from "@/lib/format";

// Cost block (SPEC §6): now / from-2028 / petrol comparator + an honest verdict.
// Figures come straight from monthlyCost(); this component only lays them out and
// phrases the verdict the numbers dictate.

function CostTile({
  label,
  value,
  sub,
  tone = "default",
}: {
  label: string;
  value: string;
  sub?: string;
  tone?: "default" | "petrol" | "caveat";
}) {
  const border =
    tone === "petrol"
      ? "border-gray-300"
      : tone === "caveat"
        ? "border-caveat/40 bg-caveat/5"
        : "border-primary/30 bg-primary/5";
  return (
    <div className={`rounded-lg border p-4 ${border}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
        {label}
      </p>
      <p className="mt-1 font-display text-2xl font-bold text-gray-900">
        {value}
        <span className="text-sm font-normal text-gray-500"> /mo</span>
      </p>
      {sub ? <p className="mt-1 text-xs text-gray-500">{sub}</p> : null}
    </div>
  );
}

export function CostBlock({
  costNow,
  cost2028,
  tariffLabel,
}: {
  costNow: CostResult;
  cost2028: CostResult;
  tariffLabel: string;
}) {
  const petrol = costNow.monthly_petrol_comparator_gbp;
  const now = costNow.monthly_total_gbp;
  const delta = petrol - now; // positive → EV is cheaper
  const cheaper = costNow.verdict_cheaper_than_petrol;
  const evedMonthly = cost2028.monthly_eved_gbp;

  return (
    <div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <CostTile
          label={`Now (${tariffLabel})`}
          value={gbp2(now)}
          sub={`energy ${gbp2(costNow.monthly_energy_gbp)} + VED ${gbp2(costNow.monthly_ved_gbp)}`}
        />
        <CostTile
          label="From 2028 (+3p/mile eVED)"
          value={gbp2(cost2028.monthly_total_gbp)}
          sub={`includes ${gbp2(evedMonthly)} eVED`}
          tone="caveat"
        />
        <CostTile
          label="Petrol equivalent (40 mpg)"
          value={gbp2(petrol)}
          sub="fuel only"
          tone="petrol"
        />
      </div>

      <p
        className={`mt-4 rounded-md px-4 py-3 text-sm font-medium ${
          cheaper
            ? "bg-primary/10 text-primary"
            : "bg-caveat/10 text-caveat"
        }`}
      >
        {cheaper
          ? `On ${tariffLabel} charging this is about ${gbp2(delta)}/month cheaper to run than a 40 mpg petrol car.`
          : `On ${tariffLabel} charging this costs about ${gbp2(-delta)}/month more than a 40 mpg petrol car — on these numbers an EV may not save you money here. Home off-peak charging would change the answer.`}
      </p>
    </div>
  );
}
