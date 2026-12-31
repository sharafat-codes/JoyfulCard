import assert from "node:assert/strict";
import { test } from "node:test";

import { displayLink, eventLine, isShortLink } from "@/modules/cards/share-image-text";

test("displayLink is what a guest would type", () => {
  assert.equal(displayLink("https://invitifycard.com/c/ab12cd"), "invitifycard.com/c/ab12cd");
  assert.equal(displayLink("https://www.invitifycard.com/c/ab12cd/"), "invitifycard.com/c/ab12cd");
});

test("only short links get a QR code and a typed link", () => {
  assert.equal(isShortLink("https://invitifycard.com/c/ab12cd"), true);
  assert.equal(isShortLink(`https://invitifycard.com/card/wedding?d=${"x".repeat(400)}`), false);
  assert.equal(isShortLink(""), false);
});

test("eventLine joins the date, time and place that are set", () => {
  assert.equal(eventLine({ date: "2027-02-14", time: "19:00", venue: "Pearl Continental" }), "Sun, 14 Feb 2027 \u00b7 7:00 PM \u00b7 Pearl Continental");
  assert.equal(eventLine({ time: "00:05" }), "12:05 AM");
  assert.equal(eventLine({ time: "12:30", address: "12 Mall Road" }), "12:30 PM \u00b7 12 Mall Road");
  assert.equal(eventLine({ date: "2027-02-14" }), "Sun, 14 Feb 2027");
  assert.equal(eventLine({ date: "not-a-date", venue: " " }), "");
  assert.equal(eventLine(undefined), "");
});
