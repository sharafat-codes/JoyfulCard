import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { ImpersonationBanner } from "@/components/impersonation-banner";
import { siteConfig, SITE_URL } from "@/lib/site";

// Body — legible on small screens, where invitations are opened.
const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext", "cyrillic"] });

// Headings and the wordmark — the elegance the product sells.
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin", "latin-ext", "cyrillic"] });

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
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Animated Invitations & Cards`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {/* Applies the last known sign-in state to <html> before first paint, so
           a cached page never shows "Log in" to someone who is signed in. The
           value is written by useSession in components/plan-provider — a
           boolean + plan name only, no token. */}
        <Script id="auth-hint" strategy="beforeInteractive">
          {`try{var v=localStorage.getItem('oho-auth');var a=!!(v&&JSON.parse(v).authed);document.documentElement.setAttribute('data-authed',a?'1':'0');}catch(e){}`}
        </Script>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
          <Toaster />
          {/* Renders nothing unless an admin is logged in as someone else. */}
          <ImpersonationBanner />
        </ThemeProvider>
      </body>
    </html>
  );
}
