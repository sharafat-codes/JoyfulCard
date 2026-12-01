import { test } from "node:test";
import assert from "node:assert/strict";

import {
  AFFILIATE_REL,
  AMAZON_ASSOCIATE_DISCLOSURE,
  EVENT_ESSENTIALS,
  isAffiliateUrl,
  liveEssentials,
} from "@/lib/affiliate-links";

test("disclosure is Amazon's exact wording", () => {
  assert.equal(AMAZON_ASSOCIATE_DISCLOSURE, "As an Amazon Associate I earn from qualifying purchases.");
});

test("only https Amazon links count as live", () => {
  for (const ok of ["https://amzn.to/3abcDEF", "https://link.amazon/B0hrOcODj", "https://www.amazon.com/wedding?tag=x-20", "https://amazon.co.uk/dp/B000?tag=x-21"]) {
    assert.ok(isAffiliateUrl(ok), ok);
  }
  for (const bad of ["", "#", "http://amzn.to/3abc", "https://amazon.com.evil.example/x", "https://example.com/amazon.com", "javascript:alert(1)", "https://link.amazon.evil.example/x"]) {
    assert.ok(!isAffiliateUrl(bad), bad);
  }
});

test("items without a real link are hidden", () => {
  const items = EVENT_ESSENTIALS.map((i, n) => ({ ...i, url: n === 1 ? "https://amzn.to/abc" : "" }));
  assert.deepEqual(liveEssentials(items).map((i) => i.id), [EVENT_ESSENTIALS[1].id]);
});

test("copy carries no prices, discounts or ratings", () => {
  for (const i of EVENT_ESSENTIALS) {
    const text = `${i.title} ${i.subtitle} ${i.badge} ${i.ctaText}`;
    assert.doesNotMatch(text, /[$€£₹]|\d+\s*%|\bstars?\b|★|\brated\b/i, i.id);
  }
});

test("affiliate links are marked sponsored and nofollow", () => {
  assert.deepEqual(AFFILIATE_REL.split(" ").sort(), ["noopener", "noreferrer", "nofollow", "sponsored"].sort());
});
