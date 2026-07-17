import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
      <body className="font-body text-gray-900 antialiased">{children}</body>
    </html>
  );
}
