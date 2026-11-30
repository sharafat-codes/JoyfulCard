import type { Metadata } from "next";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { DesignGallery } from "@/modules/marketing/components/design-gallery";
import { CustomDesignCta } from "@/modules/marketing/components/custom-design-cta";
import { DESIGNS } from "@/modules/marketing/designs";
import { ogImageUrl } from "@/lib/og";

export const metadata: Metadata = {
  title: "Animated Invitation Templates, Free & Premium",
  description: `${DESIGNS.length} animated invitation designs — classic, modern, luxury, cultural and playful — for weddings, engagements, birthdays and more. Previews play live.`,
  alternates: { canonical: "/designs" },
  openGraph: { images: [{ url: ogImageUrl({ eyebrow: "Designs", title: "Animated invitation designs", subtitle: "Classic, modern, luxury, cultural and playful — every preview plays live." }), width: 1200, height: 630 }] },
};

export default function DesignsPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6">
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Animated invitation designs</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Every preview is the real thing, playing live. Pick an occasion to see each design with the right wording, then tap one to start.
          </p>
        </div>
        <DesignGallery />
        <CustomDesignCta className="mt-16" />
      </main>
      <SiteFooter />
    </>
  );
}
