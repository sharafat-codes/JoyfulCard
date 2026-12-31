import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon } from "lucide-react";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { Button } from "@/components/ui/button";
import { PremiumCta } from "@/modules/billing/components/premium-cta";
import { CustomDesignCta } from "@/modules/marketing/components/custom-design-cta";
import { PASS_DAYS, PASS_PRICE } from "@/lib/pro-pass";
import { ogImageUrl } from "@/lib/og";

export const metadata: Metadata = {
  title: PASS_PRICE ? `Premium — ${PASS_PRICE} Once Per Event, Nothing Renews` : "Premium — One Payment Per Event, Nothing Renews",
  description: "Almost every design is free to share. Premium adds the photo designs, the invitation website, no watermark, video download and RSVP guest lists.",
  alternates: { canonical: "/pricing" },
  openGraph: { images: [{ url: ogImageUrl({ eyebrow: "Premium", title: "Pay for the event, not every month", subtitle: "The invitation website, no watermark, downloads and the RSVP guest list." }), width: 1200, height: 630 }] },
};

const FREE = ["Every design except the photo designs", "Photo, music and effects", "Share as one link, or as an image with a QR code", "Event details and map"];
const PREMIUM = [
  "Unlimited invitations — Mehndi, Nikah, Walima, all of them",
  "Photo designs — your own photo fills the card",
  "Invitation website — your story, countdown, schedule, gallery, your own music",
  "RSVP guest list with CSV export — yours to keep",
  "No watermark",
  "Image and video (MP4) download for WhatsApp status",
];

// Checkout opens once the payment provider approves the domain; until then
// Premium is described and the button leads to sign-up.
export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6">
        <div className="mb-10 text-center">
          <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Pay for the event, not every month</h1>
          <p className="mt-3 text-muted-foreground">One payment covers your whole celebration. Nothing renews, nothing expires on your guests.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-heading text-xl font-semibold">Free</h2>
            <p className="mt-1 text-sm text-muted-foreground">Make and share a card with a small InvitifyCard credit.</p>
            <ul className="mt-5 space-y-2 text-sm">
              {FREE.map((f) => (
                <li key={f} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />{f}</li>
              ))}
            </ul>
            <Button variant="outline" className="mt-6 w-full" render={<Link href="/create" />}>Start free</Button>
          </section>
          <section className="rounded-2xl border-2 border-primary bg-card p-6 shadow-[0_20px_60px_-30px_var(--primary)]">
            <h2 className="font-heading text-xl font-semibold">Premium for your event</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {PASS_PRICE ? <><span className="font-heading text-2xl font-semibold text-foreground">{PASS_PRICE}</span> · </> : null}
              one payment, as many invitations as you need.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              {PREMIUM.map((f) => (
                <li key={f} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />{f}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm">
              <Link href="/wedding-invitation-website" className="text-primary underline underline-offset-2">See what the invitation website looks like</Link>
            </p>
            <PremiumCta className="mt-4 w-full" />
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Your invitation, website and guest list keep working forever. Premium editing and downloads stay open for {PASS_DAYS} days — long enough for the whole event. <Link href="/refunds" className="underline">14-day refund</Link>.
            </p>
          </section>
        </div>
        <CustomDesignCta compact className="mt-6" />
      </main>
      <SiteFooter />
    </>
  );
}
