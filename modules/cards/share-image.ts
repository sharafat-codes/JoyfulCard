"use client";

import { captureCard } from "@/modules/cards/capture";
import { displayLink, eventLine, isShortLink } from "@/modules/cards/share-image-text";
import type { CardData } from "@/modules/cards/types";

// The invitation as one picture for WhatsApp: the real card on top, and a
// strip under it with a QR code, the short link, and the date and venue.
//
// Why the link is printed on the picture: many guests will not tap a link
// from a number they do not know, and WhatsApp often drops the caption when a
// file is attached. The picture is what gets looked at and forwarded, so it
// has to carry the way back to the full invitation (map, calendar, RSVP) by
// itself. The strip also keeps the essentials readable when nobody opens the
// link at all.

const W = 1080;
const STRIP_H = 236;
const PAD = 48;
const QR = 148;
const PAPER = "#FFFDF8";
const INK = "#1F1A17";
const MUTED = "#6F665E";
const ACCENT = "#C2334D";
const FALLBACK = "system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";

export type ShareImageInput = {
  data: CardData;
  /** The invitation's link. Short (/c/<code>) links get a QR code. */
  url: string;
  /** Adds the "Made free with …" credit; off for Premium cards without a watermark. */
  credit?: string;
};

function bodyFont(): string {
  const family = getComputedStyle(document.body).fontFamily;
  return family ? `${family}, ${FALLBACK}` : FALLBACK;
}

function ellipsize(ctx: CanvasRenderingContext2D, text: string, maxW: number): string {
  if (ctx.measureText(text).width <= maxW) return text;
  let s = text;
  while (s.length > 1 && ctx.measureText(`${s}…`).width > maxW) s = s.slice(0, -1);
  return `${s.trimEnd()}…`;
}

/** Shrinks the font until the text fits, down to `min`; then ellipsizes. */
function fitText(ctx: CanvasRenderingContext2D, text: string, maxW: number, weight: number, size: number, min: number, font: string): string {
  let px = size;
  ctx.font = `${weight} ${px}px ${font}`;
  while (px > min && ctx.measureText(text).width > maxW) {
    px -= 1;
    ctx.font = `${weight} ${px}px ${font}`;
  }
  return ellipsize(ctx, text, maxW);
}

async function qrCanvas(url: string, size: number): Promise<HTMLCanvasElement> {
  const QRCode = (await import("qrcode")).default;
  const c = document.createElement("canvas");
  // Level M survives WhatsApp's JPEG recompression; a 2-module quiet zone is
  // enough because the code sits on its own white tile.
  await QRCode.toCanvas(c, url, { width: size, margin: 2, errorCorrectionLevel: "M", color: { dark: INK, light: "#FFFFFF" } });
  return c;
}

/** The card with the link strip under it, 1080px wide. */
export async function buildShareImage({ data, url, credit }: ShareImageInput): Promise<HTMLCanvasElement> {
  const card = await captureCard(data);
  const cardH = Math.round((card.height / card.width) * W);

  const out = document.createElement("canvas");
  out.width = W;
  out.height = cardH + STRIP_H;
  const ctx = out.getContext("2d");
  if (!ctx) throw new Error("Could not draw the image.");

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, out.width, out.height);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(card, 0, 0, W, cardH);

  // A hairline, so a light card does not run into the strip.
  ctx.fillStyle = "rgba(31,26,23,0.10)";
  ctx.fillRect(0, cardH, W, 2);

  const font = bodyFont();
  const short = isShortLink(url);
  const top = cardH;
  let textX = PAD;

  if (short) {
    const qy = top + (STRIP_H - QR) / 2;
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.roundRect(PAD - 8, qy - 8, QR + 16, QR + 16, 16);
    ctx.fill();
    ctx.strokeStyle = "rgba(31,26,23,0.12)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.drawImage(await qrCanvas(url, QR * 2), PAD, qy, QR, QR);
    textX = PAD + QR + 40;
  }

  const maxW = W - PAD - textX;
  const when = eventLine(data.event);
  const lines: { text: string; weight: number; size: number; min: number; color: string; gap: number; spacing?: number; font?: string }[] = [];
  lines.push({ text: short ? "OPEN THE FULL INVITATION" : "YOU ARE INVITED", weight: 700, size: 20, min: 16, color: ACCENT, gap: 14, spacing: 3 });
  // The link is drawn in a system font on purpose. Inter swaps an "x" between
  // digits for a multiplication sign ("3x9" becomes "3×9"), and a guest who
  // types what they see would get the wrong address.
  if (short) lines.push({ text: displayLink(url), weight: 700, size: 38, min: 26, color: INK, gap: 14, font: FALLBACK });
  if (when) lines.push({ text: when, weight: 500, size: 26, min: 20, color: INK, gap: 12 });
  lines.push({
    text: short ? "Scan or type the link for the map, calendar and RSVP" : "Ask the host for the invitation link",
    weight: 400,
    size: 22,
    min: 18,
    color: MUTED,
    gap: 10,
  });
  if (credit) lines.push({ text: credit, weight: 500, size: 20, min: 16, color: MUTED, gap: 0 });

  const blockH = lines.reduce((h, l, i) => h + l.size + (i < lines.length - 1 ? l.gap : 0), 0);
  let y = top + (STRIP_H - blockH) / 2;
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  for (const l of lines) {
    if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${l.spacing ?? 0}px`;
    const text = fitText(ctx, l.text, maxW, l.weight, l.size, l.min, l.font ?? font);
    ctx.fillStyle = l.color;
    ctx.fillText(text, textX, y);
    y += l.size + l.gap;
  }
  if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";

  return out;
}

/**
 * JPEG, not PNG: WhatsApp recompresses every picture to JPEG anyway, and a
 * photographic card is several megabytes as a PNG, which is slow to share on
 * mobile data. Quality 0.92 keeps the lettering and the QR code crisp.
 */
export async function buildShareImageBlob(input: ShareImageInput): Promise<Blob> {
  const canvas = await buildShareImage(input);
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob((b) => res(b), "image/jpeg", 0.92));
  if (!blob) throw new Error("Could not encode the image.");
  return blob;
}
