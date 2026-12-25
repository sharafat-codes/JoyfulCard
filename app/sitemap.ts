import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";
import { DESIGNS } from "@/modules/marketing/designs";
import { GUIDES } from "@/modules/marketing/guides";

// Public, indexable pages only. Invitations themselves (/c, /card) are
// personal and noindex; the host area, admin and auth pages are excluded.
// Bump a date when that page's content changes. A sitemap that says "today"
// for every page on every request is one Google learns to ignore.
const DATES = {
  home: "2026-11-04",
  designs: "2026-11-04",
  occasions: "2026-11-04",
  pricing: "2026-11-04",
  contact: "2026-11-04",
  about: "2026-11-30",
  website: "2026-11-30",
  guides: "2026-11-30",
  privacy: "2026-12-01",
  legal: "2026-10-29",
} as const;

// Maker pages rewritten since DATES.occasions.
const OCCASION_DATES: Partial<Record<string, string>> = {
  "save-the-date": "2026-12-04",
  "baby-shower": "2026-12-04",
  graduation: "2026-12-04",
  iftar: "2026-12-04",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, date: string, changeFrequency: "weekly" | "monthly" = "weekly"): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(date),
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, DATES.home),
    page("/designs", 0.9, DATES.designs),
    page("/create", 0.9, DATES.occasions),
    ...FEATURED_OCCASIONS.map((o) => page(`/create/${o.id}`, 0.8, OCCASION_DATES[o.id] ?? DATES.occasions)),
    ...DESIGNS.map((d) => page(`/designs/${d.id}`, 0.7, "2026-11-07", "monthly")),
    page("/wedding-invitation-website", 0.8, DATES.website),
    page("/guides", 0.6, GUIDES[0].updated, "monthly"),
    ...GUIDES.map((g) => page(`/guides/${g.slug}`, 0.7, g.updated, "monthly")),
    page("/nikah-invitation", 0.8, DATES.guides),
    page("/mehndi-invitation", 0.8, DATES.guides),
    page("/walima-invitation", 0.8, "2026-12-04"),
    page("/baraat-invitation", 0.8, "2026-12-04"),
    page("/dholki-invitation", 0.8, "2026-12-04"),
    page("/pricing", 0.6, DATES.pricing, "monthly"),
    page("/about", 0.4, DATES.about, "monthly"),
    page("/contact", 0.4, DATES.contact, "monthly"),
    page("/privacy", 0.2, DATES.privacy, "monthly"),
    page("/terms", 0.2, DATES.legal, "monthly"),
    page("/refunds", 0.2, DATES.legal, "monthly"),
  ];
}
