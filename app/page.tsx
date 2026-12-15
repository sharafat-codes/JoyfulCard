import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon, MailOpenIcon, SmartphoneIcon, MusicIcon, UsersIcon, MessageCircleQuestionIcon, PlusIcon,
} from "lucide-react";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { PhoneFrame } from "@/modules/marketing/components/phone-frame";
import { DesignTile } from "@/modules/cards/components/design-tile";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";
import { DESIGNS, previewAlt, previewCard, previewImage } from "@/modules/marketing/designs";
import { sitePalette } from "@/modules/cards/palette";
import { OCCASIONS, defaultCard, type Occasion, type TemplateId } from "@/modules/cards/types";
import { Button } from "@/components/ui/button";
import { WalkthroughVideo } from "@/modules/marketing/components/walkthrough-video";
import { WALKTHROUGH, isoDuration } from "@/modules/marketing/walkthrough";
import { siteConfig, SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

// What searchers type ("animated invitation maker", "...with RSVP", WhatsApp)
// rather than the brand line; the root layout keeps the brand title as the
// fallback for other pages.
export const metadata: Metadata = {
  title: { absolute: "Animated Invitation Maker for WhatsApp, with RSVP · InvitifyCard" },
  alternates: { canonical: "/" },
};

/** A preview card for a design, worded for the occasion. */
function card(id: TemplateId, occasion: Occasion) {
  const d = DESIGNS.find((x) => x.id === id);
  return d ? previewCard(d, occasion) : defaultCard(occasion);
}

/** The static image and alt text behind a live preview, so the page has real pictures. */
function poster(id: TemplateId, occasion: Occasion) {
  const d = DESIGNS.find((x) => x.id === id);
  // Same fallback as previewCard: a design not offered for the occasion shows its first one.
  const occ = d && !d.occasions.includes(occasion) ? d.occasions[0] : occasion;
  return { poster: previewImage(id, occ), alt: d ? previewAlt(d, occ) : undefined };
}

// The hero row: an arch of five live designs, the newest in the middle.
const HERO: { id: TemplateId; occasion: Occasion; lift: string }[] = [
  { id: "nikah", occasion: "wedding", lift: "lg:mt-0" },
  { id: "blush", occasion: "wedding", lift: "lg:mt-10" },
  { id: "deco", occasion: "wedding", lift: "lg:mt-16" },
  { id: "romantic", occasion: "wedding", lift: "lg:mt-10" },
  { id: "celestial", occasion: "wedding", lift: "lg:mt-0" },
];

const POINTS = [
  { icon: SmartphoneIcon, text: "Change names, photos and dates right from your phone" },
  { icon: MusicIcon, text: "Add music, a map and a countdown to the big day" },
  { icon: UsersIcon, text: "Share one link and collect your guests' replies" },
];

const STEPS = [
  { title: "Choose a design", body: "Every preview in the gallery is the real thing, playing live. Pick the occasion to see each design with the right wording, then tap one to start." },
  { title: "Write the words", body: "Names, your message, who it's from. Write in English, Urdu, Arabic, Hindi, Russian or Uzbek — the card lays the text out correctly on its own." },
  { title: "Add the details", body: "Date, time, venue and address become an \"Event details\" button with add-to-calendar and a map link. Add a photo and pick the music that plays when the card opens." },
  { title: "Share one link", body: "Tap \"Share on WhatsApp\" and the link goes out with your message. Guests tap it and the invitation opens full-screen, with motion and music — no app, no account." },
  { title: "See who's coming", body: "Turn on RSVPs and guests reply inside the invitation. Save the card to your account to watch the replies and keep the same link when you edit." },
];

const FAVOURITES: { id: TemplateId; occasion: Occasion }[] = [
  { id: "romantic", occasion: "wedding" },
  { id: "nikah", occasion: "wedding" },
  { id: "blush", occasion: "engagement" },
  { id: "celestial", occasion: "wedding" },
];

// Occasion tiles borrow a design's backdrop; chosen so neighbours differ
// (the default template would give three rose tiles and four green ones).
const TILE: Partial<Record<Occasion, { template?: TemplateId; bg?: string; ink?: "light" | "dark" }>> = {
  engagement: { template: "blush" },
  "save-the-date": { template: "deco" },
  "baby-shower": { template: "glass" },
  anniversary: { template: "marble" },
  graduation: { template: "monogram" },
  valentine: { template: "darkfloral" },
  eid: { template: "celestial" },
  christmas: { bg: "linear-gradient(180deg,#7f1d1d 0%,#14532d 100%)", ink: "light" },
  newyear: { bg: "linear-gradient(180deg,#0b1020 0%,#312e81 100%)", ink: "light" },
};

function tilePalette(o: Occasion) {
  const t = TILE[o];
  if (t?.bg) return { bg: t.bg, ink: t.ink ?? "light" };
  const c = defaultCard(o);
  if (t?.template) c.template = t.template;
  return sitePalette(c);
}

const FAQS = [
  { q: "How do I make a digital invitation with InvitifyCard?", a: "Choose a design, write the names and your message, add the date, venue, a photo and music if you like, and share the link. It takes about five minutes, needs no app and no design skills, and making and sharing is free." },
  { q: "Can I send the invitation on WhatsApp?", a: "Yes — that's what it's made for. One tap puts the link and your message into WhatsApp. The same link works in any messenger, email or SMS, and opens in the guest's browser." },
  { q: "Does InvitifyCard collect RSVPs?", a: "Yes. Turn on RSVPs and guests reply inside the invitation. You see who's coming in your dashboard; Premium adds the full guest list with meal choices and a CSV export you keep." },
  { q: "Can I edit the invitation after I share it?", a: "Yes. Save the card to your account and its link stays the same when you edit, so guests always open the latest version." },
  { q: "Is InvitifyCard free?", a: "Yes. Every design, sharing and RSVPs are free, with a small InvitifyCard credit on the card. Premium is one payment per event: it removes the credit, adds the invitation website, downloads and the full guest list." },
  { q: "Can I add a map and a countdown?", a: "Add the venue and the card gets a map link and add-to-calendar button. With Premium, the invitation becomes a website with your story, a countdown, the schedule for every function and a photo gallery." },
  { q: "Can I write in Urdu, Arabic, Hindi, Russian or Uzbek?", a: "Yes. Write the names and message in any language and the text is laid out correctly, including right-to-left. The heading on the card (\"You're invited\") can be set to each of those languages too." },
  { q: "How long does the invitation link stay online?", a: "It keeps working — invitations, websites and guest lists don't expire, even after a Premium pass ends." },
  { q: "What payment methods do you accept?", a: "Cards and Apple Pay, handled by Paddle. One payment per event, nothing renews, and there is a 14-day refund." },
  { q: "How long does it take?", a: "About five minutes for a card. Add ten more if you build the full invitation website with a schedule and gallery." },
];

export default function HomePage() {
  const from = siteConfig.brand.gradientFrom;
  const to = siteConfig.brand.gradientTo;
  const faqLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      // The walkthrough with its chapters as key moments. Each clip's url seeks
      // the homepage video to that chapter (?t=), which is what Google requires.
      {
        "@type": "VideoObject",
        name: WALKTHROUGH.name,
        description: WALKTHROUGH.description,
        thumbnailUrl: `${SITE_URL}${WALKTHROUGH.poster}`,
        contentUrl: `${SITE_URL}${WALKTHROUGH.src}`,
        embedUrl: `${SITE_URL}/#how-it-works`,
        uploadDate: WALKTHROUGH.uploadDate,
        duration: isoDuration(WALKTHROUGH.duration),
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#org` },
        hasPart: WALKTHROUGH.chapters.map((c) => ({
          "@type": "Clip",
          name: c.name,
          // Google requires whole seconds here; round outward so each clip
          // still covers its whole chapter.
          startOffset: Math.floor(c.start),
          endOffset: Math.ceil(c.end),
          url: `${SITE_URL}/?t=${Math.floor(c.start)}#how-it-works`,
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        {/* Hero */}
        <section className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] opacity-70 blur-3xl"
            style={{ background: `radial-gradient(55% 50% at 50% 0%, ${from}2e, transparent 70%)` }}
          />
          <div className="mx-auto w-full max-w-6xl px-4 pt-16 text-center sm:px-6 sm:pt-24">
            <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
              {/* The space matters: the span below is a block, so without it
                 the heading's text reads "Create your ownwedding invitation". */}
              Create your own{" "}
              <span className="mt-1 block bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg, ${from}, ${to})` }}>
                wedding invitation
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
              Animated invitations for weddings, engagements, Eid and birthdays. Share one link on WhatsApp, collect RSVPs, done.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" render={<Link href="/create" />}>
                Create an invitation <ArrowRightIcon className="size-4" />
              </Button>
              <Button size="lg" variant="outline" render={<Link href="/designs?occasion=wedding" />}>
                <MailOpenIcon className="size-4" /> Browse designs
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Free to start · No app for guests · Works inside WhatsApp</p>
          </div>

          {/* Five live designs. On phones they scroll sideways; on desktop they form an arch. */}
          <div className="mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6">
            <ul className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-5 lg:items-start lg:overflow-visible lg:px-0">
              {HERO.map((h) => {
                const d = DESIGNS.find((x) => x.id === h.id);
                return (
                  <li key={h.id} className={cn("w-[46vw] shrink-0 snap-center sm:w-[200px] lg:w-auto", h.lift)}>
                    <Link href={`/create/${h.occasion}?template=${h.id}`} className="group block">
                      <DesignTile card={card(h.id, h.occasion)} {...poster(h.id, h.occasion)} priority className="ring-1 ring-black/5 shadow-xl transition-transform duration-300 group-hover:-translate-y-1" />
                      <span className="mt-2 block text-center text-xs font-medium text-muted-foreground group-hover:text-foreground">{d?.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* See it move */}
        <section className="relative mt-10 py-16 sm:py-24">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ background: `linear-gradient(180deg, transparent, ${from}0f 30%, ${to}0c 70%, transparent)` }} />
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div className="relative mx-auto flex h-[420px] w-full max-w-md items-end justify-center sm:h-[500px]">
              <PhoneFrame card={card("blush", "birthday")} {...poster("blush", "birthday")} className="absolute bottom-6 left-0 w-[44%] origin-bottom -rotate-[9deg] opacity-95" />
              <PhoneFrame card={card("suzani", "wedding")} {...poster("suzani", "wedding")} className="absolute bottom-6 right-0 w-[44%] origin-bottom rotate-[9deg] opacity-95" />
              <PhoneFrame card={card("deco", "wedding")} {...poster("deco", "wedding")} className="relative z-10 w-[52%]" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Every preview is the real thing</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">See it move before you choose</h2>
              <p className="mt-4 text-muted-foreground">
                Not sure where to begin? Browse by occasion and style — elegant, modern, cultural or playful. Every design plays live, with your own words on it, so you know exactly what your guests will open.
              </p>
              <ul className="mt-6 flex flex-col gap-2.5">
                {POINTS.map((pt) => (
                  <li key={pt.text} className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card/80 px-4 py-3 text-sm shadow-sm backdrop-blur">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><pt.icon className="size-4" /></span>
                    {pt.text}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button size="lg" render={<Link href="/designs" />}>Explore designs <ArrowRightIcon className="size-4" /></Button>
                <Button size="lg" variant="outline" render={<Link href="#how-it-works" />}>How it works</Button>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">How it works</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">How to create your invitation</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Five steps, all on your phone, about five minutes. No account needed until you want to save.</p>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <WalkthroughVideo steps={STEPS}>
              <li className="pt-2">
                <Button size="lg" render={<Link href="/designs" />}>Choose your design <ArrowRightIcon className="size-4" /></Button>
              </li>
            </WalkthroughVideo>
          </div>
        </section>

        {/* Every occasion */}
        <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Browse by occasion</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Invitations for every occasion</h2>
          </div>
          {/* Wrapped and centred rather than a grid, so an odd last row sits in the middle. */}
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {FEATURED_OCCASIONS.map((o) => {
              const pal = tilePalette(o.id);
              const n = OCCASIONS[o.id].templates.length;
              const light = pal.ink === "light";
              return (
                <li key={o.id} className="w-[calc((100%-0.75rem)/2)] sm:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-3.75rem)/6)]">
                  <Link
                    href={`/create/${o.id}`}
                    className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl p-4 ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1"
                    style={{ background: pal.bg }}
                  >
                    <span aria-hidden className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 text-5xl drop-shadow-sm transition-transform duration-300 group-hover:scale-110 sm:text-6xl">{o.emoji}</span>
                    <span className={cn("font-heading text-lg font-semibold leading-tight", light ? "text-white" : "text-neutral-900")}>{o.title}</span>
                    <span className={cn("text-xs", light ? "text-white/75" : "text-neutral-700")}>{n} design{n === 1 ? "" : "s"}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Favourites */}
        <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Guest favourites</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Most loved designs</h2>
            </div>
            <Button variant="outline" render={<Link href="/designs" />}>View all <ArrowRightIcon className="size-4" /></Button>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {FAVOURITES.map((f) => {
              const d = DESIGNS.find((x) => x.id === f.id);
              if (!d) return null;
              return (
                <li key={f.id} className="flex flex-col rounded-3xl border border-border/70 bg-card p-3 shadow-sm sm:p-4">
                  <div className="rounded-2xl px-5 pb-0 pt-5 sm:px-8" style={{ background: `linear-gradient(180deg, ${from}10, ${to}0a)` }}>
                    <PhoneFrame card={card(f.id, f.occasion)} {...poster(f.id, f.occasion)} className="mx-auto w-full max-w-[200px]" />
                  </div>
                  <div className="mt-4 flex flex-1 flex-col px-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{OCCASIONS[f.occasion].label}</p>
                    <h3 className="mt-1 font-heading text-lg font-semibold leading-tight">{d.name}</h3>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{d.blurb}</p>
                    <div className="mt-auto flex flex-col gap-2 pt-4 sm:flex-row">
                      <Button size="sm" className="flex-1" render={<Link href={`/create/${f.occasion}?template=${f.id}`} />}>Create</Button>
                      <Button size="sm" variant="outline" className="flex-1" render={<Link href={`/designs/${f.id}`} />}>View</Button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* FAQ */}
        <section className="relative py-16 sm:py-24">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ background: `linear-gradient(180deg, transparent, ${from}0d 40%, transparent)` }} />
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">FAQ</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Frequently asked questions</h2>
              <p className="mt-3 text-muted-foreground">Everything to know before you make your invitation.</p>
              <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-card text-primary shadow-sm"><MessageCircleQuestionIcon className="size-5" /></span>
                  <div>
                    <p className="font-semibold">Still have questions?</p>
                    <p className="text-xs text-muted-foreground">Write to us in any language — we reply by email.</p>
                  </div>
                </div>
                <Button className="mt-4 w-full sm:w-auto" render={<Link href="/contact" />}>Contact us</Button>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {FAQS.map((f, i) => (
                <details key={f.q} className="group rounded-2xl border border-border/70 bg-card px-5 py-4 shadow-sm open:border-primary/40" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center gap-4 marker:content-none [&::-webkit-details-marker]:hidden">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 font-semibold">{f.q}</span>
                    <PlusIcon className="size-4 shrink-0 text-primary transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 pl-12 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Premium */}
        <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
          <div className="rounded-3xl p-8 text-center text-white sm:p-12" style={{ background: `linear-gradient(120deg, ${from}, ${to})` }}>
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">Premium for the big day</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              A full invitation website — your story, countdown, schedule, photo gallery, your own music and RSVP — plus no watermark and video download. One payment per event, nothing renews.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" variant="secondary" render={<Link href="/pricing" />}>See Premium</Button>
              <Link href="/wedding-invitation-website" className="text-sm font-medium text-white underline underline-offset-4">How the invitation website works</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
