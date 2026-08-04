import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Cost cluster.
// Targets: "EV insurance cost UK", "electric car insurance UK 2026",
// "why is EV insurance more expensive", "cheapest EV to insure UK"

export const metadata: Metadata = {
  title: "Electric Car Insurance Cost UK 2026: Why It's More & How to Save",
  description:
    "Average EV insurance is ~£654/year, 10-15% more than petrol. Why it costs more, which cars are cheapest to insure, and how to cut your premium.",
};

export default function EvInsuranceCostsUk() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-3xl px-5 py-12 pt-24">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="transition-colors hover:text-emerald-600">Home</Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-gray-700 font-medium">Guide</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M10 2v16M14 5H8a3 3 0 000 6h4a3 3 0 010 6H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Cost
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Electric car insurance in the UK: why it costs more and how to save
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            EV insurance runs about 10-15% more than a comparable petrol car. It&apos;s not
            catastrophic, but it&apos;s real, and there are concrete ways to bring it down.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>The honest numbers</h2>
            <p>
              Average fully comprehensive EV insurance in the UK sits at roughly £654 per year
              in 2026. The equivalent petrol car comes in at around £551–£607, depending on
              make and model. That&apos;s a gap of 10–15%: noticeable, but not the
              deal-breaker some headlines suggest.
            </p>
            <p>
              The gap has narrowed over the past two years as more insurers have built EV
              expertise, more repair shops have tooled up, and claims data has matured. But
              it&apos;s still there, and it&apos;s worth understanding why.
            </p>

            <h2>Why EV insurance costs more</h2>
            <p>
              Five factors drive the premium difference:
            </p>
            <p>
              <strong>Repair costs are higher.</strong> Thatcham Research data shows EV repairs
              cost roughly 25% more than equivalent petrol car repairs. Structural battery
              enclosures, high-voltage cabling, and lightweight body panels all need specialist
              handling.
            </p>
            <p>
              <strong>Repairs take longer.</strong> EV repairs take around 14% longer on average.
              Longer repair times mean longer courtesy car provision, which pushes up insurers&apos;
              costs.
            </p>
            <p>
              <strong>Battery replacement is expensive.</strong> A new battery pack costs anywhere
              from £5,000 to £15,000 or more depending on the car. Even a minor impact to the
              battery enclosure can trigger a full replacement if the insurer can&apos;t confirm
              the cells are undamaged.
            </p>
            <p>
              <strong>Fewer specialist repair shops.</strong> Not every body shop is equipped to
              work on high-voltage vehicles. Limited supply of qualified repairers means less
              price competition on labour.
            </p>
            <p>
              <strong>Higher purchase prices.</strong> Used EVs still tend to cost more than
              petrol equivalents, and higher replacement value means higher premiums.
            </p>

            <h2>Which used EVs are cheapest to insure</h2>
            <p>
              Insurance group matters more than brand. Lower-value, lower-performance EVs sit in
              lower groups and attract cheaper premiums:
            </p>
            <p>
              <strong>Lower insurance groups:</strong> the{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                VW e-Up!
              </Link>
              , Renault Zoe, Nissan Leaf, and MG ZS EV all sit in relatively modest insurance
              groups. These are among the cheapest used EVs to insure in the UK.
            </p>
            <p>
              <strong>Higher insurance groups:</strong> the Tesla Model 3 and BMW i3 sit higher,
              partly because of parts cost and partly because of performance. A Long Range Tesla
              Model 3 can be two or three insurance groups above a base Nissan Leaf.
            </p>
            <p>
              Check individual{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car pages
              </Link>{" "}
              for the insurance group of each model and what that means for your total monthly cost.
            </p>

            <h2>How to reduce your premium</h2>
            <p>
              <strong>Compare widely.</strong> EV insurance pricing varies enormously between
              providers. Some insurers have invested in EV claims data and price competitively;
              others haven&apos;t and charge a blanket premium. Always compare at least five quotes.
            </p>
            <p>
              <strong>Consider telematics (black box) insurance.</strong> If you&apos;re a careful
              driver, a telematics policy can cut your premium significantly. EVs&apos; smooth
              driving characteristics tend to score well on telematics metrics.
            </p>
            <p>
              <strong>Increase your voluntary excess.</strong> Raising your voluntary excess from
              £250 to £500 can reduce your annual premium noticeably. Only do this if you can
              comfortably afford the higher excess in the event of a claim.
            </p>
            <p>
              <strong>Install a home charger.</strong> Some insurers view a home charger positively:
              it means the car is parked on a driveway or in a garage overnight rather than on
              the street, which lowers theft and vandalism risk.
            </p>
            <p>
              <strong>Take an advanced driver course.</strong> Pass Plus or IAM RoadSmart
              qualifications are recognised by many insurers and can earn a discount.
            </p>
            <p>
              <strong>Multi-car policies.</strong> If your household has more than one vehicle,
              a multi-car policy often works out cheaper than insuring each car separately.
            </p>

            <h2>Specialist EV cover to look for</h2>
            <p>
              Standard motor policies cover the basics, but EV-specific add-ons are worth checking:
            </p>
            <p>
              <strong>Battery protection.</strong> Some policies explicitly cover battery
              degradation below a certain health threshold, or guarantee replacement if the
              battery is damaged beyond economical repair.
            </p>
            <p>
              <strong>Charging cable cover.</strong> Charging cables cost £200–£500 to replace
              and are a common target for theft. Not all standard policies cover them as standard.
            </p>
            <p>
              <strong>Recovery to a charging point.</strong> If your EV runs out of charge, some
              policies include flatbed recovery to the nearest charger rather than just the
              nearest garage.
            </p>
            <p>
              <strong>Hire car while charging.</strong> If your car is off the road for repairs,
              some EV-specialist policies provide an electric courtesy car so you&apos;re not
              stuck with a petrol hire car and unfamiliar running costs.
            </p>

            <h2>Insurance in the total cost picture</h2>
            <p>
              Insurance is one line in your monthly running cost, and it&apos;s worth keeping
              it in perspective. Even at £654 a year, that&apos;s roughly £55 a month. For most
              drivers who charge at home, the fuel savings alone more than offset the insurance
              premium difference.
            </p>
            <p>
              A typical used EV driver with home charging saves £80–£120 a month on fuel compared
              to petrol. Subtract the extra £8–£12 a month for higher insurance and you&apos;re
              still well ahead. The insurance gap is real but it doesn&apos;t break the economics.
            </p>
            <p>
              For the full monthly cost breakdown, including energy, insurance, VED, and the coming 2028
              road charge, check any{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>
              . Set your mileage and charging situation and see what it actually costs.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost comparison
            </Link>
            <Link href="/questions/is-an-electric-car-cheaper-than-petrol-in-the-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Is an EV cheaper than petrol in the UK?
            </Link>
            <Link href="/questions/how-much-does-it-cost-to-run-an-ev-per-month" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              How much does it cost to run an EV per month?
            </Link>
            <Link href="/guides/ev-grants-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV grants and incentives UK
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See the full monthly cost for your car
          </h2>
          <p className="mt-2 text-emerald-100">
            Insurance is just one piece. Set your mileage and charging situation to see the complete monthly running cost.
          </p>
          <Link
            href="/cars"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            Browse models
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="mx-auto max-w-3xl px-5 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} HonestRange. Built on physics, not marketing.
        </div>
      </footer>
    </div>
  );
}
