import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon } from "lucide-react";

import { requireUser } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { isPro } from "@/lib/plans";
import { reconcilePaddlePass } from "@/lib/paddle";
import { formatPassEnd } from "@/lib/pass-emails";
import { PASS_DAYS, PASS_PRICE } from "@/lib/pro-pass";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BillingActions } from "@/modules/billing/components/billing-actions";

export const metadata: Metadata = { title: "Billing" };

const PREMIUM = [
  "Photo designs — your own photo fills the card",
  "Invitation website — your story, countdown, schedule, gallery, your own music",
  "RSVP guest list with CSV export — yours to keep",
  "No watermark",
  "Image, video (MP4) and print PDF downloads",
];

export default async function BillingPage({ searchParams }: { searchParams: Promise<{ checkout?: string }> }) {
  const user = await requireUser();
  const { checkout } = await searchParams;

  // Back from checkout: grant straight from Paddle if the webhook is slow.
  if (checkout === "success") await reconcilePaddlePass({ userId: user.id, email: user.email });

  const me = await prisma.user.findUnique({ where: { id: user.id }, select: { plan: true, proUntil: true } });
  const pro = isPro(me?.plan ?? "FREE");
  const passEnds = me?.proUntil && me.proUntil > new Date() ? me.proUntil : null;
  const payments = await prisma.payment.findMany({ where: { userId: user.id, status: "paid" }, orderBy: { createdAt: "desc" }, take: 10 });

  return (
    <div className="mx-auto w-full max-w-3xl">
      <h1 className="mb-6 font-heading text-2xl font-semibold tracking-tight">Billing</h1>

      <Card>
        <CardHeader>
          <CardTitle>{pro ? "Premium" : "Free plan"}</CardTitle>
          <CardDescription>
            {pro
              ? passEnds
                ? `Premium editing and downloads are open until ${formatPassEnd(passEnds)}. Everything you make keeps working after that.`
                : "Premium is active on your account."
              : `Premium for your event${PASS_PRICE ? ` — ${PASS_PRICE}` : ""}: one payment, nothing renews. Make as many invitations as you need for ${PASS_DAYS} days; they keep working forever.`}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          {!pro && (
            <ul className="grid gap-1.5 text-sm sm:grid-cols-2">
              {PREMIUM.map((f) => (
                <li key={f} className="flex gap-2"><CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />{f}</li>
              ))}
            </ul>
          )}
          <BillingActions userId={user.id} email={user.email} pro={pro} onPass={!!passEnds} checkoutStatus={checkout ?? null} />
          <p className="text-xs text-muted-foreground">
            Payments are handled by Paddle, our Merchant of Record. See the <Link href="/refunds" className="underline">refund policy</Link>.
          </p>
        </CardContent>
      </Card>

      {payments.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border text-sm">
              {payments.map((p) => (
                <li key={p.id} className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">{p.createdAt.toISOString().slice(0, 10)} · <span className="capitalize">{p.provider}</span></span>
                  <span className="font-medium tabular-nums">{p.currency} {(p.amount / 100).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
