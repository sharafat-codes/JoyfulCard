import type { Metadata } from "next";
import { CheckIcon, PenToolIcon } from "lucide-react";

import { ContactForm, CUSTOM_TOPIC } from "@/modules/marketing/components/contact-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Help, Custom Designs and Premium",
  description: "Get help with an invitation, request a custom design, ask about Premium, or tell us what you need. Write in any language.",
  alternates: { canonical: "/contact" },
};

const CUSTOM_SEND = [
  "The occasion and the date",
  "Colours, a style, or a photo or link of a design you like",
  "The language the invitation should be in",
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const custom = topic === "custom";
  const from = siteConfig.brand.gradientFrom;
  const to = siteConfig.brand.gradientTo;

  return (
    <article>
      {custom ? (
        <>
          <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--primary)" }}>Custom design</p>
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight">Request a custom design</h1>
          <div className="not-prose mt-6 grid gap-4 rounded-3xl border border-primary/20 bg-card p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6">
            <div>
              <p className="font-semibold">Tell us what you have in mind — we reply with a quote, usually the same day.</p>
              <ul className="mt-3 flex flex-col gap-1.5 text-sm text-muted-foreground">
                {CUSTOM_SEND.map((s) => (
                  <li key={s} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />{s}</li>
                ))}
              </ul>
            </div>
            {/* Inline colours: the legal layout's article styles would otherwise grey these out. */}
            <div className="rounded-2xl px-6 py-4 text-center" style={{ background: `linear-gradient(135deg, ${from}, ${to})`, color: "#fff" }}>
              <PenToolIcon className="mx-auto size-5 opacity-90" />
              <p className="mt-1 font-heading text-3xl font-semibold leading-none" style={{ color: "#fff" }}><span className="text-base font-normal align-top">from </span>{siteConfig.custom.from}</p>
              <p className="mt-1 text-[11px]" style={{ color: "rgba(255,255,255,.85)" }}>Premium included · about {siteConfig.custom.days} days · pay on approval</p>
            </div>
          </div>
        </>
      ) : (
        <>
          <h1 className="font-heading text-3xl font-semibold tracking-tight">Contact us</h1>
          <p className="mt-4">
            Stuck on an invitation, need a design we don&apos;t have, or a question about Premium? Tell us what you&apos;re
            making and we&apos;ll reply by email. <strong>Write in any language</strong>{" "}— English, Urdu, Arabic, Russian,
            Uzbek, Hindi — and if something isn&apos;t working, a screenshot helps a lot.
          </p>
        </>
      )}

      <div className="my-8">
        <ContactForm defaultTopic={custom ? CUSTOM_TOPIC : undefined} />
      </div>

      <h2>Quick answers</h2>
      <h3>Is it free?</h3>
      <p>Yes. Make and share a card in any design for free, with a small InvitifyCard credit on it. Premium adds the invitation website, no watermark, downloads and the full RSVP guest list — one payment per event, nothing renews.</p>
      <h3>Do my guests need an app?</h3>
      <p>No. They tap the link on WhatsApp and the invitation opens in their browser, with music and motion.</p>
      <h3>Can I get a custom design?</h3>
      <p>Yes — from {siteConfig.custom.from}, with Premium for your event included, ready in about {siteConfig.custom.days} days. Send a picture or a description of what you have in mind and we reply with a quote; you pay only once you approve it. Several designs in the gallery started this way.</p>
      <h3>How soon will I hear back?</h3>
      <p>InvitifyCard is run by one person, so replies can take a few hours — but every message is read.</p>
    </article>
  );
}
