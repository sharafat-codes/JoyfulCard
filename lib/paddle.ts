import "server-only";

import { Environment, Paddle } from "@paddle/paddle-node-sdk";

import { prisma } from "@/lib/prisma";
import { sendPassThanks } from "@/lib/pass-emails";

// Paddle (Merchant of Record) sells the one product: the Premium pass, a
// fixed window of Premium bought once. Server-side config only — the browser
// uses NEXT_PUBLIC_PADDLE_* through components/paddle-upgrade-button.

// Trim defensively — a stray space or newline in the env value produces
// Paddle's "authentication_malformed" and breaks every server-side call.
const PADDLE_API_KEY = process.env.PADDLE_API_KEY?.trim();

export const isPaddleConfigured = Boolean(PADDLE_API_KEY);

export const paddleEnvironment: Environment =
  process.env.NEXT_PUBLIC_PADDLE_ENV === "production" ? Environment.production : Environment.sandbox;

let cached: Paddle | null = null;

export function getPaddle(): Paddle {
  if (!PADDLE_API_KEY) throw new Error("PADDLE_API_KEY is not set");
  if (!cached) cached = new Paddle(PADDLE_API_KEY, { environment: paddleEnvironment });
  return cached;
}

export const PADDLE_PASS_PRICE_ID = (process.env.NEXT_PUBLIC_PADDLE_PRICE_PRO_PASS || "").trim();
export const PADDLE_PASS_DAYS = Number(process.env.NEXT_PUBLIC_PADDLE_PASS_DAYS || 90);
export const isPaddlePassConfigured = Boolean(PADDLE_PASS_PRICE_ID);

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Grant (or extend) a Premium pass from a completed Paddle transaction.
 * Idempotent on the transaction id; extends an unexpired pass instead of
 * truncating it; the plan update is the critical step and the payment row is
 * best-effort, so bookkeeping can never cost someone what they paid for.
 */
export async function grantPaddlePass(p: {
  userId: string;
  reference: string;
  /** Minor units (cents), as Paddle reports them. */
  amount: number;
  currency: string;
}): Promise<{ ok: boolean; reason?: string }> {
  try {
    const existing = await prisma.payment.findUnique({ where: { reference: p.reference } });
    if (existing) return { ok: true, reason: "already-recorded" };
  } catch (e) {
    console.error("[paddle] payment lookup failed (continuing to grant)", e);
  }

  const user = await prisma.user.findUnique({ where: { id: p.userId }, select: { id: true, proUntil: true } });
  if (!user) return { ok: false, reason: "user-not-found" };

  const now = new Date();
  const base = user.proUntil && user.proUntil > now ? user.proUntil : now;
  const proUntil = new Date(base.getTime() + PADDLE_PASS_DAYS * DAY_MS);

  await prisma.user.update({ where: { id: p.userId }, data: { plan: "PRO", proUntil } });

  try {
    await prisma.payment.create({
      data: { userId: p.userId, provider: "paddle", reference: p.reference, amount: p.amount, currency: p.currency, status: "paid", plan: "PRO" },
    });
  } catch (e) {
    console.error("[paddle] payment record failed (Premium still granted)", e);
  }

  await sendPassThanks({ userId: p.userId, proUntil, extended: base !== now, provider: "Paddle" });
  return { ok: true };
}

/**
 * On return from checkout: look for a completed pass transaction for this
 * customer and grant it if the webhook has not yet. Best-effort and
 * upgrade-only — the webhook stays the source of truth.
 */
export async function reconcilePaddlePass(p: { userId: string; email: string }): Promise<void> {
  if (!isPaddleConfigured || !isPaddlePassConfigured) return;
  try {
    const paddle = getPaddle();
    const customers = await paddle.customers.list({ email: [p.email] }).next();
    const customer = customers?.[0];
    if (!customer) return;
    const txs = await paddle.transactions.list({ customerId: [customer.id], status: ["completed"] }).next();
    for (const tx of txs ?? []) {
      const isPass = (tx.items ?? []).some((i) => i.price?.id === PADDLE_PASS_PRICE_ID);
      if (!isPass) continue;
      const minor = Number(tx.details?.totals?.grandTotal ?? NaN);
      await grantPaddlePass({
        userId: p.userId,
        reference: tx.id,
        amount: Number.isFinite(minor) ? minor : 0,
        currency: tx.details?.totals?.currencyCode ?? tx.currencyCode ?? "USD",
      });
    }
  } catch {
    /* best-effort */
  }
}

/** Downgrades every pass whose end date has passed. Returns how many. */
export async function expireProPasses(now = new Date()): Promise<number> {
  const { count } = await prisma.user.updateMany({
    where: { plan: "PRO", proUntil: { not: null, lte: now } },
    data: { plan: "FREE", proUntil: null },
  });
  return count;
}
