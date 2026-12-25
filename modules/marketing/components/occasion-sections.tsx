import Link from "next/link";
import { ArrowRightIcon, LockIcon, PenLineIcon } from "lucide-react";

import { DESIGNS, occasionInSentence, previewAlt, previewImage } from "@/modules/marketing/designs";
import { OCCASION_SEO } from "@/modules/marketing/occasion-seo";
import { OCCASIONS, isEventOccasion, type Occasion } from "@/modules/cards/types";
import { SITE_URL } from "@/lib/site";
import { PreviewImg } from "@/modules/cards/components/preview-img";

/**
 * The designs offered for an occasion, as real images linking to each
 * design's page. Static on purpose: the gallery is live, this is what search
 * engines read, and it loads instantly.
 */
export function OccasionDesigns({ occasion }: { occasion: Occasion }) {
  const ids = OCCASIONS[occasion].templates as readonly string[];
  const designs = ids.map((id) => DESIGNS.find((d) => d.id === id)).filter((d): d is (typeof DESIGNS)[number] => !!d);
  const label = OCCASIONS[occasion].label;
  const kind = isEventOccasion(occasion) ? "invitation" : "card";
  return (
    <section id="designs" className="mt-16 scroll-mt-20">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{designs.length} designs</p>
          <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">{label} {kind} designs</h2>
        </div>
        <Link href={`/designs?occasion=${occasion}`} className="text-sm font-medium text-primary hover:underline">Live previews →</Link>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {designs.map((d) => (
          <li key={d.id} className="group">
            <Link href={`/designs/${d.id}`} className="block">
              <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-muted ring-1 ring-border transition-shadow group-hover:ring-primary/60">
                <PreviewImg src={previewImage(d.id, occasion)} alt={previewAlt(d, occasion)} width={540} height={960} loading="lazy" decoding="async" className="size-full object-cover" />
                {d.pro && (
                  <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                    <LockIcon className="size-3" /> Premium
                  </span>
                )}
              </div>
              <div className="mt-2 font-heading text-sm font-semibold group-hover:text-primary">{d.name}</div>
              <div className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{d.blurb}</div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** ItemList of the designs on an occasion page, for structured data. */
export function occasionDesignsLd(occasion: Occasion) {
  const ids = OCCASIONS[occasion].templates as readonly string[];
  return {
    "@type": "ItemList",
    name: `${OCCASIONS[occasion].label} ${isEventOccasion(occasion) ? "invitation" : "card"} designs`,
    numberOfItems: ids.length,
    itemListElement: ids.map((id, i) => {
      const d = DESIGNS.find((x) => x.id === id);
      return { "@type": "ListItem", position: i + 1, name: d?.name ?? id, url: `${SITE_URL}/designs/${id}`, image: `${SITE_URL}${previewImage(id as never, occasion)}` };
    }),
  };
}

/**
 * Example wording, each with a one-tap link that opens the editor with that
 * message in place. "Anniversary invitation wording" is its own search, and
 * the template sites don't write it.
 */
export function OccasionWording({ occasion }: { occasion: Occasion }) {
  const seo = OCCASION_SEO[occasion];
  const label = occasionInSentence(occasion);
  const kind = isEventOccasion(occasion) ? "invitation" : "card";
  return (
    <section className="mt-16">
      <h2 className="font-heading text-2xl font-semibold tracking-tight">{OCCASIONS[occasion].label} {kind} wording</h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
        Not sure what to write? Start from one of these and change the names. The message takes up to 400 characters, in any language.
        For the short note that goes above the link in the chat, see{" "}
        <Link href="/guides/whatsapp-invitation" className="text-primary underline underline-offset-2">WhatsApp invitation messages</Link>.
        {occasion === "iftar" && (
          <>
            {" "}Hosting it yourself? See{" "}
            <Link href="/guides/iftar-party-ideas" className="text-primary underline underline-offset-2">how to host an iftar at home</Link>,
            with a menu and food amounts.
          </>
        )}
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {seo.wording.map((w) => (
          <li key={w.label} className="flex flex-col rounded-2xl border border-border/70 bg-card p-4 shadow-sm">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{w.label}</span>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
            <Link
              href={`/create/${occasion}?message=${encodeURIComponent(w.text)}#editor`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              <PenLineIcon className="size-4" /> Use this {label} wording <ArrowRightIcon className="size-3.5" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
