import type { Metadata } from "next";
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
    <html lang="en-GB">
      <body className="font-body text-gray-900 antialiased">
        {children}
        <SiteScripts />
      </body>
    </html>
  );
}
