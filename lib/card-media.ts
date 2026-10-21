import "server-only";

import { mkdir, writeFile, unlink, stat } from "node:fs/promises";
import path from "node:path";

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
