import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

export const metadata: Metadata = {
  title: "Terms and Conditions | HonestRange",
  description:
    "Terms and conditions for using HonestRange, the physics-based EV range and cost comparison tool.",
};

export default function TermsAndConditions() {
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
            <span className="text-gray-700 font-medium">Terms and Conditions</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-violet-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M9 2a7 7 0 100 14A7 7 0 009 2zM9 5v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Legal
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Terms and Conditions
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            The terms that govern your use of the HonestRange website and its tools.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Purpose of this site</h2>
            <p>
              HonestRange is an informational tool that provides physics-based estimates of electric vehicle range and running costs in UK conditions. The site is designed to help consumers make more informed decisions when considering an electric vehicle, by showing realistic range and cost figures rather than relying solely on manufacturer claims.
            </p>

            <h2>No guarantee of accuracy</h2>
            <p>
              All range and cost figures displayed on HonestRange are model estimates derived from physics-based calculations. They are not promises, guarantees or warranties of any kind. Real-world results will vary depending on driving style, weather conditions, vehicle condition, energy prices and many other factors that our model cannot fully account for. While we work hard to make our estimates as realistic as possible, you should treat them as indicative rather than definitive.
            </p>

            <h2>Not financial advice</h2>
            <p>
              The cost comparisons, total cost of ownership calculations and savings estimates on this site are provided for illustration and general information only. They do not constitute financial advice. If you are making a significant financial decision about purchasing, leasing or financing a vehicle, you should seek independent financial advice from a qualified professional.
            </p>

            <h2>Affiliate disclosure</h2>
            <p>
              Some links on HonestRange are affiliate links. This means that if you click through and make a purchase or sign up for a service, HonestRange may earn a commission at no extra cost to you. This affiliate relationship never influences our data, calculations or recommendations. The physics model produces the same results regardless of any commercial relationship, and we will always prioritise honest, transparent information over revenue.
            </p>

            <h2>Intellectual property</h2>
            <p>
              All content on this site, including text, graphics, data visualisations and the underlying code, is copyright F S Khan unless otherwise stated. The physics model methodology used to calculate range and cost estimates is openly documented on our{" "}
              <Link href="/methodology" className="text-emerald-600 hover:text-emerald-700 font-medium">methodology page</Link>{" "}
              in the interest of transparency and reproducibility.
            </p>

            <h2>External links</h2>
            <p>
              HonestRange contains links to third-party websites for your convenience and reference. We are not responsible for the content, accuracy or privacy practices of any external sites. The inclusion of a link does not imply endorsement of that site or its operators. We encourage you to read the privacy policy and terms of any external site you visit.
            </p>

            <h2>Limitation of liability</h2>
            <p>
              This site and all its content are provided on an &quot;as is&quot; and &quot;as available&quot; basis, without warranties of any kind, whether express or implied. To the fullest extent permitted by law, F S Khan and HonestRange shall not be liable for any direct, indirect, incidental, consequential or special damages arising out of or in connection with your use of this site or reliance on any information it provides.
            </p>

            <h2>Changes to these terms</h2>
            <p>
              We may update these terms and conditions from time to time. When we do, we will revise the &quot;last updated&quot; date at the bottom of this page. Your continued use of the site after any changes constitutes your acceptance of the updated terms. We encourage you to review this page periodically.
            </p>

            <h2>Governing law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of England and Wales. Any disputes arising from or relating to the use of this site shall be subject to the exclusive jurisdiction of the courts of England and Wales.
            </p>

            <h2>Contact</h2>
            <p>
              If you have any questions about these terms, please contact F S Khan at{" "}
              <a href="mailto:contact@honestrange.co.uk" className="text-emerald-600 hover:text-emerald-700 font-medium">contact@honestrange.co.uk</a>.
            </p>

            <p className="text-sm text-gray-400 mt-8">
              Last updated: August 2026
            </p>
          </article>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="mx-auto max-w-3xl px-5 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} HonestRange. Built on physics, not marketing.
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
