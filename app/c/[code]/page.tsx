import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";

import { prisma } from "@/lib/prisma";
import { normalizeCard, OCCASIONS, hasSite } from "@/modules/cards/types";
import { ogImageUrl } from "@/lib/og";
import { CardStage } from "@/modules/cards/components/card-stage";
import { CardOpenPing } from "@/modules/cards/components/card-open-ping";
import { InvitationPanel } from "@/modules/cards/components/invitation-panel";
import { CardSite } from "@/modules/cards/components/card-site";
import { SITE_URL } from "@/lib/site";
import { eyebrowFor } from "@/modules/cards/i18n";

// Per-visitor render — never cache. The open is counted client-side (see
// CardOpenPing) so link-preview crawlers don't inflate the count.
export const dynamic = "force-dynamic";

type Params = Promise<{ code: string }>;

// Cached per request: metadata and the page both need the card.
const load = cache(async (code: string) => {
  const row = await prisma.card.findUnique({ where: { shortCode: code } });
  if (!row) return null;
  try {
    return { card: normalizeCard(JSON.parse(row.data)) };
  } catch {
    return null;
  }
});

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { code } = await params;
  const found = await load(code);
  // A missing or deleted invitation is a real 404, not a 200 "not found"
  // page: guests get the branded 404 and search engines drop the URL.
  if (!found) notFound();
  const { card } = found;
  const occ = OCCASIONS[card.occasion];
  const title = occ.title(card.to);
  const description = card.message.slice(0, 150);
  const image = ogImageUrl({
    eyebrow: eyebrowFor(card, occ.eyebrow),
    title: occ.title(card.to),
    subtitle: card.from ? `From ${card.from} — tap to open 🎉` : "Tap to open 🎉",
  });
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/c/${code}`,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Page({ params }: { params: Params }) {
  const { code } = await params;
  const found = await load(code);

  if (!found) notFound();

  // A plain card fills the viewport and never scrolls. A card with website
  // sections keeps the animation as a full-height opening, then scrolls into
  // them — the details modal is redundant there because the same information
  // is laid out inline.
  const site = hasSite(found.card);
  return (
    <main className="relative w-full">
      <section className="relative h-[100dvh] w-full overflow-hidden">
        <CardStage data={found.card} />
        {!site && <InvitationPanel card={found.card} code={code} />}
      </section>
      {site && (
        <div id="invitation">
          <CardSite card={found.card} code={code} />
        </div>
      )}
      <CardOpenPing code={code} />
    </main>
  );
}
