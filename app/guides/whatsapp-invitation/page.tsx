import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { SITE_URL, siteConfig } from "@/lib/site";
import { ogImageUrl } from "@/lib/og";
import { GuideByline } from "@/modules/marketing/components/guide-byline";

/**
 * How to send an invitation on WhatsApp — written for the searches around it
 * ("whatsapp invitation message for marriage", "whatsapp invitation card").
 * What the page says InvitifyCard does was checked against the editor: the
 * WhatsApp button opens WhatsApp with the invitation's title, the first 160
 * characters of the message and the link; the preview image is the real /og
 * render for a sample wedding invitation.
 */

const TITLE = "How to Send a WhatsApp Invitation, with Examples";
const DESCRIPTION =
  "Send a wedding, birthday or Eid invitation on WhatsApp as one link guests tap to open: what they see, groups vs one by one, reminders, and messages to copy.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/guides/whatsapp-invitation" },
  openGraph: {
    type: "article",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: ogImageUrl({ eyebrow: "Guide", title: "Sending an invitation on WhatsApp", subtitle: "What guests see, and messages to copy." }), width: 1200, height: 630 }],
  },
};

const MESSAGES: { occasion: string; href: string; lines: string[] }[] = [
  {
    occasion: "Wedding",
    href: "/create/wedding",
    lines: [
      "Assalam o Alaikum! With great joy we invite you and your family to the wedding of Aisha and Bilal. All the details are in the invitation below, and you can let us know if you are coming right there.",
      "We're getting married! Tap the link for the date, the venue and a map, and please reply on the invitation so we can plan for you.",
    ],
  },
  {
    occasion: "Engagement",
    href: "/create/engagement",
    lines: [
      "She said yes! Please join us for Aisha and Bilal's engagement. Everything you need is in the invitation.",
      "With the blessings of both families, we invite you to the engagement ceremony. Tap below for the details and to RSVP.",
    ],
  },
  {
    occasion: "Birthday",
    href: "/create/birthday",
    lines: [
      "Sarah is turning 7! You're invited to her party, with cake, games and a lot of noise. Open the invitation for the time and place, and let us know if you can come.",
      "It's a surprise, so please keep it quiet! We're throwing Ahmed a 40th birthday dinner. Details and RSVP in the link.",
    ],
  },
  {
    occasion: "Baby shower",
    href: "/create/baby-shower",
    lines: [
      "A little one is on the way, and we'd love you to help us celebrate. Our baby shower invitation is below, with the details and a quick RSVP.",
    ],
  },
  {
    occasion: "Eid",
    href: "/create/eid",
    lines: [
      "Eid Mubarak! I made you a little card. Tap to open it, with sound on.",
      "Eid Mubarak to you and your family. May this Eid bring peace and happiness to your home.",
    ],
  },
];

const STEPS = [
  {
    t: "Make the invitation",
    b: "Choose the occasion and a design, write the names and your message, and add the date, time and venue. Turn on RSVPs if you want replies.",
  },
  {
    t: "Tap \"Share on WhatsApp\"",
    b: "WhatsApp opens with the invitation's title, the start of your message and the link already written. On a phone you can also use the share button, or copy the link and paste it anywhere.",
  },
  {
    t: "Choose who gets it",
    b: "Pick a chat, a group or several people. Add a line of your own before you send if you like; the link is what opens the invitation.",
  },
  {
    t: "Watch the replies arrive",
    b: "Guests reply on the invitation, not in the chat, so every answer lands in one list in your dashboard instead of scattered across messages.",
  },
];

const FAQS = [
  {
    q: "Do guests need to install anything?",
    a: "No. The link opens inside WhatsApp's own browser or the phone's browser. There is no app to install and no account to create, for the invitation or for the RSVP.",
  },
  {
    q: "Will the link show a preview in the chat?",
    a: "Yes. WhatsApp shows the occasion, the names and who it is from, with a picture, above the link. That preview is visible to everyone in the chat you send it to, so keep anything private out of the names.",
  },
  {
    q: "Should I send it to a group or to people one by one?",
    a: "A family group is quickest and everyone gets the same link. Sending one by one feels more personal, and for elders many hosts still call as well. Either way it is the same link, so you can mix both.",
  },
  {
    q: "Can I change the invitation after sending it?",
    a: "Yes, if you save it to your account. The link stays the same and guests always see the latest version, so a changed venue or time does not need a new message, only a short note to say it changed.",
  },
  {
    q: "Is sending an invitation on WhatsApp acceptable for a wedding?",
    a: "For most families it now is, and it is often how the printed card is sent anyway, as a photo. An invitation made for the phone is easier to read than a photographed card, and it carries the map and the calendar date with it.",
  },
  {
    q: "Can I post it on my WhatsApp status?",
    a: "You can paste the link into a text status. To show the invitation itself in your status as a picture or a video, Premium lets you download it as an image or an MP4.",
  },
];

export default function WhatsAppInvitationGuide() {
  const url = `${SITE_URL}/guides/whatsapp-invitation`;
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span className="mx-2">›</span>
          <span className="text-foreground">WhatsApp invitations</span>
        </nav>

        <article className="mt-6">
          <h1 className="font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">How to send an invitation on WhatsApp</h1>
          <GuideByline updated="2026-11-30" />
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Most invitations now arrive in a chat. The best way to send one on WhatsApp is as a link: guests tap it and the
            whole invitation opens on their phone, with the date, the venue, a map and a way to reply. This guide covers
            what guests see, how to send it, and messages you can copy.
          </p>

          <h2 className="mt-12 font-heading text-2xl font-semibold tracking-tight">A link, not a photo of a card</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            A photographed or designed image is the usual WhatsApp invitation. It works, but guests have to zoom in to read
            it, the address is not tappable, and replies come back as separate messages you have to count by hand. A link
            to an invitation made for the phone fixes all three: the text is sized for the screen, the venue opens in Maps,
            the date goes into the calendar in one tap, and RSVPs are collected for you.
          </p>

          <h2 className="mt-12 font-heading text-2xl font-semibold tracking-tight">What guests see</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            In the chat, the link arrives with a preview: who and what the invitation is for, and who it is from. This is
            the real preview for a sample wedding invitation made in {siteConfig.name}:
          </p>
          <figure className="mt-5">
            <div className="max-w-md rounded-2xl rounded-tl-sm border border-border/70 bg-card p-2 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element -- static image, sized by the bubble */}
              <img
                src="/screens/whatsapp/link-preview.webp"
                alt="Link preview reading 'You're invited — Wedding Invitation — Aisha & Bilal — From The Khan and Ahmed families, tap to open'."
                width={600}
                height={315}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full rounded-xl"
              />
              <p className="px-2 pb-1 pt-2 text-sm leading-snug">
                With great joy we invite you to the wedding of Aisha and Bilal.
                <br />
                <span className="text-primary">invitifycard.com/c/…</span>
              </p>
            </div>
            <figcaption className="mt-2 text-xs text-muted-foreground">The preview image and title come from the invitation itself.</figcaption>
          </figure>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            When they tap, the invitation fills the screen with its animation and music, then shows your message, the event
            details with &quot;Add to calendar&quot; and a map link, and the RSVP form if you turned it on. With the{" "}
            <Link href="/wedding-invitation-website" className="text-primary underline underline-offset-2">invitation website</Link>,
            they can scroll on to a countdown, your story, the schedule and photos.
          </p>

          <h2 className="mt-12 font-heading text-2xl font-semibold tracking-tight">How to send it</h2>
          <ol className="mt-5 flex flex-col gap-3">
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

          <h2 className="mt-12 font-heading text-2xl font-semibold tracking-tight">Groups, one by one, and reminders</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
            <li>
              <strong className="text-foreground">Family and friends groups</strong> reach everyone at once. Replies on the
              invitation stay private to you, so the group does not fill up with &quot;we&apos;ll be there&quot;.
            </li>
            <li>
              <strong className="text-foreground">One by one</strong> is slower but personal. Paste the same link with a
              line written for that person.
            </li>
            <li>
              <strong className="text-foreground">Save the date first</strong> for a wedding: a short save-the-date months
              ahead, then the full invitation closer to the day. Both can be made here.
            </li>
            <li>
              <strong className="text-foreground">Reminders</strong>: a week before, resend the same link with &quot;See you
              on Saturday!&quot; If the invitation is saved to your account, it already shows any change you made.
            </li>
          </ul>

          <h2 className="mt-12 font-heading text-2xl font-semibold tracking-tight">WhatsApp invitation messages to copy</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The message goes in the chat above the link. Keep it to two or three lines; the invitation carries the details.
          </p>
          <div className="mt-6 flex flex-col gap-8">
            {MESSAGES.map((m) => (
              <section key={m.occasion}>
                <h3 className="font-heading text-xl font-semibold">{m.occasion}</h3>
                <ul className="mt-3 flex flex-col gap-3">
                  {m.lines.map((l) => (
                    <li key={l} className="rounded-2xl rounded-tl-sm border border-border/70 bg-card px-4 py-3 text-sm leading-relaxed shadow-sm">{l}</li>
                  ))}
                </ul>
                <Link href={m.href} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                  Make a {m.occasion.toLowerCase() === "eid" ? "Eid card" : `${m.occasion.toLowerCase()} invitation`} <ArrowRightIcon className="size-3.5" />
                </Link>
              </section>
            ))}
          </div>

          <h2 className="mt-12 font-heading text-2xl font-semibold tracking-tight">Questions</h2>
          <div className="mt-4 flex flex-col gap-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border/70 bg-card px-5 py-4">
                <summary className="cursor-pointer font-medium marker:content-none">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-primary/20 bg-primary/5 p-6 text-center sm:p-8">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">Make one to send</h2>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">Free to make and share, with RSVPs. About five minutes on your phone.</p>
            <Button size="lg" className="mt-5" render={<Link href="/create" />}>
              Create an invitation <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </article>

        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                headline: "How to send an invitation on WhatsApp",
                description: DESCRIPTION,
                url,
                mainEntityOfPage: url,
                image: `${SITE_URL}/screens/whatsapp/link-preview.webp`,
                datePublished: "2026-11-30",
                dateModified: "2026-11-30",
                inLanguage: "en",
                author: { "@type": "Person", name: siteConfig.founder, url: `${SITE_URL}/about`, sameAs: [siteConfig.social.linkedin] },
                publisher: { "@id": `${SITE_URL}/#org` },
              },
              {
                "@type": "BreadcrumbList",
                name: "Breadcrumbs",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                  { "@type": "ListItem", position: 2, name: "WhatsApp invitations", item: url },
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
