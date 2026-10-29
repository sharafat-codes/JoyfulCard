import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";

// Public, indexable pages only. Invitations themselves (/c, /card) are
// personal and noindex; the host area, admin and auth pages are excluded.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority,
  });
  return [
    page("/", 1),
    page("/designs", 0.9),
    page("/create", 0.9),
    ...FEATURED_OCCASIONS.map((o) => page(`/create/${o.id}`, 0.8)),
    page("/pricing", 0.6),
    page("/contact", 0.4),
    page("/privacy", 0.2),
    page("/terms", 0.2),
    page("/refunds", 0.2),
  ];
}
