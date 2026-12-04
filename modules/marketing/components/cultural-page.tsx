import Link from "next/link";
import { ArrowRightIcon, CheckIcon, PenLineIcon } from "lucide-react";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { CustomDesignCta } from "@/modules/marketing/components/custom-design-cta";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { DESIGNS, previewAlt, previewImage } from "@/modules/marketing/designs";
import { CULTURAL_PAGES, type CulturalPage } from "@/modules/marketing/cultural-pages";
import { SITE_URL, siteConfig } from "@/lib/site";
import { PreviewImg } from "@/modules/cards/components/preview-img";

/** Opens the wedding maker with this design (and, optionally, this message) in place. */
function makerHref(template: string, message?: string) {
  const q = new URLSearchParams({ template });
  if (message) q.set("message", message);
  return `/create/wedding?${q.toString()}#editor`;
}

/** A page for one wedding function (Nikah, Mehndi…). Content lives in cultural-pages.ts. */
export function CulturalInvitationPage({ page }: { page: CulturalPage }) {
  const url = `${SITE_URL}/${page.slug}`;
  const main = page.designs[0].id;
  const designs = page.designs
    .map((x) => ({ ...x, d: DESIGNS.find((d) => d.id === x.id) }))
    .filter((x): x is typeof x & { d: (typeof DESIGNS)[number] } => !!x.d);
  const from = siteConfig.brand.gradientFrom;

  return (
    <>
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <section className="relative">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] opacity-70 blur-3xl" style={{ background: `radial-gradient(55% 50% at 50% 0%, ${from}2e, transparent 70%)` }} />
          <div className="mx-auto w-full max-w-3xl px-4 pt-12 sm:px-6 sm:pt-16">
            <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
              <Link href="/create/wedding" className="hover:text-foreground">Wedding invitations</Link>
              <span className="mx-2">›</span>
              <span className="text-foreground">{page.eyebrow}</span>
            </nav>
            <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">{page.h1}</h1>
            {page.intro.map((p, i) => (
              <p key={i} className={`mt-4 leading-relaxed text-muted-foreground ${i === 0 ? "text-lg" : ""}`}>{p}</p>
            ))}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" render={<Link href={makerHref(main)} />}>
                Make a {page.eyebrow} invitation <ArrowRightIcon className="size-4" />
              </Button>
              <Button size="lg" variant="outline" render={<Link href={`/designs/${main}`} />}>About the design</Button>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">Designs for the {page.eyebrow}</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {designs.map(({ d, why }, i) => (
              <li key={d.id} className="group">
                <Link href={makerHref(d.id)} className="block">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-muted ring-1 ring-border transition-shadow group-hover:ring-primary/60">
                    <PreviewImg src={previewImage(d.id, "wedding")} alt={previewAlt(d, "wedding")} width={540} height={960} loading={i < 2 ? "eager" : "lazy"} decoding="async" className="size-full object-cover" />
                  </div>
                  <div className="mt-2 font-heading text-base font-semibold group-hover:text-primary">{d.name}</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{why}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">{page.includeHeading}</h2>
          <ul className="mt-4 flex flex-col gap-2.5 leading-relaxed text-muted-foreground">
            {page.include.map((t) => (
              <li key={t} className="flex gap-2"><CheckIcon className="mt-1 size-4 shrink-0 text-primary" />{t}</li>
            ))}
          </ul>

          <h2 className="mt-14 font-heading text-2xl font-semibold tracking-tight">{page.eyebrow} invitation wording</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Start from one of these and change the names. Each opens the maker with the {DESIGNS.find((d) => d.id === main)?.name} design and the wording in place.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {page.wording.map((w) => (
              <li key={w.text} className="flex flex-col rounded-2xl border border-border/70 bg-card p-4 shadow-sm">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary" lang={w.lang} dir={w.lang === "ur" ? "rtl" : undefined}>{w.label}</span>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground" lang={w.lang} dir={w.lang === "ur" ? "rtl" : undefined} style={w.lang === "ur" ? { fontSize: "1rem", lineHeight: 2 } : undefined}>
                  {w.text}
                </p>
                <Link href={makerHref(main, w.text)} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                  <PenLineIcon className="size-4" /> Use this wording <ArrowRightIcon className="size-3.5" />
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-14 font-heading text-2xl font-semibold tracking-tight">{page.more.heading}</h2>
          {page.more.body.map((p, i) => (
            <p key={i} className="mt-3 leading-relaxed text-muted-foreground">{p}</p>
          ))}
          <p className="mt-3">
            <Link href="/wedding-invitation-website" className="text-sm font-medium text-primary underline underline-offset-2">See the invitation website</Link>
            <span className="mx-2 text-muted-foreground">·</span>
            <Link href="/guides/whatsapp-invitation" className="text-sm font-medium text-primary underline underline-offset-2">Sending it on WhatsApp</Link>
          </p>

          <nav aria-label="Other wedding functions" className="mt-8 rounded-2xl border border-border/70 bg-card px-5 py-4">
            <p className="text-sm font-semibold">Cards for the other functions</p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {Object.values(CULTURAL_PAGES)
                .filter((p) => p.slug !== page.slug)
                .map((p) => (
                  <li key={p.slug}>
                    <Link href={`/${p.slug}`} className="font-medium text-primary hover:underline">{p.eyebrow} invitation</Link>
                  </li>
                ))}
            </ul>
          </nav>

          <h2 className="mt-14 font-heading text-2xl font-semibold tracking-tight">Questions</h2>
          <div className="mt-4 flex flex-col gap-3">
            {page.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border/70 bg-card px-5 py-4">
                <summary className="cursor-pointer font-medium marker:content-none">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>

          <CustomDesignCta compact className="mt-14 mb-16" />
        </section>

        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                name: "Breadcrumbs",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                  { "@type": "ListItem", position: 2, name: "Wedding invitations", item: `${SITE_URL}/create/wedding` },
                  { "@type": "ListItem", position: 3, name: `${page.eyebrow} invitations`, item: url },
                ],
              },
              {
                "@type": "ItemList",
                name: `${page.eyebrow} invitation designs`,
                numberOfItems: designs.length,
                itemListElement: designs.map(({ d }, i) => ({ "@type": "ListItem", position: i + 1, name: d.name, url: `${SITE_URL}/designs/${d.id}`, image: `${SITE_URL}${previewImage(d.id, "wedding")}` })),
              },
              {
                "@type": "FAQPage",
                mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
              },
            ],
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
