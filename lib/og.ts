import { SITE_URL } from "@/lib/site";

/** URL of a branded Open Graph image for a page (rendered by app/og/route.tsx). */
export function ogImageUrl(p: { eyebrow?: string; title: string; subtitle?: string }): string {
  const q = new URLSearchParams();
  if (p.eyebrow) q.set("eyebrow", p.eyebrow);
  q.set("title", p.title);
  if (p.subtitle) q.set("subtitle", p.subtitle);
  return `${SITE_URL}/og?${q.toString()}`;
}
