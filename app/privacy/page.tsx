import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

export const metadata: Metadata = {
  title: "Privacy Policy | HonestRange",
  description:
    "UK GDPR-compliant privacy policy for HonestRange. How we collect, use and protect your data.",
};

export default function PrivacyPolicy() {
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
            <span className="text-gray-700 font-medium">Privacy Policy</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-violet-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M9 2a7 7 0 100 14A7 7 0 009 2zM9 5v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Legal
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            How HonestRange collects, uses and protects your personal data under the UK General Data Protection Regulation (UK GDPR).
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>Who operates this site</h2>
            <p>
              HonestRange is operated by F S Khan, a BEV researcher at University of East London. If you have any questions about this privacy policy or how your data is handled, you can contact us at{" "}
              <a href="mailto:contact@honestrange.co.uk" className="text-emerald-600 hover:text-emerald-700 font-medium">contact@honestrange.co.uk</a>.
            </p>

            <h2>What data we collect</h2>
            <p>
              We collect as little personal data as possible. Our analytics are provided by Plausible, which is a cookieless, privacy-first analytics service. Plausible does not collect any personal data, does not use cookies, and does not track you across websites. All analytics data is aggregated and anonymised.
            </p>
            <p>
              If you submit a lead form (for example, to request an installer enquiry or to subscribe to our newsletter), we collect the information you provide, which may include your name, email address and postcode. We use your postcode solely to match you with relevant local installers. We do not collect any data beyond what you voluntarily submit through these forms.
            </p>

            <h2>Legal basis for processing</h2>
            <p>
              For website analytics via Plausible, our legal basis is legitimate interest. Plausible collects no personal data and sets no cookies, so this processing poses no risk to your rights and freedoms. For lead form submissions and newsletter sign-ups, our legal basis is your consent, which you provide when you submit the form. You may withdraw your consent at any time by contacting us at{" "}
              <a href="mailto:contact@honestrange.co.uk" className="text-emerald-600 hover:text-emerald-700 font-medium">contact@honestrange.co.uk</a>.
            </p>

            <h2>Cookies</h2>
            <p>
              HonestRange uses Plausible for analytics, which is entirely cookieless. However, this site may display advertising through Google AdSense, which sets its own cookies for the purpose of ad personalisation and measurement. You can learn more about Google AdSense cookies and opt out of personalised advertising through{" "}
              <a href="https://adssettings.google.com" className="text-emerald-600 hover:text-emerald-700 font-medium" target="_blank" rel="noopener noreferrer">Google&apos;s ad settings</a>. For full details on cookie usage across this site, please see our{" "}
              <Link href="/cookies" className="text-emerald-600 hover:text-emerald-700 font-medium">Cookie Policy</Link>.
            </p>

            <h2>Third-party services</h2>
            <p>
              We use a small number of trusted third-party services to operate this site. Vercel provides hosting and content delivery. Plausible provides privacy-first, cookieless analytics. Resend handles transactional emails such as installer enquiry confirmations. Google AdSense may serve advertising on the site when enabled. Supabase provides our database infrastructure. Each of these services processes data in accordance with their own privacy policies, and we have chosen them with data protection in mind.
            </p>

            <h2>Data retention</h2>
            <p>
              Lead form submissions (including installer enquiries and newsletter sign-ups) are retained for up to two years, after which they are deleted. Analytics data collected by Plausible is aggregated and anonymised, meaning it cannot be linked back to any individual at any point.
            </p>

            <h2>Your rights under UK GDPR</h2>
            <p>
              Under the UK General Data Protection Regulation, you have the right to access the personal data we hold about you, to request rectification of any inaccurate data, to request erasure of your data, to receive your data in a portable format, and to object to processing based on legitimate interest. If you believe we have not handled your data correctly, you also have the right to lodge a complaint with the Information Commissioner&apos;s Office (ICO) at{" "}
              <a href="https://ico.org.uk" className="text-emerald-600 hover:text-emerald-700 font-medium" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.
            </p>
            <p>
              To exercise any of these rights, please contact us at{" "}
              <a href="mailto:contact@honestrange.co.uk" className="text-emerald-600 hover:text-emerald-700 font-medium">contact@honestrange.co.uk</a>. We will respond to your request within one month.
            </p>

            <h2>Contact</h2>
            <p>
              If you have any questions about this privacy policy or wish to exercise your data protection rights, please contact F S Khan at{" "}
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
