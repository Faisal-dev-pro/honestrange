import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Cluster support article: Cost cluster.
// Targets: "EV insurance cost UK", "electric car insurance UK 2026",
// "why is EV insurance more expensive", "cheapest EV to insure UK",
// "electric car insurance groups", "EV insurance groups UK",
// "cheapest electric car to insure", "Tesla Model 3 insurance group"

export const metadata: Metadata = {
  title: "Electric Car Insurance UK 2026: Groups, Costs & How to Save",
  description:
    "Insurance groups and typical premiums for every popular used EV in the UK. Nissan Leaf from group 21, Tesla Model 3 group 48. How to cut your premium by up to 30%.",
};

const insuranceData = [
  { model: "Dacia Spring", slug: "dacia-spring-25-2024", group: "8–12", premium: "£350–450" },
  { model: "Renault Zoe (ZE50)", slug: "renault-zoe-ze50-2019", group: "14", premium: "£400–500" },
  { model: "VW e-Golf", slug: "vw-e-golf-36-2017", group: "15–18", premium: "£400–500" },
  { model: "Nissan Leaf (40 kWh)", slug: "nissan-leaf-40-2018", group: "21–24", premium: "£420–520" },
  { model: "Kia Soul EV", slug: "kia-soul-ev-64-2020", group: "18–24", premium: "£450–550" },
  { model: "VW ID.3 Pro", slug: "vw-id3-pro-58-2020", group: "18–29", premium: "£460–600" },
  { model: "Kia e-Niro (64 kWh)", slug: "kia-e-niro-64-2019", group: "20–28", premium: "£480–580" },
  { model: "MG ZS EV", slug: "mg-zs-ev-44-2019", group: "21–28", premium: "£450–550" },
  { model: "Peugeot e-208", slug: "peugeot-e208-50-2019", group: "22–26", premium: "£450–550" },
  { model: "Vauxhall Corsa-e", slug: "vauxhall-corsa-e-50-2020", group: "22–26", premium: "£450–550" },
  { model: "Nissan Leaf e+ (62 kWh)", slug: "nissan-leaf-eplus-62-2019", group: "25–28", premium: "£480–580" },
  { model: "Hyundai Kona Electric", slug: "hyundai-kona-electric-64-2018", group: "25–31", premium: "£500–620" },
  { model: "MG5 EV Long Range", slug: "mg5-ev-lr-61-2021", group: "27–32", premium: "£500–600" },
  { model: "BMW i3 (42 kWh)", slug: "bmw-i3-42-2018", group: "28–34", premium: "£550–700" },
  { model: "BYD Dolphin", slug: "byd-dolphin-60-2023", group: "33", premium: "£550–650" },
  { model: "BYD Atto 3", slug: "byd-atto3-60-2022", group: "38", premium: "£600–750" },
  { model: "Tesla Model 3 SR+", slug: "tesla-model-3-srplus-2019", group: "48–50", premium: "£800–1,000" },
  { model: "Tesla Model 3 LR", slug: "tesla-model-3-lr-2019", group: "48–50", premium: "£850–1,100" },
];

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
            Electric car insurance UK: every model&apos;s group, what it costs, and how to save
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Insurance groups and typical premiums for every popular used EV on
            sale in the UK. From Dacia Spring at group 8 to Tesla Model 3 at
            group 48, plus nine concrete ways to cut your premium by up to 30%.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">

            {/* ---- Section 1: The honest numbers ---- */}
            <h2>The honest numbers (2026 update)</h2>
            <p>
              Average fully comprehensive EV insurance in the UK sits at roughly
              <strong> &pound;654 per year</strong> in 2026. The equivalent petrol car
              comes in at around &pound;551 to &pound;607, depending on make and
              model. That&apos;s a gap of roughly 1 to 5 per cent for most
              models, down from 13 per cent just two years ago.
            </p>
            <p>
              The gap has narrowed significantly as more insurers have built EV
              claims expertise, more body shops have invested in high-voltage
              training, and the repair parts supply chain has matured. For
              budget-friendly models like the Nissan Leaf or Renault Zoe, the
              gap is now close to zero. For higher-performance models like the
              Tesla Model 3 Long Range, it remains wider because of parts cost
              and repair complexity.
            </p>
            <p>
              The headline? EV insurance is not the deal-breaker that older
              articles suggest. It is still slightly higher on average, but for
              most used EVs the difference adds less than &pound;10 per month to
              your running costs.
            </p>

            {/* ---- Section 2: Insurance groups table ---- */}
            <h2>Insurance groups for every popular used EV</h2>
            <p>
              Insurance groups run from 1 (cheapest to insure) to 50 (most
              expensive). The group is set by the Association of British
              Insurers and Thatcham Research based on purchase price, repair
              cost, performance, safety features, and parts availability. A
              lower group does not guarantee a lower premium, but it is the
              single strongest predictor.
            </p>
            <p>
              The table below covers all 18 popular used EVs available through
              HonestRange, sorted from cheapest to most expensive to insure.
              Premiums shown are typical 2026 comprehensive quotes for a
              30-to-50 year old driver with a clean licence and three or more
              years of no-claims bonus. Your actual quote will vary based on
              location, annual mileage, and personal circumstances.
            </p>

            <div className="overflow-x-auto mt-6 mb-6">
              <table className="w-full border-collapse rounded-lg border border-gray-200 text-sm">
                <thead>
                  <tr className="bg-emerald-50 text-left">
                    <th className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Model</th>
                    <th className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Insurance Group</th>
                    <th className="px-4 py-3 font-semibold text-gray-900 border-b border-gray-200">Typical Annual Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {insuranceData.map((row, i) => (
                    <tr key={row.slug} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 border-b border-gray-100">
                        <Link
                          href={`/cars/${row.slug}`}
                          className="text-emerald-600 hover:text-emerald-700 font-medium"
                        >
                          {row.model}
                        </Link>
                      </td>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-700">{row.group}</td>
                      <td className="px-4 py-3 border-b border-gray-100 text-gray-700">{row.premium}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm text-gray-500 italic">
              Sources: Thatcham Research group ratings, MoneySupermarket average
              premium data, and insurer quote comparisons. Premiums are
              indicative and updated for 2026. Click any model name to see its
              full running cost breakdown on HonestRange.
            </p>

            {/* ---- Section 3: Why EV insurance costs more ---- */}
            <h2>Why EV insurance costs more than petrol</h2>
            <p>
              Five factors explain the premium difference. Understanding them
              helps you pick a model and policy that minimises the gap.
            </p>
            <p>
              <strong>1. Repair costs are higher.</strong> Thatcham Research
              data shows EV repairs cost roughly 25% more than equivalent petrol
              car repairs. Structural battery enclosures, high-voltage cabling,
              and lightweight aluminium or composite body panels all need
              specialist handling and materials.
            </p>
            <p>
              <strong>2. Repairs take longer.</strong> EV repairs take around
              14% longer on average. Longer repair times mean longer courtesy
              car provision and higher storage costs, both of which push up
              insurers&apos; claim costs.
            </p>
            <p>
              <strong>3. Battery replacement is expensive.</strong> A new
              battery pack costs anywhere from &pound;5,000 to &pound;15,000 or
              more depending on the car. Even a minor impact to the battery
              enclosure can trigger a full replacement if the insurer cannot
              confirm the cells are undamaged. This is the single biggest cost
              risk insurers price into EV premiums.
            </p>
            <p>
              <strong>4. Fewer specialist repair shops.</strong> Not every body
              shop is equipped to work on high-voltage vehicles. Limited supply
              of qualified repairers means less competition on labour rates.
              This is improving year on year, but the gap has not fully closed.
            </p>
            <p>
              <strong>5. Higher purchase prices.</strong> Even on the used
              market, EVs tend to cost more than their petrol equivalents.
              Higher replacement value means higher premiums, because the
              insurer&apos;s maximum payout in a total loss is higher.
            </p>

            {/* ---- Section 4: Cheapest to insure ---- */}
            <h2>The five cheapest used EVs to insure in the UK</h2>
            <p>
              If keeping insurance costs low is a priority, these five models
              offer the best combination of low insurance group, affordable
              parts, and modest performance.
            </p>
            <p>
              <strong>1.{" "}
              <Link href="/cars/dacia-spring-25-2024" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Dacia Spring
              </Link>
              {" "}(group 8 to 12).</strong> The cheapest EV to insure in the
              UK by a wide margin. Its low purchase price, small battery, and
              modest performance keep it in single-digit insurance groups. Typical
              premiums run &pound;350 to &pound;450 per year. For city driving
              on a budget, this is hard to beat on total cost.
            </p>
            <p>
              <strong>2.{" "}
              <Link href="/cars/renault-zoe-ze50-2019" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Renault Zoe (ZE50)
              </Link>
              {" "}(group 14).</strong> A well-established model with plentiful
              parts supply and a wide network of experienced repairers. Group 14
              puts it firmly in affordable territory, with premiums typically
              &pound;400 to &pound;500. The Zoe&apos;s popularity works in your
              favour here: insurers have deep claims data, which means better
              pricing.
            </p>
            <p>
              <strong>3.{" "}
              <Link href="/cars/vw-e-golf-36-2017" className="text-emerald-600 hover:text-emerald-700 font-medium">
                VW e-Golf
              </Link>
              {" "}(group 15 to 18).</strong> Built on the standard Golf
              platform, which means body panels and non-drivetrain parts are
              shared with one of the most common cars on UK roads. That parts
              commonality keeps repair costs and insurance groups low. Expect
              &pound;400 to &pound;500 per year.
            </p>
            <p>
              <strong>4.{" "}
              <Link href="/cars/nissan-leaf-40-2018" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Nissan Leaf (40 kWh)
              </Link>
              {" "}(group 21 to 24).</strong> The UK&apos;s best-selling EV
              historically. Huge parts availability, thousands of trained
              technicians, and mature claims data all work to keep premiums
              reasonable at &pound;420 to &pound;520. Group 21 to 24 is
              comparable to a mid-range petrol hatchback.
            </p>
            <p>
              <strong>5.{" "}
              <Link href="/cars/kia-soul-ev-64-2020" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Kia Soul EV
              </Link>
              {" "}and{" "}
              <Link href="/cars/vw-id3-pro-58-2020" className="text-emerald-600 hover:text-emerald-700 font-medium">
                VW ID.3
              </Link>
              {" "}(group 18 to 24 / 18 to 29).</strong> These two share the
              fifth spot. The Kia Soul EV sits in groups 18 to 24, while the VW
              ID.3 ranges from 18 to 29 depending on trim. Base-spec ID.3 Pro
              models in group 18 are among the cheapest family-sized EVs to
              insure. Premiums for both typically fall between &pound;450 and
              &pound;600.
            </p>

            {/* ---- Section 5: Most expensive to insure ---- */}
            <h2>Most expensive used EVs to insure</h2>
            <p>
              At the other end of the scale, three models stand out for higher
              insurance costs. If you are buying one of these, budget
              accordingly and use the saving tips below to bring the premium
              down.
            </p>
            <p>
              <strong>
              <Link href="/cars/tesla-model-3-lr-2019" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Tesla Model 3 Long Range
              </Link>
              {" "}and{" "}
              <Link href="/cars/tesla-model-3-srplus-2019" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Standard Range Plus
              </Link>
              {" "}(group 48 to 50).</strong> The highest insurance groups of
              any popular used EV. Three things drive this: the dual-motor Long
              Range variant&apos;s high performance (0 to 60 in 4.2 seconds),
              Tesla&apos;s proprietary parts supply chain which limits repair
              competition, and the structural battery pack design which makes
              even minor underbody impacts expensive to assess. Typical premiums
              run &pound;800 to &pound;1,100 per year. That said, Tesla drivers
              who use telematics policies and have clean records often quote
              well below these averages.
            </p>
            <p>
              <strong>
              <Link href="/cars/byd-atto3-60-2022" className="text-emerald-600 hover:text-emerald-700 font-medium">
                BYD Atto 3
              </Link>
              {" "}(group 38).</strong> BYD is relatively new to the UK market,
              which means a thinner parts supply chain and fewer trained
              repairers. Group 38 reflects that uncertainty. As BYD&apos;s UK
              presence matures and parts become more readily available, this
              group is likely to come down. Current premiums sit around
              &pound;600 to &pound;750.
            </p>
            <p>
              <strong>
              <Link href="/cars/bmw-i3-42-2018" className="text-emerald-600 hover:text-emerald-700 font-medium">
                BMW i3 (42 kWh)
              </Link>
              {" "}(group 28 to 34).</strong> The i3&apos;s carbon fibre
              reinforced plastic (CFRP) body is lightweight and strong, but
              repairing it requires specialist equipment and materials. Standard
              body shops cannot work on CFRP panels, which limits repair
              options and pushes up costs. Premiums typically range from
              &pound;550 to &pound;700.
            </p>

            {/* ---- Section 6: How to reduce your premium ---- */}
            <h2>Nine ways to reduce your EV insurance premium</h2>
            <p>
              You cannot change your car&apos;s insurance group, but you can
              influence almost every other factor that determines your premium.
              These nine steps, used together, can reduce your annual cost by
              20 to 30 per cent.
            </p>
            <p>
              <strong>1. Compare at least five quotes.</strong> EV insurance
              pricing varies enormously between providers. Some insurers have
              invested heavily in EV claims data and price competitively. Others
              have not and charge a blanket premium to cover their uncertainty.
              Use at least two comparison sites (such as Compare the Market and
              GoCompare) and get direct quotes from LV=, Admiral, and Direct
              Line, all of which have dedicated EV products. The spread between
              cheapest and most expensive quote for the same driver and car can
              be &pound;200 or more.
            </p>
            <p>
              <strong>2. Pay annually, not monthly.</strong> Monthly payment
              plans typically add 10 to 15 per cent APR on top of the annual
              premium. On a &pound;654 policy, that&apos;s &pound;65 to
              &pound;98 in unnecessary interest. If you can afford to pay in
              full up front, do so. Some providers offer interest-free monthly
              payments, but these are rare.
            </p>
            <p>
              <strong>3. Use telematics (black box) insurance.</strong> If you
              are a careful driver, a telematics policy can deliver significant
              savings. EVs tend to score well on telematics metrics because
              regenerative braking encourages smooth deceleration, instant
              torque promotes steady acceleration rather than aggressive
              revving, and the absence of gear changes reduces jerky driving
              patterns. Providers like By Miles and Veygo offer EV-friendly
              telematics options.
            </p>
            <p>
              <strong>4. Increase your voluntary excess to &pound;500.</strong>{" "}
              Raising your voluntary excess from the typical &pound;250 to
              &pound;500 signals to insurers that you are less likely to make
              small claims. This routinely saves &pound;30 to &pound;60 per
              year. Only do this if you can comfortably cover the higher excess
              in the event of a claim.
            </p>
            <p>
              <strong>5. Install a home charger and park off-street.</strong>{" "}
              Some insurers view a home charger positively because it means the
              car is parked on a driveway or in a garage overnight rather than
              on the street. This lowers theft and vandalism risk. If you
              already charge at home, make sure your insurer knows you park
              off-street. It is a simple detail that can move the needle.
            </p>
            <p>
              <strong>6. Consider a multi-car policy.</strong> If your household
              has more than one vehicle, a multi-car policy often works out 10
              to 15 per cent cheaper than insuring each car separately. Admiral,
              LV=, and Direct Line all offer multi-car discounts.
            </p>
            <p>
              <strong>7. Take an advanced driver course.</strong> Pass Plus and
              IAM RoadSmart qualifications are recognised by many insurers and
              can earn a discount of 5 to 10 per cent. Pass Plus costs around
              &pound;150 to &pound;200 and is usually completed in a day. The
              discount often pays for itself within two years.
            </p>
            <p>
              <strong>8. Add an experienced named driver.</strong> Adding an
              older, experienced driver to your policy (a partner or family
              member with a long clean record) can sometimes reduce the overall
              premium. This works because insurers assess the risk profile of
              all named drivers. Do not add someone who will not genuinely drive
              the car, as this is called &quot;fronting&quot; and invalidates
              your policy.
            </p>
            <p>
              <strong>9. Use specialist EV insurers.</strong> Several UK
              insurers now offer dedicated EV products with tailored pricing.
              LV= has an EV-specific policy with battery cover included.
              Admiral offers EV add-ons and has invested in EV claims
              expertise. Direct Line provides specialist EV cover with charging
              cable protection as standard. Octopus Energy also partners with
              insurance providers to offer bundled home energy and car insurance
              deals for EV owners. These specialist products often undercut
              generic quotes because the insurer understands the actual risk
              rather than pricing for worst-case uncertainty.
            </p>

            {/* ---- Section 7: Specialist EV cover ---- */}
            <h2>Specialist EV cover features to look for</h2>
            <p>
              Standard motor policies cover the basics, but several EV-specific
              features are worth checking before you buy. Not all policies
              include these as standard, so ask explicitly or read the policy
              wording.
            </p>
            <p>
              <strong>Battery protection.</strong> The most important
              EV-specific cover. Some policies explicitly protect against
              battery degradation below a certain health threshold (typically
              70% state of health) or guarantee replacement if the battery is
              damaged beyond economical repair. Given that battery packs cost
              &pound;5,000 to &pound;15,000, this cover provides genuine peace
              of mind. LV= and Direct Line both include battery protection in
              their EV policies.
            </p>
            <p>
              <strong>Charging cable cover.</strong> Charging cables cost
              &pound;200 to &pound;500 to replace and are a common target for
              theft, especially portable granny cables left in the boot. Not
              all standard policies cover them. Check whether your policy
              covers cables both at home and at public chargers, and whether
              there is a sub-limit.
            </p>
            <p>
              <strong>Recovery to a charging point.</strong> If your EV runs
              out of charge, some policies include flatbed recovery to the
              nearest compatible charger rather than just the nearest garage.
              This is more useful than it sounds: a standard recovery to a
              petrol station is no help when you are driving an EV.
            </p>
            <p>
              <strong>EV courtesy car.</strong> If your car is off the road
              for repairs, some EV-specialist policies provide an electric
              courtesy car so you are not stuck with an unfamiliar petrol hire
              car and unexpectedly higher fuel costs. This is a relatively new
              feature and not yet widely available, but Admiral and LV= both
              offer it on some policies.
            </p>

            {/* ---- Section 8: Total cost picture ---- */}
            <h2>Insurance in the total cost picture</h2>
            <p>
              Insurance is one line in your monthly running cost, and it is
              worth keeping in perspective. Even at &pound;654 a year, that is
              roughly <strong>&pound;55 a month</strong>. For most drivers who
              charge at home, the fuel savings alone more than offset the
              insurance premium difference.
            </p>
            <p>
              A typical used EV driver with home charging saves &pound;80 to
              &pound;120 a month on fuel compared to petrol. Subtract the extra
              &pound;5 to &pound;12 a month for slightly higher insurance and
              you are still well ahead. The insurance gap is real but it does
              not break the economics of going electric.
            </p>
            <p>
              For the full monthly cost breakdown, including energy, insurance,
              VED, servicing, and the coming 2028 road pricing charge, check
              any{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car page
              </Link>
              . Set your annual mileage and charging situation (home, public,
              or mixed) and see exactly what it costs per month to run the car
              you are considering.
            </p>
            <p>
              You can also use the{" "}
              <Link href="/compare" className="text-emerald-600 hover:text-emerald-700 font-medium">
                comparison tool
              </Link>
              {" "}to put two or three models side by side and see how insurance
              affects the overall monthly cost difference.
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
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under &pound;15k
            </Link>
            <Link href="/compare" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Compare EVs side by side
            </Link>
            <Link href="/guides/ev-leasing-vs-buying-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV leasing vs buying: which saves more?
            </Link>
          </div>
        </div>

        {/* Car CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See the full monthly cost for your car
          </h2>
          <p className="mt-2 text-emerald-100">
            Insurance is just one piece. Set your mileage and charging situation to see the complete monthly running cost, including energy, tax, and servicing.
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
