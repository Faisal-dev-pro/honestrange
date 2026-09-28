import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Guide: Best family electric cars UK.
// Targets: "best family electric car UK", "best EV for families",
// "7 seater electric car UK", "electric car for family of 5",
// "best electric SUV for families UK", "electric car big boot"

export const metadata: Metadata = {
  title: "Best Family Electric Cars UK 2026: Practical Picks for Real Families",
  description:
    "The best family EVs you can buy in the UK in 2026, from affordable five-seaters to genuine seven-seat SUVs. Boot space, range, Isofix, charging speed and what it actually costs to run.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best family electric car in the UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Skoda Enyaq is the best all-round family EV for most UK buyers. It has a 585-litre boot, up to 360 miles of WLTP range, a practical interior with clever storage, and it starts under £38,000. For bigger families needing seven seats, the Kia EV9 and Hyundai Ioniq 9 have the most usable third rows.",
      },
    },
    {
      "@type": "Question",
      name: "Which 7-seater electric cars are available in the UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The main seven-seat EVs in the UK are the Kia EV9, Hyundai Ioniq 9, Tesla Model Y (seven-seat option), Volvo EX90, Peugeot E-5008, Volkswagen ID. Buzz LWB, and Mercedes EQB. The Kia and Hyundai have the best third-row space for adults. The Tesla and Mercedes third rows are only suitable for children.",
      },
    },
    {
      "@type": "Question",
      name: "Are electric cars practical for families?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Modern family EVs have boot spaces from 470 to 600+ litres, range of 250 to 400 miles, and the flat floor from no transmission tunnel gives more rear-seat legroom. Running costs are lower than petrol equivalents. The main considerations are having somewhere to charge at home and planning longer journeys around charging stops.",
      },
    },
  ],
};

export default function BestFamilyEvsUk() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-3xl px-5 py-12 pt-24">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-sm text-gray-400"
          >
            <Link href="/" className="transition-colors hover:text-emerald-600">
              Home
            </Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <Link href="/guides" className="transition-colors hover:text-emerald-600">
              Guides
            </Link>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-gray-700 font-medium">Family EVs</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-violet-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M5 10l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Practical
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Best family electric cars UK: practical picks for real families
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            You need boot space for the buggy, enough range for the in-laws,
            Isofix for the car seats, and it has to make financial sense. Here
            are the family EVs that actually deliver on all of that.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>What makes a good family EV?</h2>
            <p>
              Families need different things from a car than single commuters.
              Boot space matters more than 0-60 times. Rear seat legroom beats
              infotainment gadgets. Isofix mounts, a flat floor, and doors that
              open wide enough to wrestle a toddler into a car seat are the
              things that make daily life easier.
            </p>
            <p>
              The good news: EVs are naturally well suited to families. The
              battery sits in the floor, which gives you a flat cabin with no
              transmission tunnel eating into rear legroom. Many EVs have a
              front boot (frunk) for extra storage. And the running costs,
              especially on a{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                cheap home charging tariff
              </Link>
              , make a real difference to a family budget.
            </p>

            <h2>Best five-seat family EVs</h2>

            <p>
              <strong>Skoda Enyaq.</strong> The default recommendation for a
              reason. 585-litre boot (bigger than a Kodiaq with the third row
              folded), up to 360 miles of WLTP range on the larger battery,
              and a cabin full of clever touches like the umbrella holder and
              phone storage. Starts around £37,000 new or £25,000 used. It&apos;s
              built on the VW Group MEB platform, so the charging network and
              parts availability are solid.
            </p>
            <p>
              <strong>Volkswagen ID.7 Tourer.</strong> If you need maximum
              cargo space and range, this is it. 605-litre boot in the estate
              body, up to 436 miles WLTP range, and a genuinely comfortable
              motorway cruiser. Starts around £50,000 new but available from
              the high £20,000s used. The best road trip EV for families by
              some margin.
            </p>
            <p>
              <strong>Renault Scenic E-Tech.</strong> A former MPV name reborn
              as a family EV crossover. 545-litre boot, up to 379 miles range,
              and a well-thought-out interior with USB-C ports for rear
              passengers and a Google-based infotainment system. Priced from
              about £37,000 new or £21,000 used. One of the best interiors in
              the class.
            </p>
            <p>
              <strong>Hyundai Ioniq 5.</strong> More space inside than it looks
              from outside. The flat floor and sliding rear seats give proper
              legroom, and the boot is 527 litres. 800V architecture means
              rapid charging from 10 to 80% in about 18 minutes. Up to 315
              miles WLTP range. Available from around £20,000 used, which makes
              it one of the best value family EVs on the market.
            </p>
            <p>
              <strong>Kia EV6.</strong> Same 800V platform as the Ioniq 5 but
              in a sportier body. 490-litre boot, up to 328 miles WLTP range,
              and the same fast charging. The GT-Line trim has a genuinely
              fun driving character without sacrificing comfort. Used prices
              start around £23,000. Comes with Kia&apos;s class-leading 7-year
              vehicle warranty.
            </p>
            <p>
              <strong>Vauxhall Frontera Electric.</strong> The budget option
              that doesn&apos;t feel cheap. 460-litre boot, up to 253 miles
              range, and a starting price around £24,000 new. It&apos;s
              compact enough for school-run parking but roomy enough for four
              adults and a boot full of shopping. If the family budget is tight,
              this is the one to look at.
            </p>

            <h2>Best seven-seat electric cars</h2>
            <p>
              Seven-seat EVs are still relatively new and mostly sit at the
              premium end. Here are the ones where the third row is actually
              usable rather than a marketing afterthought.
            </p>
            <p>
              <strong>Kia EV9.</strong> The first mainstream electric
              seven-seater that treats the third row as a real place to sit.
              Adults fit back there for short to medium journeys. 333-litre
              boot with all three rows up, 828 litres with the third row folded.
              Up to 349 miles WLTP range and 800V fast charging. Priced from
              about £65,000 new.
            </p>
            <p>
              <strong>Hyundai Ioniq 9.</strong> The biggest EV on this list.
              The third row has 813mm of legroom, which is the most of any
              electric seven-seater. 906 litres with the third row folded.
              Up to 385 miles range and charging from 10 to 80% in 24 minutes.
              Priced from about £65,000. If you need proper space for six or
              seven people, this is the one.
            </p>
            <p>
              <strong>Peugeot E-5008.</strong> The value pick. Up to 413 miles
              WLTP range (the longest on this list), a third row that works for
              children, and priced from about £45,000. It&apos;s smaller than
              the Kia and Hyundai but thousands cheaper and has better range.
              A strong choice for families who occasionally need the extra seats
              rather than using them every day.
            </p>
            <p>
              <strong>Tesla Model Y (seven-seat).</strong> The third row is
              strictly for children, and the boot space with all seats up is
              only 172 litres, which is not great. But the Model Y is the
              cheapest way into a seven-seat EV at around £47,000, and the
              Supercharger network makes road trips easier than most rivals.
              If you have young kids who&apos;ll grow out of the third row in
              a few years, it works.
            </p>
            <p>
              <strong>Volkswagen ID. Buzz LWB.</strong> Sliding doors. That
              alone makes it the easiest car on this list for getting children
              in and out of car seats in tight car parks. The third row is
              decent for shorter adults, the cabin feels huge, and it has
              personality that most EVs lack. About 260 miles WLTP range and
              priced from roughly £58,000. Not cheap, but nothing else has
              sliding doors.
            </p>

            <h2>What to check when buying</h2>
            <p>
              <strong>Boot space with seats up.</strong> The boot number
              manufacturers quote is always with the rear seats folded.
              Check the figure with all seats in their normal position,
              because that&apos;s how you&apos;ll use it 90% of the time.
            </p>
            <p>
              <strong>Isofix points.</strong> Most family EVs have Isofix
              on the two outer rear seats. If you need three child seats
              across the back, check whether the centre position has a top
              tether. Very few cars support three Isofix mounts across.
            </p>
            <p>
              <strong>Charging speed.</strong> Long family road trips mean
              planned charging stops. An 800V car (Ioniq 5, EV6, EV9, Ioniq
              9) charges from 10 to 80% in under 25 minutes. A 400V car
              might take 35 to 45 minutes. That difference matters when you
              have restless kids in the back.
            </p>
            <p>
              <strong>Real-world range.</strong> WLTP numbers are always
              optimistic. A car rated at 300 miles WLTP will do about 220
              to 250 miles at motorway speeds, less in winter. Check the
              real-world range for any model on our{" "}
              <Link href="/cars" className="text-emerald-600 hover:text-emerald-700 font-medium">
                car pages
              </Link>{" "}
              before you commit. Our numbers are based on physics, not
              marketing.
            </p>
            <p>
              <strong>Running costs.</strong> The family savings add up fast.
              Charging at home on an off-peak EV tariff costs about 2 to 3p
              per mile versus 15 to 20p per mile for petrol. Over 10,000
              miles a year that&apos;s £1,200 to £1,700 saved on fuel alone.
              Add lower servicing costs and you&apos;re looking at a serious
              difference. See our{" "}
              <Link href="/guides/ev-vs-petrol-cost-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                EV vs petrol running cost guide
              </Link>{" "}
              for the full picture.
            </p>

            <h2>Can you get a family EV on salary sacrifice?</h2>
            <p>
              Yes, and it&apos;s the cheapest way to get a new one. The BIK
              rate for electric cars is just 4% in 2026/27, which means huge
              tax savings through{" "}
              <Link href="/guides/ev-salary-sacrifice-uk" className="text-emerald-600 hover:text-emerald-700 font-medium">
                salary sacrifice
              </Link>
              . Cars under £37,000 also qualify for the £3,750 government
              grant, which stacks with the salary sacrifice saving. The Skoda
              Enyaq, Renault Scenic E-Tech and Vauxhall Frontera all fall
              within the grant threshold.
            </p>

            <h2>Buying used: the smart family move</h2>
            <p>
              Used family EVs are exceptional value right now. An Ioniq 5 from
              2022 costs around £20,000 to £25,000 with three years of warranty
              left. A Skoda Enyaq from 2022 is available from about £22,000.
              These are modern, well-equipped cars that have already taken the
              depreciation hit. Check our{" "}
              <Link href="/guides/used-ev-buying-checklist" className="text-emerald-600 hover:text-emerald-700 font-medium">
                used EV buying checklist
              </Link>{" "}
              before you commit, and make sure you get a battery health reading.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/ev-salary-sacrifice-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV salary sacrifice explained
            </Link>
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15,000
            </Link>
            <Link href="/guides/used-ev-buying-checklist" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Used EV buying checklist
            </Link>
            <Link href="/guides/ev-road-trip-planning-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV road trip planning UK
            </Link>
            <Link href="/guides/home-ev-charging-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Home EV charging guide
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Check the real range for any family EV
          </h2>
          <p className="mt-2 text-emerald-100">
            See physics-based range estimates at your speed and temperature. Not the WLTP number. Not the marketing number.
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
