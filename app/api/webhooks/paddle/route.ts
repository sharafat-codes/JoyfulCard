import { NextResponse, type NextRequest } from "next/server";

import { getPaddle, grantPaddlePass, isPaddlePassConfigured, PADDLE_PASS_PRICE_ID } from "@/lib/paddle";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Paddle webhook: a completed transaction for the pass price grants the pass.
// The userId rides along as customData from checkout; the customer's email is
// the fallback for a checkout that lost it.
export async function POST(req: NextRequest) {
  const secret = process.env.PADDLE_WEBHOOK_SECRET?.trim();
  if (!secret) return NextResponse.json({ error: "Webhook not configured." }, { status: 503 });

  const signature = req.headers.get("paddle-signature") ?? "";
  const raw = await req.text();

  let event;
  try {
    event = await getPaddle().webhooks.unmarshal(raw, secret, signature);
  } catch {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }
  if (!event) return NextResponse.json({ error: "Invalid event." }, { status: 400 });

  try {
    if (event.eventType === "transaction.completed" && isPaddlePassConfigured) {
      const data = event.data as {
        id?: string;
        customerId?: string;
        customData?: { userId?: string } | null;
        items?: Array<{ price?: { id?: string } | null } | null> | null;
        currencyCode?: string;
        details?: { totals?: { grandTotal?: string; currencyCode?: string } | null } | null;
      };

      const isPass = (data.items ?? []).some((i) => i?.price?.id === PADDLE_PASS_PRICE_ID);
      if (isPass && data.id) {
        let userId = data.customData?.userId;
        if (!userId && data.customerId) {
          try {
            const customer = await getPaddle().customers.get(data.customerId);
            if (customer?.email) {
              const u = await prisma.user.findUnique({ where: { email: customer.email }, select: { id: true } });
              userId = u?.id;
            }
          } catch {
            /* nothing to do without a mappable user */
          }
        }
        if (userId) {
          // Paddle sends totals as a string in minor units ("900" = 9.00).
          const minor = Number(data.details?.totals?.grandTotal ?? NaN);
          await grantPaddlePass({
            userId,
            reference: data.id,
            amount: Number.isFinite(minor) ? minor : 0,
            currency: data.details?.totals?.currencyCode ?? data.currencyCode ?? "USD",
          });
        }
      }
    }
  } catch (e) {
    // Never fail the webhook on our side — Paddle would retry.
    console.error("[paddle webhook]", e);
  }

  return NextResponse.json({ received: true });
}
