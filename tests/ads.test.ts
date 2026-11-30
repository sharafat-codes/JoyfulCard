import assert from "node:assert/strict";
import { test } from "node:test";

import { adsAllowed } from "@/lib/ads";

test("ads may load on public content pages", () => {
  for (const p of ["/", "/create", "/designs", "/designs/nikah", "/designs/", "/about", "/contact", "/privacy", "/terms", "/refunds", "/guides/whatsapp-invitation", "/wedding-invitation-website", "/nikah-invitation", "/mehndi-invitation"]) {
    assert.equal(adsAllowed(p), true, p);
  }
});

test("ads never load on invitations, the editor, accounts, sign-in or checkout", () => {
  for (const p of ["/c/abc123", "/card/wedding", "/create/wedding", "/create/birthday", "/dashboard", "/dashboard/cards", "/admin", "/login", "/signup", "/forgot-password", "/reset-password", "/pricing", "/preview", "/unsubscribe", "/designsx", "/nope", "", null, undefined]) {
    assert.equal(adsAllowed(p), false, String(p));
  }
});
