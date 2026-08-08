import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/home/Navbar";

export const metadata: Metadata = {
  title: "Cookie Policy | HonestRange",
  description:
    "Cookie policy for HonestRange. How we use cookies and cookieless analytics on our site.",
};

export default function CookiePolicy() {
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
            <span className="text-gray-700 font-medium">Cookie Policy</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-violet-700 px-3 py-1 text-xs font-semibold text-white mb-4">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden>
              <path d="M9 2a7 7 0 100 14A7 7 0 009 2zM9 5v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Legal
          </span>

          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl leading-tight">
            Cookie Policy
          </h1>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            How HonestRange uses cookies and cookieless analytics to keep the site running smoothly.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-5 py-10">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <article className="prose-basic">
            <h2>What cookies are</h2>
            <p>
              Cookies are small text files that websites place on your device when you visit them. They are widely used to make websites work properly, to remember your preferences, and to collect information about how visitors use a site. Some cookies are essential for a site to function, while others are used for analytics or advertising purposes.
            </p>

            <h2>Plausible analytics: cookieless by design</h2>
            <p>
              HonestRange uses Plausible for website analytics. Plausible is a privacy-first analytics service that does not use cookies of any kind. It does not collect personal data, does not track you across websites, and does not build a profile of your behaviour. All data is aggregated and anonymised at the point of collection. This means you can browse HonestRange without any analytics cookies being set on your device.
            </p>

            <h2>Google AdSense</h2>
            <p>
              When enabled, this site may display advertising through Google AdSense. Google AdSense may set cookies on your device for the purpose of serving and measuring advertisements, including personalised ads based on your browsing history across other sites. These cookies are set by Google, not by HonestRange. You can opt out of personalised advertising and manage your ad preferences through{" "}
              <a href="https://adssettings.google.com" className="text-emerald-600 hover:text-emerald-700 font-medium" target="_blank" rel="noopener noreferrer">Google&apos;s ad settings</a>. You can also visit{" "}
              <a href="https://optout.aboutads.info" className="text-emerald-600 hover:text-emerald-700 font-medium" target="_blank" rel="noopener noreferrer">aboutads.info</a>{" "}
              to opt out of interest-based advertising from participating companies.
            </p>

            <h2>Essential cookies</h2>
            <p>
              HonestRange does not currently set any first-party cookies. Our hosting provider, Vercel, may set technical cookies that are strictly necessary for the delivery and security of the site. These are limited to what is required for the site to function and do not track your activity.
            </p>

            <h2>How to control cookies</h2>
            <p>
              You can control and delete cookies through your browser settings. Most browsers allow you to block cookies entirely, to block only third-party cookies, or to delete cookies that have already been set. Please note that blocking all cookies may affect the functionality of some websites, although HonestRange itself will work normally without cookies. For instructions on managing cookies in your browser, visit your browser&apos;s help pages or go to{" "}
              <a href="https://www.allaboutcookies.org" className="text-emerald-600 hover:text-emerald-700 font-medium" target="_blank" rel="noopener noreferrer">allaboutcookies.org</a>.
            </p>

            <h2>Contact</h2>
            <p>
              If you have any questions about this cookie policy, please contact F S Khan at{" "}
              <a href="mailto:contact@honestrange.co.uk" className="text-emerald-600 hover:text-emerald-700 font-medium">contact@honestrange.co.uk</a>. For full details on how we handle your data, please see our{" "}
              <Link href="/privacy" className="text-emerald-600 hover:text-emerald-700 font-medium">Privacy Policy</Link>.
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
