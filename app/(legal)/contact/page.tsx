import type { Metadata } from "next";

import { ContactForm } from "@/modules/marketing/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get help with an invitation, ask about Premium, or tell us what you need. Write in any language.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <article>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">Contact us</h1>
      <p className="mt-4">
        Stuck on an invitation, need a design we don&apos;t have, or a question about Premium? Tell us what you&apos;re
        making and we&apos;ll reply by email. <strong>Write in any language</strong>{" "}— English, Urdu, Arabic, Russian,
        Uzbek, Hindi — and if something isn&apos;t working, a screenshot helps a lot.
      </p>

      <div className="my-8">
        <ContactForm />
      </div>

      <h2>Quick answers</h2>
      <h3>Is it free?</h3>
      <p>Yes. Make and share a card in any design for free, with a small Invitify credit on it. Premium adds the invitation website, no watermark, downloads and the full RSVP guest list — one payment per event, nothing renews.</p>
      <h3>Do my guests need an app?</h3>
      <p>No. They tap the link on WhatsApp and the invitation opens in their browser, with music and motion.</p>
      <h3>Can I get a custom design?</h3>
      <p>Often, yes. Several designs exist because someone asked. Send a picture of what you have in mind.</p>
      <h3>How soon will I hear back?</h3>
      <p>Invitify is run by one person, so replies can take a few hours — but every message is read.</p>
    </article>
  );
}
