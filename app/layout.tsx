import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { SiteScripts } from "@/components/monetisation/SiteScripts";
import { SITE_URL } from "@/lib/config/monetisation";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "HonestRange",
  description:
    "The only UK site that turns physics-based range into what it costs you.",
};

// Site-wide structured data for SEO and AEO (Answer Engine Optimisation).
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "HonestRange",
      url: SITE_URL,
      description:
        "Physics-based real-world range and running cost for UK used electric cars.",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/cars?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      name: "HonestRange",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      description:
        "The only UK site that computes real EV range and running cost from physics, not WLTP.",
      founder: {
        "@type": "Person",
        name: "F S Khan",
        jobTitle: "BEV Powertrain Researcher",
        url: "https://orcid.org/0009-0000-8392-0280",
      },
      sameAs: ["https://github.com/Faisal-dev-pro"],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={GeistSans.variable}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1994944940938781"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </head>
      <body className="font-body text-gray-900 antialiased">
        {/* Fail-open for the framer-motion scroll reveals: with no JS the reveal
            never runs, so force the fade-up targets visible (CLAUDE.md credibility -
            content must never be stranded invisible). */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>.hr-fadeup{opacity:1!important;transform:none!important}</style>",
          }}
        />
        {children}
        <SiteScripts />
      </body>
    </html>
  );
}
