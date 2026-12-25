/**
 * Every guide under /guides, newest first. The /guides index, the sitemap and
 * the footer read this list, so a new guide is one page file plus one entry.
 */
export type Guide = {
  slug: string;
  title: string;
  summary: string;
  /** YYYY-MM-DD, last real content change. */
  updated: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "iftar-party-ideas",
    title: "Iftar party ideas: how to host an iftar at home",
    summary: "How the evening runs, a menu that works, food amounts for 10, 20 or 50 guests, a place to pray, and decor.",
    updated: "2026-12-25",
  },
  {
    slug: "whatsapp-invitation",
    title: "How to send an invitation on WhatsApp",
    summary: "What guests see, groups or one by one, reminders, and messages to copy for weddings, birthdays and Eid.",
    updated: "2026-11-30",
  },
];
