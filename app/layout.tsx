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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={GeistSans.variable}>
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
