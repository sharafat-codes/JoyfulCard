import type { Occasion } from "@/modules/cards/types";

/**
 * Amazon Associates links for the "Event essentials & gift registry" section.
 * Paste SiteStripe links (amazon.com/... with your tag, or link.amazon/... / amzn.to/...) into
 * `url`. An item with an empty or non-Amazon url is not shown, and the section
 * and footer disclosure only appear once at least one link is live — so a
 * placeholder never reaches visitors.
 *
 * Associates rules this file and the UI keep to: no prices, discounts or star
 * ratings (they go stale and Amazon forbids hard-coding them), links open in a
 * new tab with rel="nofollow sponsored", the disclosure is shown next to the
 * links and in the footer, and these links are never put into the WhatsApp
 * share text or the image/PDF/video downloads.
 */
export const AMAZON_ASSOCIATE_DISCLOSURE = "As an Amazon Associate I earn from qualifying purchases.";

export type EssentialCategory = "registry" | "guest-book" | "decor" | "stationery" | "favors";

export type EventEssential = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  ctaText: string;
  category: EssentialCategory;
  /** Amazon SiteStripe link. Empty = hidden. */
  url: string;
  /**
   * Our own artwork for the card (never a copied Amazon product photo). It must
   * look like the linked product; `imageNote` says what the picture shows that
   * the product does not include.
   */
  image?: string;
  imageNote?: string;
};

export const EVENT_ESSENTIALS: readonly EventEssential[] = [
  {
    id: "amazon-wedding-registry",
    title: "Create a Free Amazon Wedding Registry",
    subtitle: "One gift list for everything you need, shared with guests as a link. Add items from anywhere on Amazon.",
    badge: "Free Gift List",
    ctaText: "Create Registry",
    category: "registry",
    url: "https://link.amazon/B0bkY0Nus", // SiteStripe short link to amazon.com/wedding (tracking ID invitify-20)
  },
  {
    id: "guest-book",
    title: "Linen Wedding Guest Book",
    subtitle: "A linen hardcover with 144 blank pages for guests' messages, to keep after the day.",
    badge: "Reception Must-Have",
    ctaText: "View on Amazon",
    category: "guest-book",
    image: "/affiliate/guest-book.webp",
    // Kunitsa Co. "Wedding Guest Book - Blank Sign in Book, Oat Linen Cover" (Amazon's Choice, 4.8★, 307 ratings, 2026-12-01).
    // Lamare photo guest book rejected: SiteStripe flagged it "Frequently Returned Item".
    url: "https://link.amazon/B0bPSyzOV",
  },
  {
    id: "welcome-sign",
    title: "Custom Acrylic Wedding Welcome Sign",
    subtitle: "A 16 × 24 in. greenery sign printed on acrylic with your names and date, for the entrance.",
    badge: "Venue Decor",
    ctaText: "View on Amazon",
    category: "decor",
    image: "/affiliate/welcome-sign.webp",
    imageNote: "Easel shown for display.",
    // Andaz Press "Custom Large Wedding Acrylic Signs, 16 x 24 Inches, Happily Ever After" (4.7★, 577 ratings, 2026-12-01)
    url: "https://link.amazon/B0gp6aaXq",
  },
  {
    id: "thank-you-cards",
    title: "Gold Foil Thank-You Cards & Envelopes (Bulk)",
    subtitle: "100 Hallmark cards in gold foil script, with envelopes, for the notes after the day.",
    badge: "Post-Event",
    ctaText: "View on Amazon",
    category: "stationery",
    image: "/affiliate/thank-you-cards.webp",
    // Hallmark "Bulk Thank You Cards with Envelopes, 100-Pack (Gold Foil Script)" (Overall Pick, 4.8★, 1.6K ratings, 2026-12-01)
    url: "https://link.amazon/B0aw6cALj",
  },
  {
    id: "favor-boxes",
    title: "Bridal & Mehndi Party Favor Boxes",
    subtitle: "100 small gold boxes with ribbons, sized for sweets, mithai or a keepsake for each guest.",
    badge: "Guest Favors",
    ctaText: "View on Amazon",
    category: "favors",
    image: "/affiliate/favor-boxes.webp",
    // COTOPHER "100pcs Small Gift Boxes, 2x2 in Paper Gift Boxes with Ribbons", gold (4.6★, 3.4K ratings, 1% Health & Household, 2026-12-01).
    // Rejected: "100 Pack Favor Boxes 2x2x2 Gold" (Frequently Returned Item).
    url: "https://link.amazon/B02GTDG8R",
  },
];

/** Occasions whose hosts are planning a wedding, where these items make sense. */
export const ESSENTIALS_OCCASIONS: readonly Occasion[] = ["wedding", "engagement", "save-the-date"];

/** The rel every affiliate link must carry. */
export const AFFILIATE_REL = "nofollow sponsored noopener noreferrer";

/** True for an https link to an Amazon storefront or Amazon's short links (amzn.to, link.amazon). */
export function isAffiliateUrl(url: string): boolean {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return false;
  }
  if (u.protocol !== "https:") return false;
  const h = u.hostname.toLowerCase();
  return h === "amzn.to" || h === "link.amazon" || /^(www\.)?amazon\.(com|co\.uk|ca|com\.au|in|ae|sa|de)$/.test(h);
}

/** Items with a real link, in display order. */
export function liveEssentials(items: readonly EventEssential[] = EVENT_ESSENTIALS): EventEssential[] {
  return items.filter((i) => isAffiliateUrl(i.url));
}

/** Whether any affiliate link is live — drives the footer disclosure. */
export const AFFILIATE_LINKS_LIVE = liveEssentials().length > 0;
