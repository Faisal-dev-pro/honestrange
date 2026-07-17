import Script from "next/script";
import { adsense, adsenseEnabled, plausibleDomain } from "@/lib/config/monetisation";

// Third-party loaders, all config-gated. Rendered once in the root layout.
// - AdSense library: only when a publisher client id is set (SPEC §10).
// - Plausible: cookieless analytics, only when a domain is set (SPEC §2).
export function SiteScripts() {
  return (
    <>
      {adsenseEnabled ? (
        <Script
          async
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense.client}`}
          crossOrigin="anonymous"
        />
      ) : null}

      {plausibleDomain ? (
        <Script
          defer
          strategy="afterInteractive"
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
        />
      ) : null}
    </>
  );
}
