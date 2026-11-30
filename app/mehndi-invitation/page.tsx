import type { Metadata } from "next";

import { CulturalInvitationPage } from "@/modules/marketing/components/cultural-page";
import { CULTURAL_PAGES } from "@/modules/marketing/cultural-pages";
import { ogImageUrl } from "@/lib/og";

const page = CULTURAL_PAGES.mehndi;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: `/${page.slug}` },
  openGraph: {
    title: page.title,
    description: page.description,
    images: [{ url: ogImageUrl({ eyebrow: page.eyebrow, title: page.h1, subtitle: "Animated, in Urdu or English, shared as one link." }), width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <CulturalInvitationPage page={page} />;
}
