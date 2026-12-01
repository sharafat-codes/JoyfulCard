import type { Occasion } from "@/modules/cards/types";

/**
 * Amazon Associates links for the "Event essentials & gift registry" section.
 * Paste SiteStripe links (amazon.com/... with your tag, or amzn.to/...) into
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
};

export const EVENT_ESSENTIALS: readonly EventEssential[] = [
  {
    id: "amazon-wedding-registry",
    title: "Create a Free Amazon Wedding Registry",
    subtitle: "One gift list for everything you need, shared with guests as a link. Add items from anywhere on Amazon.",
    badge: "Free Gift List",
    ctaText: "Create Registry",
    category: "registry",
    url: "", // SiteStripe link to amazon.com/wedding
  },
  {
    id: "guest-book",
    title: "Polaroid / Keepsake Wedding Guest Book Set",
    subtitle: "Guests leave a photo and a few words, and you keep the book.",
    badge: "Reception Must-Have",
    ctaText: "View on Amazon",
    category: "guest-book",
    url: "",
  },
  {
    id: "welcome-sign",
    title: "Custom Acrylic Wedding Welcome Sign",
    subtitle: "Your names and date at the entrance, to match the invitation.",
    badge: "Venue Decor",
    ctaText: "View on Amazon",
    category: "decor",
    url: "",
  },
  {
    id: "thank-you-cards",
    title: "Gold Foil Thank-You Cards & Envelopes (Bulk)",
    subtitle: "For the notes after the day, in one box for every guest.",
    badge: "Post-Event",
    ctaText: "View on Amazon",
    category: "stationery",
    url: "",
  },
  {
    id: "favor-boxes",
    title: "Bridal & Mehndi Party Favor Boxes",
    subtitle: "Small boxes for mithai, henna cones or a keepsake for each guest.",
    badge: "Guest Favors",
    ctaText: "View on Amazon",
    category: "favors",
    url: "",
  },
];

/** Occasions whose hosts are planning a wedding, where these items make sense. */
export const ESSENTIALS_OCCASIONS: readonly Occasion[] = ["wedding", "engagement", "save-the-date"];

/** The rel every affiliate link must carry. */
export const AFFILIATE_REL = "nofollow sponsored noopener noreferrer";

/** True for an https link to an Amazon storefront or Amazon's short links. */
export function isAffiliateUrl(url: string): boolean {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return false;
  }
  if (u.protocol !== "https:") return false;
  const h = u.hostname.toLowerCase();
  return h === "amzn.to" || /^(www\.)?amazon\.(com|co\.uk|ca|com\.au|in|ae|sa|de)$/.test(h);
}

/** Items with a real link, in display order. */
export function liveEssentials(items: readonly EventEssential[] = EVENT_ESSENTIALS): EventEssential[] {
  return items.filter((i) => isAffiliateUrl(i.url));
}

/** Whether any affiliate link is live — drives the footer disclosure. */
export const AFFILIATE_LINKS_LIVE = liveEssentials().length > 0;
