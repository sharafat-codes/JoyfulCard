import assert from "node:assert/strict";
import { test } from "node:test";

import { analyticsBootstrap, GA_MEASUREMENT_ID, INLINE_SANITIZER, INVITATION_TITLE, sanitizeReferrer, sanitizeUrl } from "@/lib/analytics";

const O = "https://invitifycard.com";

test("a /c/ invitation never reveals its code, and gets a generic title", () => {
  assert.deepEqual(sanitizeUrl(`${O}/c/Ab3xYz9`), { location: `${O}/c/`, title: INVITATION_TITLE });
  assert.deepEqual(sanitizeUrl(`${O}/c/Ab3xYz9?utm_source=whatsapp#rsvp`), { location: `${O}/c/`, title: INVITATION_TITLE });
});

test("a /card/ link keeps the occasion but drops the encoded invitation", () => {
  const out = sanitizeUrl(`${O}/card/wedding?d=eyJ0byI6IkFpc2hhICYgQmlsYWwiLCJwaG9uZSI6IjAzMDAifQ`);
  assert.deepEqual(out, { location: `${O}/card/wedding`, title: INVITATION_TITLE });
});

test("account tokens never reach GA", () => {
  assert.equal(sanitizeUrl(`${O}/reset-password?token=secret123`).location, `${O}/reset-password`);
  assert.equal(sanitizeUrl(`${O}/unsubscribe?t=abc&email=a@b.com`).location, `${O}/unsubscribe`);
});

test("campaign parameters survive; others are dropped; hash is dropped", () => {
  const out = sanitizeUrl(`${O}/designs/nikah?utm_source=chatgpt.com&utm_medium=referral&foo=bar#top`);
  assert.equal(out.location, `${O}/designs/nikah?utm_source=chatgpt.com&utm_medium=referral`);
  assert.equal(out.title, undefined, "ordinary pages keep their real title");
});

test("referrers: our invitations are sanitized, other sites keep only origin + path", () => {
  assert.equal(sanitizeReferrer(`${O}/c/Ab3xYz9`, O), `${O}/c/`);
  assert.equal(sanitizeReferrer("https://chatgpt.com/c/123?model=x", O), "https://chatgpt.com/c/123");
  assert.equal(sanitizeReferrer("", O), undefined);
  assert.equal(sanitizeReferrer("not a url", O), undefined);
});

test("bootstrap sets consent defaults before configuring GA, with automatic page views off", () => {
  const js = analyticsBootstrap();
  const consent = js.indexOf("gtag('consent','default'");
  const config = js.indexOf(`gtag('config','${GA_MEASUREMENT_ID}',Object.assign({send_page_view:false},__gs))`);
  assert.ok(consent >= 0 && config > consent, "consent default comes first");
  assert.ok(js.includes("analytics_storage:'denied'") && js.includes('"GB"') && js.includes('"CH"'));
});

const SAMPLES = [
  `${O}/c/Ab3xYz9`, `${O}/c`, `${O}/card/wedding?d=eyJ0byI6IkEifQ`, `${O}/card`, `${O}/reset-password?token=SECRET`,
  `${O}/designs/nikah?utm_source=chatgpt.com&foo=bar`, `${O}/`, `${O}/guides/x#faq`, `${O}/create/wedding`, `${O}/cards`, "not a url",
];

test("the inline (pre-React) sanitizer agrees with sanitizeUrl on every sample", () => {
  const inline = new Function(`return ${INLINE_SANITIZER}`)() as (h: string) => { l: string; t?: string };
  for (const href of SAMPLES) {
    const a = sanitizeUrl(href);
    const b = inline(href);
    assert.equal(b.l, a.location, href);
    assert.equal(b.t, a.title, href);
  }
});

test("the bootstrap puts sanitized values in config before any event, with page views off", () => {
  const dataLayer: unknown[][] = [];
  const run = new Function("window", "dataLayer", "location", "document", analyticsBootstrap("G-TEST"));
  run({ dataLayer }, dataLayer, { href: `${O}/c/Ab3xYz9?utm_source=whatsapp`, origin: O }, { referrer: `${O}/card/wedding?d=eyJ` });
  const calls = dataLayer.map((a) => Array.from(a as ArrayLike<unknown>));
  const config = calls.find((c) => c[0] === "config")!;
  assert.equal(config[1], "G-TEST");
  assert.deepEqual(config[2], { send_page_view: false, page_location: `${O}/c/`, page_referrer: `${O}/card/wedding`, page_title: INVITATION_TITLE });
  const dump = JSON.stringify(calls);
  assert.ok(!dump.includes("Ab3xYz9") && !dump.includes("eyJ"), "no code or card data anywhere");
});
