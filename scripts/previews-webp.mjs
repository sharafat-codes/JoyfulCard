// Writes a WebP next to every design preview JPG in public/previews that
// lacks one (or is older than its JPG). Pages serve the WebP through
// <picture> and keep the JPG as the fallback and for link previews.
// Needs ffmpeg on PATH; run after capturing new previews:
//   node scripts/previews-webp.mjs
import { execFileSync } from "node:child_process";
import { readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve("public/previews");
let made = 0;
for (const occ of readdirSync(root)) {
  const dir = path.join(root, occ);
  if (!statSync(dir).isDirectory()) continue;
  for (const f of readdirSync(dir)) {
    if (!f.endsWith(".jpg")) continue;
    const jpg = path.join(dir, f);
    const webp = jpg.replace(/\.jpg$/, ".webp");
    if (existsSync(webp) && statSync(webp).mtimeMs >= statSync(jpg).mtimeMs) continue;
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", jpg, "-c:v", "libwebp", "-quality", "78", "-compression_level", "6", webp]);
    made++;
  }
}
console.log(`[previews-webp] wrote ${made} WebP file(s)`);
