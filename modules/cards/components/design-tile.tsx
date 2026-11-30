"use client";

import * as React from "react";

import { CardStage } from "@/modules/cards/components/card-stage";
import type { CardData } from "@/modules/cards/types";

// The templates size their type with container units, tuned for a phone
// screen. A 170px gallery tile is far narrower than any phone, so the stage is
// laid out at phone width and scaled down to fit — the preview then looks
// exactly like the real card, only smaller.
const STAGE_W = 360;
const STAGE_H = 640;

/**
 * A live, animated preview of a card in a phone-shaped tile. The stage is
 * mounted only while the tile is on (or near) the screen, and unmounted again
 * once it scrolls away, leaving the static poster: thirty animated designs at
 * once would stall a mid-range phone, and a long gallery would otherwise end
 * up running every design it had scrolled past.
 */
export function DesignTile({ card, className, poster, alt, priority = false }: { card: CardData; className?: string; poster?: string; alt?: string; /** Above the fold: load the poster now, at high priority (it is the LCP image). */ priority?: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [live, setLive] = React.useState(false);
  const [scale, setScale] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / STAGE_W));
    ro.observe(el);

    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => setLive(entries[entries.length - 1].isIntersecting),
        { rootMargin: "200px" },
      );
      io.observe(el);
    } else {
      // No IntersectionObserver (very old browsers): just play.
      requestAnimationFrame(() => setLive(true));
    }
    return () => {
      ro.disconnect();
      io?.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-muted ${className ?? ""}`}>
      {/* A real image under the live stage: what search engines index, and what
          shows while the stage mounts. The stage covers it once it plays. */}
      {poster && (
        // eslint-disable-next-line @next/next/no-img-element -- static file, sized by the tile
        <img
          src={poster}
          alt={alt ?? ""}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          width={540}
          height={960}
          className="absolute inset-0 size-full object-cover"
        />
      )}
      {live && scale > 0 && (
        <div
          className="pointer-events-none absolute left-0 top-0"
          style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})`, transformOrigin: "top left" }}
        >
          <CardStage data={card} cta={false} interactive={false} sound={false} />
        </div>
      )}
    </div>
  );
}
