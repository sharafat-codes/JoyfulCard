import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/dal";
import { isPro } from "@/lib/plans";
import { storeMedia } from "@/lib/card-media";
import { isAllowedMedia, extFor, type MediaKind } from "@/lib/card-media-shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Receives one photo or one audio file for an invitation website and stores
 * it on disk. Multipart form: `file` + `kind` ("image" | "audio"). Photos are
 * already downscaled in the browser (modules/cards/media-client.ts), so the
 * size limits here are a ceiling for a pathological upload.
 *
 * Premium-only on purpose: the invitation website is the paid tier, and the
 * disk must not become a free file host.
 */
export async function POST(req: Request) {
  const user = await getCurrentUser().catch(() => null);
  if (!user) return NextResponse.json({ error: "Please sign in to upload." }, { status: 401 });
  if (!isPro((user as { plan?: string }).plan ?? "FREE")) {
    return NextResponse.json({ error: "Photo and music uploads are part of Premium." }, { status: 403 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid upload." }, { status: 400 });
  }
  const kindRaw = form.get("kind");
  const file = form.get("file");
  const kind: MediaKind | null = kindRaw === "audio" ? "audio" : kindRaw === "image" ? "image" : null;
  if (!kind || !(file instanceof File) || !isAllowedMedia(kind, file.type, file.size)) {
    return NextResponse.json(
      { error: kind === "audio" ? "Use an MP3 or M4A under 10 MB." : "Use a JPG, PNG or WebP under 6 MB." },
      { status: 400 },
    );
  }

  // Month-prefixed so old files can be swept by age; the uuid keeps a guessed
  // URL from landing on someone's photo.
  const ym = new Date().toISOString().slice(0, 7).replace("-", "");
  const rel = `${kind}/${ym}/${crypto.randomUUID()}.${extFor(file.type)}`;

  try {
    const url = await storeMedia(rel, new Uint8Array(await file.arrayBuffer()));
    return NextResponse.json({ path: rel, url });
  } catch {
    return NextResponse.json({ error: "Could not save the upload. Please try again." }, { status: 500 });
  }
}
