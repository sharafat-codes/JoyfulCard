import assert from "node:assert/strict";
import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { DESIGNS, previewImage } from "@/modules/marketing/designs";

const pub = path.resolve("public");

test("every design has a preview JPG and WebP for each of its occasions", () => {
  const missing: string[] = [];
  for (const d of DESIGNS) {
    for (const o of d.occasions) {
      const jpg = path.join(pub, previewImage(d.id, o));
      if (!existsSync(jpg)) missing.push(jpg);
      if (!existsSync(jpg.replace(/\.jpg$/, ".webp"))) missing.push(jpg.replace(/\.jpg$/, ".webp"));
    }
  }
  assert.deepEqual(missing, [], "run the preview capture, then node scripts/previews-webp.mjs");
});

test("no preview JPG is without its WebP (PreviewImg would show a broken image)", () => {
  const root = path.join(pub, "previews");
  const orphans: string[] = [];
  for (const occ of readdirSync(root)) {
    const dir = path.join(root, occ);
    if (!statSync(dir).isDirectory()) continue;
    for (const f of readdirSync(dir)) if (f.endsWith(".jpg") && !existsSync(path.join(dir, f.replace(/\.jpg$/, ".webp")))) orphans.push(`${occ}/${f}`);
  }
  assert.deepEqual(orphans, [], "run node scripts/previews-webp.mjs");
});
