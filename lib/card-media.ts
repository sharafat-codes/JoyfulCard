import "server-only";

import { mkdir, writeFile, unlink, stat } from "node:fs/promises";
import path from "node:path";

import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site";

// Invitation media (gallery photos, a custom MP3) lives on local disk and is
// served by app/media/[...path]/route.ts. No object storage account to set up:
// the host's disk is the store. UPLOAD_DIR should point somewhere that survives
// a redeploy (outside the checkout); it defaults to ./uploads for development.

const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR?.trim() || "uploads");

/** Rejects anything that could escape the upload directory. */
export function safeMediaPath(rel: string): string | null {
  if (!/^[a-z]+\/\d{6}\/[0-9a-f-]{36}\.[a-z0-9]{2,4}$/.test(rel)) return null;
  const abs = path.resolve(UPLOAD_DIR, rel);
  return abs.startsWith(UPLOAD_DIR + path.sep) ? abs : null;
}

/** Writes one media file and returns its public URL. */
export async function storeMedia(rel: string, bytes: Uint8Array): Promise<string> {
  const abs = safeMediaPath(rel);
  if (!abs) throw new Error("Bad media path.");
  await mkdir(path.dirname(abs), { recursive: true });
  await writeFile(abs, bytes);
  return mediaPublicUrl(rel);
}

export function mediaPublicUrl(rel: string): string {
  return `${SITE_URL}/media/${rel}`;
}

export async function mediaFile(rel: string): Promise<{ abs: string; size: number } | null> {
  const abs = safeMediaPath(rel);
  if (!abs) return null;
  try {
    const s = await stat(abs);
    return s.isFile() ? { abs, size: s.size } : null;
  } catch {
    return null;
  }
}

/** Best-effort delete, for a removed photo. */
export async function removeMedia(rels: string[]): Promise<void> {
  for (const rel of rels) {
    const abs = safeMediaPath(rel);
    if (abs) await unlink(abs).catch(() => {});
  }
}

/**
 * Every upload a card refers to, as storage paths ("image/202611/<uuid>.jpg").
 * Scans the stored JSON rather than naming fields, so the card photo, story
 * photo, gallery and music are all found, and a new media field is too.
 */
export function mediaPathsIn(cardJson: string): string[] {
  const out = new Set<string>();
  for (const m of cardJson.matchAll(/\/media\/([a-z]+\/\d{6}\/[0-9a-f-]{36}\.[a-z0-9]{2,4})/g)) {
    if (safeMediaPath(m[1])) out.add(m[1]);
  }
  return [...out];
}

/**
 * Deletes uploads that no saved card refers to any more. Call it AFTER the
 * card row has been deleted or rewritten, so that card no longer counts.
 * A file still referenced by another card (a copy, an older save) is kept.
 * Best-effort: a failure here must never fail the delete the host asked for.
 */
export async function releaseMedia(rels: string[]): Promise<void> {
  for (const rel of rels) {
    try {
      const stillUsed = await prisma.card.findFirst({ where: { data: { contains: rel } }, select: { id: true } });
      if (!stillUsed) await removeMedia([rel]);
    } catch {
      /* leave the file; a missed delete is better than a broken invitation */
    }
  }
}
