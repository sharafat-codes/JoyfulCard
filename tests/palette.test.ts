import assert from "node:assert/strict";
import { test } from "node:test";

import { textOn } from "@/modules/cards/palette";

test("deep accents of the light templates get white text", () => {
  for (const c of ["#0b5d4b", "#1f3f8f", "#b3362a", "#5f7a55", "#6b5aa3", "#9c4531"]) assert.equal(textOn(c), "#ffffff", c);
});

test("light accents of the dark templates keep near-black text", () => {
  for (const c of ["#e7c873", "#fde68a", "#fecdd3", "#f4f1ea", "#38bdf8", "#fff"]) assert.equal(textOn(c), "#171717", c);
});

test("anything that is not a hex colour falls back to near-black", () => {
  for (const c of ["", "red", "rgb(0,0,0)", "#12345"]) assert.equal(textOn(c), "#171717", c);
});
