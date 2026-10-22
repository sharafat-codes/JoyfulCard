import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refunds for the JoyfulCard Premium pass.",
  alternates: { canonical: "/refunds" },
};

const CONTACT = "sharafat.codes@gmail.com";

export default function RefundsPage() {
  return (
    <article>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">Refund Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: October 22, 2026</p>

      <p className="mt-6">
        This policy covers the <strong>{siteConfig.name} Premium pass</strong>, our only paid product. Everything on the
        free tier stays free.
      </p>

      <h2>What you are buying</h2>
      <p>
        The Premium pass is a <strong>one-time payment</strong> for a fixed number of days of Premium, shown at checkout.
        It does not renew and you will not be charged again unless you buy another pass. Payments are processed by our
        payment partner, which appears on your statement and issues your receipt.
      </p>

      <h2>14-day refund</h2>
      <p>
        If Premium is not what you expected, contact us within <strong>14 days</strong> of your purchase and we will
        refund it in full — provided you have not yet used it in a way that cannot be undone: downloading a watermark-free
        image, video or print PDF, or sharing a Premium invitation that guests have already opened. Those are the
        product being delivered, so once they have happened the pass counts as used.
      </p>

      <h2>After 14 days, or once used</h2>
      <p>
        We do not normally refund a used pass or one bought more than 14 days ago. If something went wrong on our side —
        a feature did not work, or you were charged twice — tell us and we will put it right, including a refund where
        that is the fair outcome.
      </p>

      <h2>When a pass ends</h2>
      <p>
        Your invitations keep working after the pass ends and their links do not change; your RSVP guest list stays
        yours. No refund is due for days left unused on a pass.
      </p>

      <h2>How to ask</h2>
      <p>
        Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a> from the address on your account with your receipt or
        transaction reference. Eligible refunds go back to the original payment method, usually within 5–10 business
        days depending on your bank.
      </p>
    </article>
  );
}
