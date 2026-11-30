"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { mediaPathsIn, releaseMedia } from "@/lib/card-media";

/** Result shape for the actions the admin UI reports on. */
export type AdminResult = { ok: boolean; error?: string };

const DAY_MS = 24 * 60 * 60 * 1000;

export async function setUserPlan(userId: string, plan: "FREE" | "PRO") {
  await requireAdmin();
  // Dropping to Free clears any pass date too, or the expiry job would find a
  // Free user with a future proUntil and the two would disagree about why.
  await prisma.user.update({
    where: { id: userId },
    data: { plan, ...(plan === "FREE" ? { proUntil: null } : {}) },
  });
  revalidatePath("/admin/users");
}

export async function setUserRole(userId: string, role: "USER" | "ADMIN") {
  const admin = await requireAdmin();
  // An admin must not be able to strip their own access and lock themselves out.
  if (admin.id === userId && role !== "ADMIN") return;
  await prisma.user.update({ where: { id: userId }, data: { role } });
  revalidatePath("/admin/users");
}

/**
 * Grants or extends a Premium pass. Extends an unexpired pass rather than
 * replacing it — a manual top-up must never take time away from someone who
 * already paid.
 */
export async function grantProPass(userId: string, days: number): Promise<AdminResult> {
  await requireAdmin();
  if (!Number.isFinite(days) || days <= 0 || days > 3650) {
    return { ok: false, error: "That is not a sensible number of days." };
  }
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { proUntil: true } });
  if (!user) return { ok: false, error: "That user no longer exists." };

  const now = new Date();
  const base = user.proUntil && user.proUntil > now ? user.proUntil : now;
  const proUntil = new Date(base.getTime() + days * DAY_MS);

  await prisma.user.update({ where: { id: userId }, data: { plan: "PRO", proUntil } });
  revalidatePath("/admin/users");
  return { ok: true };
}

/** Ends a pass now: back to Free. */
export async function endProPass(userId: string): Promise<AdminResult> {
  await requireAdmin();
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true } });
  if (!user) return { ok: false, error: "That user no longer exists." };
  await prisma.user.update({ where: { id: userId }, data: { proUntil: null, plan: "FREE" } });
  revalidatePath("/admin/users");
  return { ok: true };
}

/**
 * Deletes an account and everything hanging off it — invitations, RSVPs and
 * payment records cascade. There is no undo, so the UI confirms first.
 */
export async function deleteUser(userId: string): Promise<AdminResult> {
  const admin = await requireAdmin();
  if (admin.id === userId) return { ok: false, error: "You cannot delete your own account here." };
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true } });
  if (!user) return { ok: false, error: "That user no longer exists." };
  // Their invitations cascade with the account; collect the uploads first.
  const cards = await prisma.card.findMany({ where: { userId }, select: { data: true } });
  await prisma.user.delete({ where: { id: userId } });
  await releaseMedia([...new Set(cards.flatMap((c) => mediaPathsIn(c.data)))]);
  revalidatePath("/admin/users");
  return { ok: true };
}

/** Removes an invitation (and its RSVPs). For abuse or a host's request. */
export async function adminDeleteCard(cardId: string): Promise<AdminResult> {
  await requireAdmin();
  const card = await prisma.card.findUnique({ where: { id: cardId }, select: { id: true, data: true } });
  if (!card) return { ok: false, error: "That invitation no longer exists." };
  await prisma.card.delete({ where: { id: cardId } });
  await releaseMedia(mediaPathsIn(card.data));
  revalidatePath("/admin/invitations");
  return { ok: true };
}
