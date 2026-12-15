"use client";

import { PDFDocument } from "pdf-lib";

import { captureCard, EXPORT_SCALE } from "@/modules/cards/capture";
import type { CardData } from "@/modules/cards/types";

// A print-ready page: 5 × 7 in, the standard invitation card size print shops
// stock, with a 1/8 in bleed on every edge so a trimmed card has no white
// sliver. The card is laid out at the trimmed proportions and drawn to the
// full bleed box; the design's edges carry the extra.
const TRIM_W_IN = 5;
const TRIM_H_IN = 7;
const BLEED_IN = 0.125;
const PT = 72;

// Layout width matches the image export so type sizes agree between the two;
// the height follows the 5:7 trim.
const LAYOUT_W = 540;
const LAYOUT_H = Math.round((LAYOUT_W * TRIM_H_IN) / TRIM_W_IN);

/**
 * One-page PDF of the card at 5 × 7 in with bleed. Rendered from the real
 * template (same capture path as the image export), so every design works.
 */
export async function exportCardPdf(data: CardData): Promise<Blob> {
  const canvas = await captureCard(data, LAYOUT_W, LAYOUT_H);
  const png = await new Promise<Blob | null>((res) => canvas.toBlob((b) => res(b), "image/png"));
  if (!png) throw new Error("Could not encode the image.");

  const pdf = await PDFDocument.create();
  pdf.setTitle(`${data.to || "Card"} — invitation`);
  pdf.setProducer("InvitifyCard");
  pdf.setCreator("InvitifyCard");

  const pageW = (TRIM_W_IN + 2 * BLEED_IN) * PT;
  const pageH = (TRIM_H_IN + 2 * BLEED_IN) * PT;
  const page = pdf.addPage([pageW, pageH]);
  const image = await pdf.embedPng(await png.arrayBuffer());
  page.drawImage(image, { x: 0, y: 0, width: pageW, height: pageH });

  const bytes = await pdf.save();
  return new Blob([bytes as BlobPart], { type: "application/pdf" });
}

/** Pixel density of the embedded image, for the hint under the button. */
export const PDF_DPI = Math.round((LAYOUT_W * EXPORT_SCALE) / (TRIM_W_IN + 2 * BLEED_IN));
