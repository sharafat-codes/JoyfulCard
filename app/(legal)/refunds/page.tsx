import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "InvitifyCard Premium has a 14-day refund, no questions asked. What is covered, what happens after 14 days, and how to ask.",
  alternates: { canonical: "/refunds" },
};

const CONTACT = "sharafat.codes@gmail.com";

export default function RefundsPage() {
  return (
    <article>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">Refund Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: October 29, 2026</p>

      <p className="mt-6">
        This policy covers <strong>{siteConfig.name} Premium</strong>, our only paid product. Everything on the
        free tier stays free.
      </p>

      <h2>What you are buying</h2>
      <p>
        Premium is a <strong>one-time payment for your event</strong>, with unlimited invitations. Editing and downloads stay open for the number of
        days shown at checkout; the invitations you make keep working afterwards. It does not renew and you will not be
        charged again unless you buy Premium for another event.
      </p>
      <p>
        Our order process is conducted by our online reseller <a href="https://www.paddle.com" target="_blank" rel="noopener">Paddle.com</a>. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service inquiries and handles returns.
      </p>

      <h2>14-day refund</h2>
      <p>
        If Premium is not what you expected, you can ask for a <strong>full refund within 14 days</strong> of your
        purchase, for any reason. No questions, no conditions.
      </p>

      <h2>After 14 days</h2>
      <p>
        After 14 days purchases are generally not refundable. If something went wrong on our side — a feature did not
        work, or you were charged twice — tell us and we will put it right, including a refund where that is the fair
        outcome.
      </p>

      <h2>When the editing window ends</h2>
      <p>
        Your invitations keep working after the window ends and their links do not change; your RSVP guest list stays
        yours. No refund is due for unused days.
      </p>

      <h2>How to ask</h2>
      <p>
        Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a> from the address on your account with your receipt or
        transaction reference, or contact Paddle directly through the link in your receipt email
        (<a href="https://paddle.net" target="_blank" rel="noopener">paddle.net</a>). Eligible refunds go back to the original payment method, usually within 5–10 business
        days depending on your bank.
      </p>
    </article>
  );
}
