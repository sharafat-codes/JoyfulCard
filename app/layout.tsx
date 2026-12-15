import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { ImpersonationBanner } from "@/components/impersonation-banner";
import { siteConfig, SITE_URL } from "@/lib/site";
import { ogImageUrl } from "@/lib/og";
import { JsonLd } from "@/components/json-ld";
import { CARD_LANGS } from "@/modules/cards/i18n";
import { isLiveSite } from "@/lib/env";
import { AdSense } from "@/components/adsense";
import { GoogleAnalytics } from "@/components/google-analytics";
import { analyticsBootstrap, GA_MEASUREMENT_ID } from "@/lib/analytics";

const defaultOg = ogImageUrl({ eyebrow: "Invitations & cards", title: "Invitations your guests will open twice", subtitle: siteConfig.tagline });

// Body — legible on small screens, where invitations are opened.
const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext", "cyrillic"] });

// Headings and the wordmark — the elegance the product sells.
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin", "latin-ext", "cyrillic"] });

// The wordmark only — a clean geometric sans for the "InvitifyCard" lockup.
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["600"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.name} — Animated Invitations & Cards for Every Occasion`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.founder }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Animated Invitations & Cards`,
    description: siteConfig.description,
    images: [{ url: defaultOg, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Animated Invitations & Cards`,
    description: siteConfig.description,
    images: [defaultOg],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  // Pinterest domain claim (public by design: it only proves we own the site).
  verification: { other: { "p:domain_verify": "0fa9b3f6a18cadb2fad75d11ba1043c5" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable} ${outfit.variable} h-full antialiased`}>
      <head>
        {/* Impact.com site verification (public by design: it only proves we own
           the site). Impact reads `value`, not `content`, which metadata.other
           can't emit, so the tag is written by hand — same as on OhoTool. */}
        <meta name="impact-site-verification" {...{ value: "228ec729-26bb-4679-9791-9e444fa1d0b9" }} />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {/* Applies the last known sign-in state to <html> before first paint, so
           a cached page never shows "Log in" to someone who is signed in. The
           value is written by useSession in components/plan-provider — a
           boolean + plan name only, no token. */}
        <Script id="auth-hint" strategy="beforeInteractive">
          {`try{var v=localStorage.getItem('oho-auth');var a=!!(v&&JSON.parse(v).authed);document.documentElement.setAttribute('data-authed',a?'1':'0');}catch(e){}`}
        </Script>
        {/* Consent defaults + GA config, before any Google script (AdSense
           included) so they apply from the first request. See lib/analytics.ts. */}
        {isLiveSite && (
          <Script id="ga-bootstrap" strategy="beforeInteractive">
            {analyticsBootstrap()}
          </Script>
        )}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${SITE_URL}/#org`,
                name: siteConfig.name,
                alternateName: [...siteConfig.alternateNames],
                url: SITE_URL,
                // Google: logo at least 112x112px, in a Google Images format.
                logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
                description: siteConfig.description,
                slogan: siteConfig.tagline,
                foundingDate: "2026",
                email: "sharafat.codes@gmail.com",
                founder: { "@type": "Person", name: siteConfig.founder, sameAs: [siteConfig.social.linkedin] },
                // Only facts: the languages the cards and support actually work in,
                // and where the designs are made for. No keyword lists.
                contactPoint: {
                  "@type": "ContactPoint",
                  contactType: "customer support",
                  email: "sharafat.codes@gmail.com",
                  url: `${SITE_URL}/contact`,
                  availableLanguage: CARD_LANGS.map((l) => l.id),
                },
                areaServed: [
                  { "@type": "Place", name: "Worldwide" },
                  ...["Pakistan", "India", "United Arab Emirates", "Saudi Arabia", "Uzbekistan", "United Kingdom"].map((name) => ({ "@type": "Country", name })),
                ],
                knowsAbout: ["Wedding invitations", "Nikah and Mehndi invitations", "Engagement invitations", "Eid cards", "Digital invitations with RSVP", "Invitation websites"],
              },
              { "@type": "WebSite", "@id": `${SITE_URL}/#site`, name: siteConfig.name, alternateName: [...siteConfig.alternateNames], url: SITE_URL, inLanguage: "en", publisher: { "@id": `${SITE_URL}/#org` } },
            ],
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
          <Toaster />
          {/* Renders nothing unless an admin is logged in as someone else. */}
          <ImpersonationBanner />
          {/* Live site only, and only on the pages lib/ads.ts allows. */}
          {isLiveSite && <AdSense client={siteConfig.adsenseClient} />}
          {/* Analytics on every page, with invitation details stripped. */}
          {isLiveSite && <GoogleAnalytics id={GA_MEASUREMENT_ID} />}
        </ThemeProvider>
      </body>
    </html>
  );
}
