import type { CardData } from "@/modules/cards/types";

// The words printed on the "Share as image" strip. Kept apart from the canvas
// code so they can be tested without a browser.

/** "invitifycard.com/c/ab12cd" — what a guest would type. */
export function displayLink(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
}

/**
 * A QR code and a typed link are only useful when the link is short. The
 * unsaved fallback link carries the whole card in its query string: far too
 * long to type, and too dense to scan at this size.
 */
export function isShortLink(url: string): boolean {
  return url.length > 0 && url.length <= 80;
}

/** "Sat, 14 Feb 2027 · 7:00 PM · Pearl Continental" from the event details, or "". */
export function eventLine(event: CardData["event"], locale = "en-GB"): string {
  if (!event) return "";
  const parts: string[] = [];
  if (event.date && /^\d{4}-\d{2}-\d{2}$/.test(event.date)) {
    const d = new Date(`${event.date}T00:00:00Z`);
    if (!Number.isNaN(d.getTime())) {
      parts.push(d.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }));
    }
  }
  if (event.time && /^\d{2}:\d{2}$/.test(event.time)) {
    const [h, m] = event.time.split(":").map(Number);
    const hour = h % 12 === 0 ? 12 : h % 12;
    parts.push(`${hour}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`);
  }
  const place = event.venue?.trim() || event.address?.trim();
  if (place) parts.push(place);
  return parts.join(" · ");
}
