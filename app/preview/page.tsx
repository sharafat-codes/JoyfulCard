import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CardStage } from "@/modules/cards/components/card-stage";
import { DESIGNS, previewCard } from "@/modules/marketing/designs";
import { OCCASIONS, type Occasion } from "@/modules/cards/types";

/**
 * A design at exactly 360×640 with nothing else on the page. Used to capture
 * the static preview images in public/previews (see scripts in the repo's
 * sibling tooling); not for visitors, so it is noindex and kept out of the
 * sitemap and robots.
 */
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function PreviewPage({ searchParams }: { searchParams: Promise<{ template?: string; occasion?: string }> }) {
  const { template, occasion } = await searchParams;
  const d = DESIGNS.find((x) => x.id === template);
  const occ = occasion as Occasion;
  if (!d || !occ || !OCCASIONS[occ] || !d.occasions.includes(occ)) notFound();
  return (
    <div style={{ position: "relative", width: 360, height: 640, overflow: "hidden", background: "#000" }}>
      <CardStage data={previewCard(d, occ)} cta={false} interactive={false} sound={false} />
    </div>
  );
}
