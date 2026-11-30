import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { decodeCard } from "@/modules/cards/share";
import { OCCASIONS, hasSite } from "@/modules/cards/types";
import { ogImageUrl } from "@/lib/og";
import { CardStage } from "@/modules/cards/components/card-stage";
import { InvitationPanel } from "@/modules/cards/components/invitation-panel";
import { CardSite } from "@/modules/cards/components/card-site";
import { SITE_URL } from "@/lib/site";
import { eyebrowFor } from "@/modules/cards/i18n";

type SearchParams = Promise<{ d?: string }>;

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const { d } = await searchParams;
  // No card in the link: 404, rather than a page titled after a sample card.
  const card = decodeCard(d);
  if (!card) notFound();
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
    // Cards are personal and unique per link — keep them out of the index.
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      url: `${SITE_URL}/card/${card.occasion}${d ? `?d=${d}` : ""}`,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const { d } = await searchParams;
  const card = decodeCard(d);

  if (!card) notFound();

  const site = hasSite(card);
  return (
    <main className="relative w-full">
      <section className="relative h-[100dvh] w-full overflow-hidden">
        <CardStage data={card} />
        {!site && <InvitationPanel card={card} />}
      </section>
      {site && (
        <div id="invitation">
          <CardSite card={card} />
        </div>
      )}
    </main>
  );
}
