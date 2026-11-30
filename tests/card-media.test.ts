// Run with `npm test`. The release tests use the database in DATABASE_URL and
// the UPLOAD_DIR folder; they skip themselves when no database is reachable.
import "dotenv/config";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { after, describe, test } from "node:test";

import { mediaPathsIn, releaseMedia } from "@/lib/card-media";
import { prisma } from "@/lib/prisma";

const dir = path.resolve(process.env.UPLOAD_DIR?.trim() || "uploads");
const url = (p: string) => `https://invitifycard.com/media/${p}`;
const upload = (kind: "image" | "audio", ext: string) => `${kind}/202611/${randomUUID()}.${ext}`;
const exists = (p: string) => stat(path.join(dir, p)).then(() => true, () => false);
async function put(p: string) {
  await mkdir(path.dirname(path.join(dir, p)), { recursive: true });
  await writeFile(path.join(dir, p), "x");
}

describe("mediaPathsIn", () => {
  test("finds the card photo, story photo, gallery and music, once each", () => {
    const [a, b, m] = [upload("image", "jpg"), upload("image", "webp"), upload("audio", "mp3")];
    const json = JSON.stringify({
      photoUrl: url(a),
      site: { story: { photoUrl: url(a) }, gallery: [url(b), url(b)], musicUrl: url(m) },
    });
    assert.deepEqual(mediaPathsIn(json).sort(), [a, b, m].sort());
  });

  test("ignores cards without uploads and paths that could escape the folder", () => {
    assert.deepEqual(mediaPathsIn(JSON.stringify({ message: "Join us" })), []);
    assert.deepEqual(mediaPathsIn(JSON.stringify({ photoUrl: "https://x.com/media/../../etc/passwd" })), []);
    assert.deepEqual(mediaPathsIn(JSON.stringify({ photoUrl: "https://x.com/media/image/2026/not-a-uuid.jpg" })), []);
  });
});

const dbUp = await prisma.$queryRaw`SELECT 1`.then(() => true, () => false);

describe("releaseMedia", { skip: dbUp ? false : "no database reachable" }, () => {
  after(() => prisma.$disconnect());

  test("keeps a file another card still uses and deletes the rest", async () => {
    const [shared, gone] = [upload("image", "jpg"), upload("audio", "mp3")];
    await put(shared);
    await put(gone);
    const other = await prisma.card.create({ data: { occasion: "wedding", data: JSON.stringify({ photoUrl: url(shared) }) } });
    try {
      await releaseMedia([shared, gone]);
      assert.equal(await exists(shared), true);
      assert.equal(await exists(gone), false);
    } finally {
      await prisma.card.delete({ where: { id: other.id } });
    }
    await releaseMedia([shared]);
    assert.equal(await exists(shared), false);
  });

  test("does not throw for a file that is already gone", async () => {
    await assert.doesNotReject(releaseMedia([upload("image", "jpg")]));
  });
});
