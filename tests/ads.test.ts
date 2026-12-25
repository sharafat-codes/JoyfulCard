import assert from "node:assert/strict";
import { test } from "node:test";

import { adsAllowed } from "@/lib/ads";

test("ads may load on pages that are mainly something to read", () => {
  for (const p of ["/", "/guides/whatsapp-invitation", "/guides/whatsapp-invitation/", "/wedding-invitation-website", "/nikah-invitation", "/mehndi-invitation", "/walima-invitation", "/baraat-invitation", "/dholki-invitation"]) {
    assert.equal(adsAllowed(p), true, p);
  }
});

test("ads never load on invitations, the editor, designs, legal pages, accounts, sign-in or checkout", () => {
  for (const p of ["/c/abc123", "/card/wedding", "/create", "/create/wedding", "/create/birthday", "/designs", "/designs/nikah", "/about", "/contact", "/privacy", "/terms", "/refunds", "/dashboard", "/dashboard/cards", "/admin", "/login", "/signup", "/forgot-password", "/reset-password", "/pricing", "/preview", "/unsubscribe", "/guides", "/nope", "", null, undefined]) {
    assert.equal(adsAllowed(p), false, String(p));
  }
});
