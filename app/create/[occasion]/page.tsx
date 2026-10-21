import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { OCCASIONS, type Occasion } from "@/modules/cards/types";
import { CardEditor } from "@/modules/cards/components/card-editor";
import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";
import { ogImageUrl } from "@/lib/og";

type Params = Promise<{ occasion: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURED_OCCASIONS.map((o) => ({ occasion: o.id }));
}

function lookup(slug: string) {
  return FEATURED_OCCASIONS.find((o) => o.id === slug) ?? null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { occasion } = await params;
  const o = lookup(occasion);
  if (!o) return {};
  const title = `${o.title} Invitation Maker`;
  const description = `Make an animated ${o.title.toLowerCase()} invitation in minutes and share it as one link on WhatsApp. ${o.blurb}`;
  return {
    title,
    description,
    alternates: { canonical: `/create/${o.id}` },
    openGraph: { title, description, images: [{ url: ogImageUrl({ eyebrow: o.title, title, subtitle: o.blurb }), width: 1200, height: 630 }] },
  };
}

export default async function CreateOccasionPage({ params }: { params: Params }) {
  const { occasion } = await params;
  const o = lookup(occasion);
  if (!o) notFound();
  const occ = OCCASIONS[o.id as Occasion];

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">{occ.eyebrow}</p>
          <h1 className="mt-1 font-heading text-3xl font-semibold tracking-tight">{o.title} invitation</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Fill in the details, pick a design, and share the link. Guests tap it and the card opens with music and motion.
          </p>
        </div>
        <CardEditor occasion={o.id} />
      </main>
      <SiteFooter />
    </>
  );
}
