import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "lucide-react";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { OCCASIONS, SITE_LIMITS, SITE_OCCASIONS } from "@/modules/cards/types";
import { PASS_DAYS, PASS_PRICE } from "@/lib/pro-pass";
import { SITE_URL, siteConfig } from "@/lib/site";
import { ogImageUrl } from "@/lib/og";

/**
 * The invitation website (Premium), explained for the people searching for
 * "wedding invitation website" / "wedding website with RSVP". Every limit and
 * feature on this page is read from the product (SITE_LIMITS, SITE_OCCASIONS,
 * the pass constants) or was checked in the editor; the screenshots in
 * public/screens/invitation-website are of a real invitation made in it.
 */

const TITLE = "Wedding Invitation Website with RSVP, on One Link";
const DESCRIPTION =
  "Turn an animated wedding invitation into a website: countdown, your story, the schedule for every function, photos, RSVP with meal choices. One link on WhatsApp.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/wedding-invitation-website" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: ogImageUrl({ eyebrow: "Invitation website", title: "Your wedding website, behind one link", subtitle: "Countdown, story, schedule, photos and RSVP." }), width: 1200, height: 630 }],
  },
};

const price = PASS_PRICE || "One payment";
const websiteOccasions = SITE_OCCASIONS.map((o) => OCCASIONS[o].label.toLowerCase());

const COMPARE = [
  {
    name: "A photo of a printed card",
    sees: "A still picture in the chat that guests zoom into.",
    has: "Whatever is printed on it.",
    cost: "—",
  },
  {
    name: "Animated invitation",
    sees: "Opens full-screen with motion and music.",
    has: "Names, your message, date, venue, a map, add-to-calendar and an RSVP form.",
    cost: "Free",
  },
  {
    name: "Invitation website",
    sees: "The animated invitation first, then a page they scroll.",
    has: "Everything above, plus a countdown, your story, the schedule, a photo gallery, who to call, your own music and no watermark.",
    cost: `${price} per event`,
  },
];

// A table cell that, on a phone, becomes a labelled line inside its row's card.
const CELL =
  "px-4 py-4 text-muted-foreground max-md:block max-md:px-0 max-md:pb-0 max-md:pt-2 max-md:before:mr-1.5 max-md:before:font-semibold max-md:before:text-foreground max-md:before:content-[attr(data-label)':']";

const SECTIONS = [
  {
    img: "opening",
    w: 600,
    h: 1298,
    title: "It opens as your invitation",
    body: "Guests tap the link and your animated invitation fills the screen: the design you chose, your names, your message and music. A small arrow invites them to scroll.",
    alt: "Phone screen showing the opening of a wedding invitation website: the Nikah design, the names Aisha & Bilal and a short invitation message.",
  },
  {
    img: "countdown-story",
    w: 600,
    h: 1298,
    title: "A countdown and your story",
    body: `The countdown runs to the date and time of the wedding. "Our story" holds up to ${SITE_LIMITS.story} characters and one photo: how you met, or a few lines from the families.`,
    alt: "Countdown showing days, hours, minutes and seconds, followed by an 'Our story' section with two short paragraphs and a photo of a couple.",
  },
  {
    img: "details-schedule",
    w: 600,
    h: 1063,
    title: "When, where, and every function",
    body: `The main event has its date, time and venue with "Add to calendar" and "Open in Maps" buttons. The schedule lists up to ${SITE_LIMITS.schedule} functions — Mehndi, Nikah, Walima, a dinner — each with its own date, time, venue and a line such as the dress code.`,
    alt: "Event details with date, time and venue and buttons to add to calendar and open in Maps, then a schedule listing Mehndi, Nikah and Walima with dates, times and venues.",
  },
  {
    img: "rsvp",
    w: 600,
    h: 875,
    title: "RSVP, with meal choices",
    body: "Guests reply with their name, yes or no, how many are coming and, if you ask, a phone number, a meal choice (up to six options you write) and the names of who they bring. Replies arrive in your dashboard; Premium adds the full guest list and a CSV export.",
    alt: "RSVP form asking for name, optional phone or WhatsApp, attending yes or no, number of guests, meal preference and a message.",
  },
  {
    img: "contacts",
    w: 600,
    h: 492,
    title: "Who to call",
    body: `Add up to ${SITE_LIMITS.contacts} people guests can call or message on WhatsApp with questions — a brother, a cousin, the planner.`,
    alt: "A 'Questions?' section with two contacts, each with a WhatsApp button.",
  },
];

const STEPS = [
  { t: "Pick a wedding design", b: "Open the wedding maker and choose a design. Every preview is the real invitation playing." },
  { t: "Write the details", b: "Names, your message, the date, venue and address. Turn on \"Collect RSVPs\" and add meal choices if you want them." },
  { t: "Build the website", b: "In the \"Invitation website\" section, switch on the countdown and add your story, the schedule, photos, contacts and your own music." },
  { t: "Save and share one link", b: "Save to your account and share on WhatsApp. Edit whenever you like; the link stays the same and guests always see the latest version." },
];

const FAQS = [
  {
    q: "Do guests need an app or an account?",
    a: "No. They tap the link in WhatsApp, a text or an email, and the website opens in their phone's browser. Replying to the RSVP needs no account either.",
  },
  {
    q: "Can one website cover the Mehndi, Nikah and Walima?",
    a: `Yes. The schedule takes up to ${SITE_LIMITS.schedule} functions, each with its own date, time, venue and note, so one link covers every event.`,
  },
  {
    q: "Can I see who is coming?",
    a: "Yes. Replies appear in your dashboard as they arrive. With Premium you get the full guest list with meal choices and companions, and a CSV export you can keep.",
  },
  {
    q: "What does the invitation website cost?",
    a: `${PASS_PRICE ? `${PASS_PRICE}, once` : "One payment"} per event, and nothing renews. The animated invitation, sharing and RSVPs are free; Premium adds the website, the photo designs and downloads, and removes the watermark.`,
  },
  {
    q: "How long does the website stay online?",
    a: `Premium editing stays open for ${PASS_DAYS} days. After that the website, its link and your guest list keep working; you can delete them whenever you choose.`,
  },
  {
    q: "Can I choose my own web address?",
    a: "Not yet. Every invitation lives at invitifycard.com/c/ followed by a short code, which is what you share.",
  },
  {
    q: "Can I write it in Urdu or Arabic?",
    a: "Yes. Names, message, story and schedule can be in any language, right-to-left included, and the heading on the invitation can be set to Urdu, Arabic, Hindi, Russian or Uzbek.",
  },
];

export default function WeddingInvitationWebsitePage() {
  const url = `${SITE_URL}/wedding-invitation-website`;
  const from = siteConfig.brand.gradientFrom;
  const to = siteConfig.brand.gradientTo;

  return (
    <>
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <section className="relative">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] opacity-70 blur-3xl" style={{ background: `radial-gradient(55% 50% at 50% 0%, ${from}2e, transparent 70%)` }} />
          <div className="mx-auto w-full max-w-3xl px-4 pt-14 text-center sm:px-6 sm:pt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Invitation website · Premium</p>
            <h1 className="mt-3 font-heading text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              A wedding invitation website, behind one link
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
              Your animated invitation opens first. Guests scroll, and the same link becomes your wedding website: a
              countdown, your story, the schedule for every function, photos, an RSVP form and who to call. No app and no
              sign-up for guests.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" render={<Link href="/create/wedding#invitation-website" />}>
                Start your wedding invitation <ArrowRightIcon className="size-4" />
              </Button>
              <Button size="lg" variant="outline" render={<Link href="/pricing" />}>
                {PASS_PRICE ? `${PASS_PRICE} once per event` : "See Premium"}
              </Button>
            </div>
          </div>
        </section>

        {/* Three things people mean by "digital wedding invitation" */}
        <section className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-semibold tracking-tight">Card, animated invitation or website?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            All three can be sent on WhatsApp. What guests can do when they open it is what differs.
          </p>
          {/* A table on wide screens; on a phone each row stacks into a card
             (CSS only, so the text is not duplicated in the HTML). */}
          <div className="mt-8 rounded-2xl border border-border/70 max-md:border-0 md:overflow-x-auto">
            <table className="w-full text-left text-sm max-md:block md:min-w-[640px]">
              <thead className="bg-muted/50 text-xs uppercase tracking-[0.12em] text-muted-foreground max-md:hidden">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold"><span className="sr-only">Kind</span></th>
                  <th scope="col" className="px-4 py-3 font-semibold">What guests see</th>
                  <th scope="col" className="px-4 py-3 font-semibold">What it includes</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Price</th>
                </tr>
              </thead>
              <tbody className="max-md:flex max-md:flex-col max-md:gap-3">
                {COMPARE.map((r, i) => (
                  <tr
                    key={r.name}
                    className={`max-md:block max-md:rounded-2xl max-md:border max-md:border-border/70 max-md:p-4 ${i === COMPARE.length - 1 ? "bg-primary/5" : "md:border-b md:border-border/60"}`}
                  >
                    <th scope="row" className="px-4 py-4 font-heading text-base font-semibold max-md:block max-md:p-0">{r.name}</th>
                    <td data-label="Guests see" className={CELL}>{r.sees}</td>
                    <td data-label="Includes" className={CELL}>{r.has}</td>
                    <td data-label="Price" className={`${CELL} font-medium text-foreground md:whitespace-nowrap`}>{r.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* The website, section by section, as guests see it */}
        <section className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-semibold tracking-tight">What is on the website</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            Screens from a real invitation made in {siteConfig.name}, on a phone. Every section is optional and only
            appears when you fill it in.
          </p>
          <div className="mt-12 flex flex-col gap-16">
            {SECTIONS.map((s, i) => (
              <figure key={s.img} className={`grid items-center gap-8 md:grid-cols-2 ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
                <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[1.8rem] border-[6px] border-neutral-900 bg-neutral-900 shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot, sized by its frame */}
                  <img src={`/screens/invitation-website/${s.img}.webp`} alt={s.alt} width={s.w} height={s.h} loading={i === 0 ? "eager" : "lazy"} decoding="async" className="block h-auto w-full" />
                </div>
                <figcaption>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
                </figcaption>
              </figure>
            ))}
            <div className="mx-auto max-w-2xl rounded-2xl border border-border/70 bg-card p-6">
              <h3 className="font-heading text-xl font-semibold">Also: photos and your own music</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                The gallery holds up to {SITE_LIMITS.gallery} photos, resized on your phone before they upload. Your own
                song (MP3 or M4A, up to 10 MB) replaces the built-in music when the invitation opens. Delete the
                invitation and its photos and music are deleted with it.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
          <h2 className="font-heading text-3xl font-semibold tracking-tight">How to make one</h2>
          <ol className="mt-6 flex flex-col gap-3">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex gap-4 rounded-2xl border border-border/70 bg-card p-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary">{i + 1}</span>
                <div>
                  <h3 className="font-semibold">{s.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.b}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="mt-14 font-heading text-2xl font-semibold tracking-tight">Good to know</h2>
          <ul className="mt-4 flex flex-col gap-2 text-muted-foreground">
            {[
              `The website is available for ${websiteOccasions.slice(0, -1).join(", ")} and ${websiteOccasions.at(-1)} invitations.`,
              "Anyone with the link can open it, and it is kept out of search engines. Treat it like a paper invitation.",
              "There is no gift registry and no messaging to guests; guests reply through the RSVP form.",
              "Ads are never shown on invitations or invitation websites.",
            ].map((t) => (
              <li key={t} className="flex gap-2"><CheckIcon className="mt-1 size-4 shrink-0 text-primary" />{t}</li>
            ))}
          </ul>

          <h2 className="mt-14 font-heading text-2xl font-semibold tracking-tight">Questions</h2>
          <div className="mt-4 flex flex-col gap-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border/70 bg-card px-5 py-4">
                <summary className="cursor-pointer font-medium marker:content-none">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-14 rounded-3xl p-8 text-center text-white" style={{ background: `linear-gradient(120deg, ${from}, ${to})` }}>
            <h2 className="font-heading text-2xl font-semibold tracking-tight">Make your wedding invitation</h2>
            <p className="mx-auto mt-2 max-w-md text-white/85">Start free with the animated invitation and RSVPs. Add the website whenever you are ready.</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" variant="secondary" render={<Link href="/create/wedding#invitation-website" />}>Start now</Button>
              <Link href="/designs?occasion=wedding" className="text-sm font-medium text-white underline underline-offset-4">Browse wedding designs</Link>
            </div>
          </div>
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
                  { "@type": "ListItem", position: 2, name: "Wedding invitation website", item: url },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
              },
            ],
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
