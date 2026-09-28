import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

// Guide: EV salary sacrifice schemes explained for UK employees.
// Targets: "EV salary sacrifice UK", "electric car salary sacrifice",
// "salary sacrifice electric car how it works", "EV BIK rate 2026",
// "salary sacrifice vs buying EV", "electric car through work"

export const metadata: Metadata = {
  title: "EV Salary Sacrifice UK Explained: How It Works and What You Save (2026)",
  description:
    "How EV salary sacrifice works in the UK, the 2026/27 BIK rate of just 4%, real savings examples for basic and higher rate taxpayers, and how to combine it with the £3,750 EV grant.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does EV salary sacrifice work in the UK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your employer leases an electric car and you give up part of your gross salary to cover the cost. Because the sacrifice comes from pre-tax pay, you pay less income tax and National Insurance. You also pay a small benefit-in-kind tax on the car, but the BIK rate for EVs is just 4% in 2026/27, so the tax charge is tiny. The result is savings of 30 to 55% compared to leasing the same car privately.",
      },
    },
    {
      "@type": "Question",
      name: "What is the BIK rate for electric cars in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The benefit-in-kind rate for zero-emission electric cars is 4% in 2026/27. It rises to 5% in 2027/28, 7% in 2028/29 and 9% in 2029/30. For comparison, petrol and diesel cars are taxed at 25% to 37%. This is why salary sacrifice is so attractive for EVs right now.",
      },
    },
    {
      "@type": "Question",
      name: "Can I combine salary sacrifice with the EV grant?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The £3,750 Electric Car Grant is applied automatically at the dealer before the lease is set up, reducing the car's price. Your salary sacrifice payments are then based on the lower post-grant price. This stacks the savings: you get the grant discount plus the tax and NI savings from salary sacrifice.",
      },
    },
  ],
};

export default function EvSalarySacrificeUk() {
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
            <span className="text-gray-700 font-medium">Salary Sacrifice</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M4 10h12M10 4v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Cost
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            EV salary sacrifice UK: how it works and what you actually save
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            Salary sacrifice is the cheapest way to get a new electric car in the
            UK right now. The tax break is enormous, it stacks with the £3,750
            government grant, and the BIK rate is still just 4%. Here&apos;s how
            it works in plain English.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>What is EV salary sacrifice?</h2>
            <p>
              Salary sacrifice is an arrangement where your employer leases an
              electric car and you give up part of your gross (pre-tax) salary to
              pay for it. Because the money comes out before tax and National
              Insurance are calculated, you pay less of both. The car is treated
              as a benefit in kind, so you pay a small BIK tax on it. But for
              electric cars the BIK rate is so low that the overall saving is
              huge.
            </p>
            <p>
              The typical saving is 30 to 55% compared to leasing the same car
              privately. Higher-rate taxpayers save most, but even basic-rate
              taxpayers come out well ahead. The lease usually bundles insurance,
              servicing, breakdown cover, tyres and road tax into one monthly
              payment, so there are no surprises.
            </p>

            <h2>The BIK rates: why the timing matters</h2>
            <p>
              The benefit-in-kind rate for zero-emission cars in 2026/27 is just{" "}
              <strong>4%</strong>. That&apos;s the percentage of the car&apos;s
              list price (called the P11D value) that HMRC treats as a taxable
              benefit. For a £35,000 car, the taxable benefit is £1,400 per year.
              A basic-rate taxpayer pays 20% of that, which is £280 a year or
              about £23 a month. A higher-rate taxpayer pays £560 a year, roughly
              £47 a month.
            </p>
            <p>
              Compare that to petrol and diesel cars, which are taxed at 25% to
              37% BIK depending on emissions. The same £35,000 car running on
              petrol at 30% BIK would cost a higher-rate taxpayer £4,200 a year
              in BIK tax alone. The EV saves you over £3,600 a year in tax on
              top of the salary sacrifice savings.
            </p>
            <p>
              The rates are confirmed through 2029/30: <strong>4%</strong> in
              2026/27, <strong>5%</strong> in 2027/28, <strong>7%</strong> in
              2028/29, and <strong>9%</strong> in 2029/30. They&apos;re going up,
              but even at 9% an EV is taxed at less than a third of what most
              petrol cars pay. The point is: the earlier you start, the more
              years you get at the lowest rates.
            </p>

            <h2>Real savings: what you actually pay</h2>
            <p>
              Here&apos;s a worked example. Say you earn £45,000 and take a
              Renault 5 E-Tech (P11D value about £28,000) on a three-year
              salary sacrifice lease at roughly £350 a month all-in.
            </p>
            <p>
              Without salary sacrifice, you&apos;d lease it privately for about
              £350 a month from your take-home pay. That&apos;s money
              you&apos;ve already paid tax and NI on. On salary sacrifice, the
              £350 comes from your gross pay, so you save around £105 a month in
              tax and NI (at the higher rate). The BIK charge adds back about
              £37 a month. Your net saving is roughly £68 a month, or about
              £816 a year. Over three years that&apos;s nearly £2,500 saved.
            </p>
            <p>
              A basic-rate taxpayer on the same car saves less per month but
              still comes out about £500 to £600 a year ahead. And if the car
              qualifies for the £3,750 EV grant, the lease price drops further,
              which makes the sacrifice amount smaller and the saving even
              bigger relative to private leasing.
            </p>

            <h2>Combining salary sacrifice with the EV grant</h2>
            <p>
              The £3,750 Electric Car Grant applies to new EVs priced up to
              £37,000 that meet the government&apos;s sustainability criteria.
              The grant is deducted at the dealer before the lease is set up,
              which reduces the car&apos;s capitalized cost. Your salary
              sacrifice payments are then based on the lower figure.
            </p>
            <p>
              This is free money stacked on top of free money. A £30,000 car
              becomes £26,250 after the grant. Your sacrifice is lower, your
              tax saving still applies, and the BIK is calculated on the
              original P11D value (not the post-grant price), so the BIK
              charge stays tiny anyway. It&apos;s the best deal in UK
              motoring right now.
            </p>

            <h2>What&apos;s included in the monthly payment?</h2>
            <p>
              Most salary sacrifice schemes bundle everything into one number.
              That typically covers the lease itself, fully comprehensive
              insurance, servicing and maintenance, breakdown cover, replacement
              tyres, road tax, and sometimes a home charger installation. The
              only things you pay for separately are electricity and any excess
              mileage at the end of the lease.
            </p>
            <p>
              This is one of the underrated advantages. You don&apos;t need to
              shop for insurance, budget for servicing, or worry about tyre
              costs. One payment, everything covered. For a lot of people that
              simplicity is worth as much as the tax saving.
            </p>

            <h2>Who can get salary sacrifice?</h2>
            <p>
              Your employer has to offer it. Not all do. It&apos;s more common
              in larger companies, the public sector and the NHS, but smaller
              employers are increasingly signing up because they save money too
              (employer NI contributions drop when your gross salary is lower).
            </p>
            <p>
              The main requirement is that your salary after the sacrifice
              can&apos;t fall below the National Minimum Wage. For most people
              this isn&apos;t an issue unless you&apos;re on a lower salary and
              choosing an expensive car. If your employer doesn&apos;t offer it,
              it&apos;s worth asking. The setup cost for them is low and the NI
              saving gives them a direct incentive.
            </p>

            <h2>What happens at the end of the lease?</h2>
            <p>
              After the lease term (usually two to four years), you hand the car
              back. Your gross salary returns to normal. There&apos;s no balloon
              payment and no obligation to buy the car. You can take a new one
              on a fresh sacrifice, or walk away.
            </p>
            <p>
              If you leave your job before the lease ends, most schemes give you
              the option to take over the lease personally or return the car
              with an early termination charge. Check the terms before you sign
              up. The early exit cost varies a lot between providers.
            </p>

            <h2>Salary sacrifice vs buying vs PCP</h2>
            <p>
              Buying outright gives you the car with no monthly payments, but
              you miss out on the tax saving and you tie up a lot of cash.
              PCP (personal contract purchase) is the standard way to finance a
              car, but the payments come from your taxed income, so you&apos;re
              paying full whack on tax and NI.
            </p>
            <p>
              Salary sacrifice beats both on monthly cost for most employees.
              The exception is if you&apos;re self-employed (you can&apos;t use
              salary sacrifice) or if you want to own the car outright at the
              end. If ownership matters to you, buying a{" "}
              <Link href="/guides/best-used-evs-under-15k" className="text-emerald-600 hover:text-emerald-700 font-medium">
                good used EV
              </Link>{" "}
              is often the better move because someone else has absorbed the
              depreciation.
            </p>

            <h2>The catch: it affects your pension and mortgage</h2>
            <p>
              Because salary sacrifice reduces your gross pay, it also reduces
              the amount your employer calculates pension contributions on (if
              your pension is based on your pre-sacrifice salary, check this
              with HR). It can also affect your mortgage affordability
              assessment because lenders look at your gross income.
            </p>
            <p>
              For most people these effects are small. But if you&apos;re about
              to apply for a mortgage, it&apos;s worth timing things carefully.
              Talk to your mortgage adviser about how salary sacrifice shows up
              on your payslip and P60.
            </p>

            <h2>Is it worth it?</h2>
            <p>
              For most employed people who want a new EV, salary sacrifice is
              the obvious choice. The 4% BIK rate makes it almost
              irresponsibly cheap compared to any other way of getting a new
              car. Combined with the £3,750 grant, bundled insurance and zero
              fuel costs on a{" "}
              <Link href="/guides/home-ev-charging-guide" className="text-emerald-600 hover:text-emerald-700 font-medium">
                cheap home charging tariff
              </Link>
              , the total running cost is lower than most people expect. Use our{" "}
              <Link href="/compare" className="text-emerald-600 hover:text-emerald-700 font-medium">
                TCO comparison tool
              </Link>{" "}
              to see how the numbers stack up for specific models.
            </p>
          </article>
        </div>

        {/* Cross-links */}
        <div className="mt-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Related reading</h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link href="/guides/ev-vs-petrol-cost-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV vs petrol running cost UK
            </Link>
            <Link href="/guides/ev-leasing-vs-buying-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Leasing vs buying an EV
            </Link>
            <Link href="/guides/ev-road-tax-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV road tax UK guide
            </Link>
            <Link href="/guides/ev-insurance-costs-uk" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              EV insurance costs UK
            </Link>
            <Link href="/guides/home-ev-charging-guide" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Home EV charging guide
            </Link>
            <Link href="/guides/best-used-evs-under-15k" className="rounded-lg border border-gray-100 bg-white px-4 py-3 text-sm text-gray-600 hover:border-emerald-200 hover:text-emerald-700 transition-colors">
              Best used EVs under £15,000
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 p-8 text-center shadow-lg shadow-emerald-600/20">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            See the total cost for any model
          </h2>
          <p className="mt-2 text-emerald-100">
            Compare salary sacrifice, buying and leasing costs side by side. Charging, tax, insurance and depreciation all included.
          </p>
          <Link
            href="/compare"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-emerald-700 shadow-sm transition-all hover:bg-emerald-50"
          >
            Compare models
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
