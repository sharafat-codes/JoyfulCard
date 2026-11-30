import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon, CheckIcon, LockIcon, SparklesIcon } from "lucide-react";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { CustomDesignCta } from "@/modules/marketing/components/custom-design-cta";
import { DesignPreview, DesignShare } from "@/modules/marketing/components/design-page-client";
import { DesignTile } from "@/modules/cards/components/design-tile";
import { DESIGNS, DESIGN_STYLES, occasionInSentence, previewAlt, previewCard, previewImage } from "@/modules/marketing/designs";
import { DESIGN_COPY } from "@/modules/marketing/design-copy";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";
import { OCCASIONS, isEventOccasion, type TemplateId } from "@/modules/cards/types";
import { CARD_LANGS } from "@/modules/cards/i18n";
import { JsonLd } from "@/components/json-ld";
import { Button } from "@/components/ui/button";
import { SITE_URL, siteConfig } from "@/lib/site";
import { ogImageUrl } from "@/lib/og";

type Params = Promise<{ id: string }>;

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
        { url: previewImage(d.id, first), width: 360, height: 640, alt: previewAlt(d, first) },
        { url: ogImageUrl({ eyebrow: "Design", title: d.name, subtitle: d.blurb }), width: 1200, height: 630 },
      ],
    },
  };
}

const SHARED_FAQS = [
  { q: "Do my guests need an app to open it?", a: "No. You share one link; it opens full-screen in the phone’s browser with motion and music. Inside WhatsApp it shows a preview and opens with a tap." },
  { q: "Can I write in Urdu, Arabic, Hindi, Russian or Uzbek?", a: "Yes. Names and message can be in any language and lay out correctly, right-to-left included. The card’s heading can be set to each of those languages." },
];

export default async function DesignPage({ params }: { params: Params }) {
  const { id } = await params;
  const d = DESIGNS.find((x) => x.id === id);
  if (!d) notFound();
  const copy = DESIGN_COPY[d.id];
  const style = DESIGN_STYLES.find((s) => s.id === d.style)?.label ?? d.style;
  const url = `${SITE_URL}/designs/${d.id}`;
  const primary = primaryOf(d);
  const related = DESIGNS.filter((x) => x.id !== d.id && x.style === d.style).slice(0, 4);
  const faqs = [copy.faq, ...SHARED_FAQS];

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

            <h2 className="mt-10 font-heading text-xl font-semibold">Use {d.name} for</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {d.occasions.map((o) => (
                <li key={o}>
                  <Link
                    href={`/create/${o}?template=${d.id}`}
                    className="group flex items-center gap-3 rounded-2xl border border-border/70 bg-card px-4 py-3 transition-colors hover:border-primary/50"
                  >
                    <span className="text-xl" aria-hidden>{EMOJI[o]}</span>
                    <span className="flex-1 text-sm font-medium">{OCCASIONS[o].label} {kindFor(d.id, o)}</span>
                    <ArrowRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-heading text-xl font-semibold">What you get</h2>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              {[
                `Languages: ${CARD_LANGS.map((l) => l.label).join(", ")} — right-to-left text lays out correctly`,
                "Shared as one link; opens full-screen on any phone, no app",
                "Event details with add-to-calendar and a map, and RSVPs built in",
                d.pro
                  ? "Premium: your own photo uploaded at full size fills the card; also no watermark, downloads and the invitation website"
                  : "Free with a small Invitify credit; Premium removes it and adds downloads and the invitation website",
              ].map((s) => (
                <li key={s} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />{s}</li>
              ))}
            </ul>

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
                    <div className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{r.blurb}</div>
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
