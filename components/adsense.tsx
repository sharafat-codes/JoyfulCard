"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

import { adsAllowed } from "@/lib/ads";

/**
 * Loads the AdSense script on the pages lib/ads.ts allows. Ad placement and
 * Google's EEA/UK consent message are configured in the AdSense account
 * (Privacy & messaging); both need this script on the page. Rendered by the
 * root layout only on the live site.
 */
export function AdSense({ client }: { client: string }) {
  const pathname = usePathname();
  if (!adsAllowed(pathname)) return null;
  return (
    <Script
      id="adsense"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
