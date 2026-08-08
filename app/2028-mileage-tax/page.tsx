import type { Metadata } from "next";
import Link from "next/link";
import { constants } from "@/lib/physics";

// Standalone eVED explainer (SPEC §6 /2028-mileage-tax). Short, static (SSG).
// The per-mile rate and VED figure are imported from the engine constants so this
// page never drifts from what the cost model actually applies.

export const metadata: Metadata = {
  title: "2028 EV Road Tax Explained: 3p/Mile Cost Calculator",
  description:
    "What the expected 3p-per-mile charge on electric cars from 2028 means for your running costs, with worked examples by car model.",
};

const RATE = constants.EVED_PENCE_PER_MILE; // pence per mile
const VED = constants.VED_STANDARD_GBP; // £/year

const EXAMPLE_MILEAGES = [5000, 8000, 12000, 15000];

function annualEved(miles: number): number {
  return (miles * RATE) / 100;
}

export default function MileageTaxPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        2028 road tax explainer
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-gray-900">
        The {RATE}p-per-mile EV road charge from April 2028
      </h1>

      <p className="mt-4 text-lg text-gray-600">
        As more drivers switch to electric, fuel-duty revenue falls. To replace
        it, the Government has signalled a <strong>per-mile charge for electric
        cars</strong> from the 2028/29 tax year, reported at around{" "}
        <strong>{RATE}p per mile</strong>, on top of the standard rate of
        vehicle excise duty (VED) that EVs already pay (currently £{VED} a year).
      </p>

      <h2 className="mt-8 font-display text-xl font-semibold text-gray-900">
        What it would cost you
      </h2>
      <p className="mt-2 text-gray-600">
        The charge is simply your annual mileage × {RATE}p. So the more you
        drive, the more it adds:
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-gray-200 text-xs uppercase tracking-wide text-gray-500">
              <th className="py-2 pr-4">Annual mileage</th>
              <th className="py-2 pr-4">Extra per year</th>
              <th className="py-2">Extra per month</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLE_MILEAGES.map((miles) => {
              const yearly = annualEved(miles);
              return (
                <tr key={miles} className="border-b border-gray-100">
                  <td className="py-2 pr-4 font-medium text-gray-900">
                    {miles.toLocaleString("en-GB")} miles
                  </td>
                  <td className="py-2 pr-4 font-mono text-gray-700">
                    £{yearly.toFixed(0)}
                  </td>
                  <td className="py-2 font-mono text-gray-700">
                    £{(yearly / 12).toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-4 rounded-md bg-caveat/10 px-4 py-3 text-sm text-caveat">
        This is an announced, indicative policy. The exact rate and start date
        may change before it takes effect. We update these figures as it&apos;s
        confirmed.
      </p>

      <h2 className="mt-8 font-display text-xl font-semibold text-gray-900">
        See it for your car
      </h2>
      <p className="mt-2 text-gray-600">
        Every{" "}
        <Link href="/cars" className="text-primary underline">
          model page
        </Link>{" "}
        shows your running cost both <em>now</em> and <em>from 2028</em> with the{" "}
        {RATE}p/mile charge included, next to a petrol comparator, so you can
        see the real before-and-after for the exact car and mileage you have in
        mind.
      </p>

      <p className="mt-4 text-gray-600">
        Want to model the charge on its own? The independent{" "}
        <a
          href="https://wattsdue.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline"
        >
          WattsDue pay-per-mile calculator
        </a>{" "}
        (wattsdue.com) lets you run the numbers for any mileage.
      </p>

      <footer className="mt-10 flex flex-wrap gap-3 border-t border-gray-200 pt-6 text-sm">
        <Link
          href="/cars"
          className="rounded-md bg-primary px-4 py-2 font-medium text-white"
        >
          See real running costs by car
        </Link>
        <Link
          href="/questions"
          className="rounded-md border border-gray-300 px-4 py-2 font-medium text-gray-700"
        >
          More real-life answers
        </Link>
      </footer>

      <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-gray-400">
        <a href="mailto:contact@honestrange.co.uk" className="hover:text-gray-600 transition-colors">contact@honestrange.co.uk</a>
        <Link href="/privacy" className="hover:text-gray-600 transition-colors">Privacy</Link>
        <Link href="/terms" className="hover:text-gray-600 transition-colors">Terms</Link>
        <Link href="/cookies" className="hover:text-gray-600 transition-colors">Cookies</Link>
      </div>
    </main>
  );
}
