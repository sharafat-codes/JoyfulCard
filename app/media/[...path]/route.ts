import { createReadStream } from "node:fs";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";

import { mediaFile } from "@/lib/card-media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
};

// Serves uploaded invitation media. File names are random UUIDs that never
// change, so they can be cached for a year.
export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  const rel = path.join("/");
  const found = await mediaFile(rel);
  if (!found) return new NextResponse("Not found", { status: 404 });

  const ext = rel.slice(rel.lastIndexOf(".") + 1);
  const body = Readable.toWeb(createReadStream(found.abs)) as ReadableStream;
  return new NextResponse(body, {
    headers: {
      "content-type": TYPES[ext] ?? "application/octet-stream",
      "content-length": String(found.size),
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
}
