import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { OCCASIONS, SITE_OCCASIONS, isEventOccasion, type Occasion } from "@/modules/cards/types";
import { CardEditor } from "@/modules/cards/components/card-editor";
import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { CustomDesignCta } from "@/modules/marketing/components/custom-design-cta";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";
import { ogImageUrl } from "@/lib/og";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { OCCASION_CONTENT } from "@/modules/marketing/occasion-content";
import { OCCASION_SEO } from "@/modules/marketing/occasion-seo";
import { OccasionDesigns, OccasionWording, occasionDesignsLd } from "@/modules/marketing/components/occasion-sections";
import { EventEssentialsSection } from "@/modules/marketing/components/event-essentials";
import { ESSENTIALS_OCCASIONS } from "@/lib/affiliate-links";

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
  const seo = OCCASION_SEO[o.id as Occasion];
  const title = seo.title;
  const description = seo.description;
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
  const event = isEventOccasion(o.id);
  const content = OCCASION_CONTENT[o.id as Occasion];
  const seo = OCCASION_SEO[o.id as Occasion];
  const name = `${o.title} ${event ? "Invitation" : "Card"} Maker`;
  const url = `${SITE_URL}/create/${o.id}`;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">{occ.eyebrow}</p>
          <h1 className="mt-1 font-heading text-3xl font-semibold tracking-tight">{seo.h1}</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            {seo.intro ??
              (event
                ? "Fill in the details, pick a design, and share the link. Guests tap it and the card opens with music and motion."
                : "Write your wishes, pick a design, and share the link. Whoever opens it sees an animated card with music.")}
          </p>
        </div>
        <div id="editor" className="scroll-mt-20">
          <CardEditor occasion={o.id} />
        </div>

        {/* Below the share actions, outside the editor itself. Renders nothing until a link is set. */}
        {ESSENTIALS_OCCASIONS.includes(o.id as Occasion) && <EventEssentialsSection className="mt-14" />}

        <OccasionDesigns occasion={o.id as Occasion} />

        {o.id === "wedding" && (
          <p className="mt-6 text-sm text-muted-foreground">
            Planning the functions separately? See invitations for the{" "}
            <Link href="/dholki-invitation" className="font-medium text-primary underline underline-offset-2">Dholki</Link>,{" "}
            <Link href="/mehndi-invitation" className="font-medium text-primary underline underline-offset-2">Mehndi</Link>,{" "}
            <Link href="/nikah-invitation" className="font-medium text-primary underline underline-offset-2">Nikah</Link>,{" "}
            <Link href="/baraat-invitation" className="font-medium text-primary underline underline-offset-2">Baraat</Link> and{" "}
            <Link href="/walima-invitation" className="font-medium text-primary underline underline-offset-2">Walima</Link>,
            with wording in English and Urdu.
          </p>
        )}
        <OccasionWording occasion={o.id as Occasion} />

        <section className="mt-16 max-w-3xl">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">{content.heading}</h2>
          {content.body.map((p, i) => (
            <p key={i} className="mt-4 leading-relaxed text-muted-foreground">{p}</p>
          ))}
          <h2 className="mt-12 font-heading text-xl font-semibold tracking-tight">Frequently asked questions</h2>
          <div className="mt-4 flex flex-col gap-3">
            {content.faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-border bg-card p-4">
                <summary className="cursor-pointer font-medium marker:content-none">{f.q}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {SITE_OCCASIONS.includes(o.id as Occasion) && (
          <p className="mt-10 max-w-3xl rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4 text-sm leading-relaxed">
            Want a countdown, your story, the schedule for every function and a photo gallery behind the same link?{" "}
            <Link href="/wedding-invitation-website" className="font-medium text-primary underline underline-offset-2">See the invitation website</Link>.
          </p>
        )}

        <CustomDesignCta className="mt-16" />

        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              // No WebApplication here: Google requires aggregateRating or review
              // for software-app markup, and we have no genuine ones yet. Add it
              // back with real reviews, never invented ones.
              // FAQPage no longer earns a Google rich result (removed May 2026)
              // but stays valid schema that Bing and AI assistants read.
              {
                "@type": "FAQPage",
                mainEntity: content.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                  { "@type": "ListItem", position: 2, name: "Create", item: `${SITE_URL}/create` },
                  { "@type": "ListItem", position: 3, name, item: url },
                ],
              },
              // The designs on this page as a list, each pointing at its own page and image.
              occasionDesignsLd(o.id as Occasion),
            ],
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
