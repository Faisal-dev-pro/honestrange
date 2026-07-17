"use client";

import { useMemo, useState } from "react";
import {
  derive,
  type PersonaliseInput,
} from "@/lib/cars/derive";
import type {
  DegradationProfile,
  TariffRates,
  VehicleParams,
} from "@/lib/physics";
import { PersonalisePanel } from "./PersonalisePanel";
import { RangeCards } from "./RangeCards";
import { RangeTempCurve } from "./RangeTempCurve";
import { CostBlock } from "./CostBlock";
import { JourneyTwin } from "./JourneyTwin";

// Owns the personalise state and re-derives every figure through the pure engine
// (derive.ts) on each change. Rendered on the server too (Next SSRs client
// components' first paint), so the default numbers ship in the HTML for SEO —
// then the browser hydrates and recompute is instant and local.

export function ModelExplorer({
  vehicle,
  profile,
  tariffs,
  initial,
}: {
  vehicle: VehicleParams;
  profile: DegradationProfile;
  tariffs: TariffRates;
  initial: PersonaliseInput;
}) {
  const [input, setInput] = useState<PersonaliseInput>(initial);
  const model = useMemo(
    () => derive(vehicle, profile, tariffs, input),
    [vehicle, profile, tariffs, input],
  );

  return (
    <div className="space-y-8">
      {/* Real range */}
      <section>
        <h2 className="font-display text-xl font-semibold text-gray-900">
          What it really does
        </h2>
        <div className="mt-3">
          <RangeCards cards={model.rangeCards} soh={model.soh} />
        </div>
        <RangeTempCurve curve={model.curve} />
      </section>

      {/* Personalise */}
      <section>
        <PersonalisePanel value={input} onChange={setInput} />
      </section>

      {/* Cost */}
      <section>
        <h2 className="font-display text-xl font-semibold text-gray-900">
          What it really costs
        </h2>
        <div className="mt-3">
          <CostBlock
            costNow={model.costNow}
            cost2028={model.cost2028}
            tariffLabel={model.tariffLabel}
          />
        </div>
      </section>

      {/* Journey twin — collapsed by default, uses the personalised SoH */}
      <JourneyTwin vehicle={vehicle} soh={model.soh} tariffs={tariffs} />
    </div>
  );
}
