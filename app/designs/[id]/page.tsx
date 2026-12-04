import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon, LockIcon, SparklesIcon } from "lucide-react";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { CustomDesignCta } from "@/modules/marketing/components/custom-design-cta";
import { DesignPreview, DesignShare } from "@/modules/marketing/components/design-page-client";
import { DesignTile } from "@/modules/cards/components/design-tile";
import { DESIGNS, DESIGN_STYLES, occasionInSentence, previewAlt, previewCard, previewImage } from "@/modules/marketing/designs";
import { sitePalette } from "@/modules/cards/palette";
import { DESIGN_COPY } from "@/modules/marketing/design-copy";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";
import { OCCASIONS, isEventOccasion, type TemplateId } from "@/modules/cards/types";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { SITE_URL, siteConfig } from "@/lib/site";
import { ogImageUrl } from "@/lib/og";
import { PreviewImg } from "@/modules/cards/components/preview-img";

type Params = Promise<{ id: string }>;

/** Designs that have a page for the wedding function they were made for. */
const FUNCTION_PAGE: Partial<Record<string, { href: string; label: string }>> = {
  nikah: { href: "/nikah-invitation", label: "Nikah invitations: what to write, in English and Urdu" },
  mehndi: { href: "/mehndi-invitation", label: "Mehndi invitations: what to write, in English and Urdu" },
  shaadi: { href: "/baraat-invitation", label: "Baraat invitations: what to write, in English and Urdu" },
};

const EMOJI = Object.fromEntries(FEATURED_OCCASIONS.map((o) => [o.id, o.emoji]));

export function generateStaticParams() {
  return DESIGNS.map((d) => ({ id: d.id }));
}

/** The occasion a design is introduced with: weddings first, since they are who the site is for. */
function primaryOf(d: { occasions: readonly string[] }) {
  return (d.occasions.includes("wedding") ? "wedding" : d.occasions[0]) as (typeof DESIGNS)[number]["occasions"][number];
}

function kindFor(id: TemplateId, occ: string) {
  return isEventOccasion(occ as never) ? "invitation" : "card";
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const d = DESIGNS.find((x) => x.id === id);
  if (!d) return {};
  const copy = DESIGN_COPY[d.id];
  const first = primaryOf(d);
  const primary = occasionInSentence(first);
  // "template" is the word searchers use; the page itself says "design".
  const title = `${d.name} — animated ${primary} ${kindFor(d.id, first)} template`;
  const description = `${copy.intro.split(". ")[0]}. ${copy.suits}`.slice(0, 158);
  return {
    title,
    description,
    alternates: { canonical: `/designs/${d.id}` },
    openGraph: {
      title: `${d.name} · ${siteConfig.name}`,
      description,
      // The design itself, then the branded card: WhatsApp and Google Images pick the first.
      images: [
        { url: previewImage(d.id, first), width: 540, height: 960, alt: previewAlt(d, first) },
        { url: ogImageUrl({ eyebrow: "Design", title: d.name, subtitle: d.blurb }), width: 1200, height: 630 },
      ],
    },
  };
}

export default async function DesignPage({ params }: { params: Params }) {
  const { id } = await params;
  const d = DESIGNS.find((x) => x.id === id);
  if (!d) notFound();
  const copy = DESIGN_COPY[d.id];
  const style = DESIGN_STYLES.find((s) => s.id === d.style)?.label ?? d.style;
  const url = `${SITE_URL}/designs/${d.id}`;
  const primary = primaryOf(d);
  const related = DESIGNS.filter((x) => x.id !== d.id && x.style === d.style).slice(0, 4);
  const faqs = [copy.faq];
  const palette = sitePalette(previewCard(d));

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link href="/designs" className="hover:text-foreground">Designs</Link>
          <span className="mx-2">›</span>
          <span className="text-foreground">{d.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl p-5 sm:p-7" style={{ background: `linear-gradient(160deg, ${siteConfig.brand.gradientFrom}12, ${siteConfig.brand.gradientTo}10)` }}>
              <DesignPreview design={d} initial={primary} emoji={EMOJI} />
              <p className="mt-4 text-center text-xs text-muted-foreground">Live preview — this is the real card, playing.</p>
            </div>
          </div>

          <article>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{style}</span>
              {d.pro ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-neutral-900 px-2.5 py-1 text-[11px] font-semibold text-white"><LockIcon className="size-3" /> Premium design</span>
              ) : (
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">Free to share</span>
              )}
            </div>
            <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-5xl">{d.name}</h1>
            <p className="mt-2 text-lg text-muted-foreground">{d.blurb}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" render={<Link href={`/create/${primary}?template=${d.id}`} />}>
                <SparklesIcon className="size-4" /> Use this design <ArrowRightIcon className="size-4" />
              </Button>
              <DesignShare name={d.name} url={url} />
            </div>

            <h2 className="mt-10 font-heading text-xl font-semibold">About this design</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{copy.intro}</p>
            <p className="mt-3 leading-relaxed text-muted-foreground"><span className="font-medium text-foreground">Suits:</span> {copy.suits}</p>
            <p className="mt-3 rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm leading-relaxed"><span className="font-semibold text-primary">Tip:</span> {copy.tip}</p>
            {FUNCTION_PAGE[d.id] && (
              <p className="mt-3 text-sm">
                <Link href={FUNCTION_PAGE[d.id]!.href} className="font-medium text-primary underline underline-offset-2">{FUNCTION_PAGE[d.id]!.label}</Link>
              </p>
            )}

            <h2 className="mt-10 font-heading text-xl font-semibold">Details</h2>
            <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-3 text-sm">
              <dt className="text-muted-foreground">Style</dt>
              <dd>{style}</dd>
              <dt className="text-muted-foreground">Price</dt>
              <dd>
                {d.pro ? (
                  <>Premium — part of the <Link href="/pricing" className="text-primary hover:underline">one-time Premium pass</Link></>
                ) : (
                  <>Free to make and share, with a small {siteConfig.name} credit on the card</>
                )}
              </dd>
              <dt className="text-muted-foreground">Colours</dt>
              <dd className="flex flex-wrap items-center gap-2">
                <span aria-hidden className="inline-block size-5 rounded-full ring-1 ring-border" style={{ background: palette.bg }} />
                <span aria-hidden className="inline-block size-5 rounded-full ring-1 ring-border" style={{ background: palette.accent }} />
                <span>
                  {palette.ink === "light" ? "Dark backdrop, light lettering" : "Light backdrop, dark lettering"}; accent {palette.accent}
                </span>
              </dd>
              <dt className="text-muted-foreground">Occasions</dt>
              <dd>{d.occasions.length} — {d.occasions.map((o) => OCCASIONS[o].label).join(", ")}</dd>
            </dl>

            <h2 className="mt-10 font-heading text-xl font-semibold">Good to know</h2>
            <div className="mt-4 flex flex-col gap-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-border/70 bg-card px-5 py-4">
                  <summary className="cursor-pointer font-medium marker:content-none">{f.q}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </article>
        </div>

        {/* The same design worded for each occasion it is offered for: real
            images, each a one-tap start in that occasion's maker. */}
        <section className="mt-16">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">{d.name} for every occasion</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {d.occasions.map((o) => (
              <li key={o} className="group">
                <Link href={`/create/${o}?template=${d.id}`} className="block">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-muted ring-1 ring-border transition-shadow group-hover:ring-primary/60">
                    <PreviewImg src={previewImage(d.id, o)} alt={previewAlt(d, o)} width={540} height={960} loading="lazy" decoding="async" className="size-full object-cover" />
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-sm font-medium group-hover:text-primary">
                    <span aria-hidden>{EMOJI[o]}</span> {OCCASIONS[o].label} {kindFor(d.id, o)}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {related.length > 0 && (
          <section className="mt-16">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-heading text-2xl font-semibold tracking-tight">More {style.toLowerCase()} designs</h2>
              <Link href="/designs" className="text-sm font-medium text-primary hover:underline">All designs →</Link>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {related.map((r) => (
                <li key={r.id} className="group">
                  <Link href={`/designs/${r.id}`} className="block">
                    <DesignTile
                      card={previewCard(r, r.occasions.includes(primary) ? primary : r.occasions[0])}
                      poster={previewImage(r.id, r.occasions.includes(primary) ? primary : r.occasions[0])}
                      alt={previewAlt(r, r.occasions.includes(primary) ? primary : r.occasions[0])}
                      className="ring-1 ring-border transition-shadow group-hover:ring-primary/60"
                    />
                    <div className="mt-2.5 font-heading text-base font-semibold group-hover:text-primary">{r.name}</div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <CustomDesignCta compact className="mt-14" />

        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                  { "@type": "ListItem", position: 2, name: "Designs", item: `${SITE_URL}/designs` },
                  { "@type": "ListItem", position: 3, name: d.name, item: url },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
              },
            ],
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
