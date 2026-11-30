import { DesignTile } from "@/modules/cards/components/design-tile";
import type { CardData } from "@/modules/cards/types";
import { cn } from "@/lib/utils";

/**
 * A live card inside a phone bezel — the marketing version of the editor's
 * preview. The design plays for real, so what the visitor sees is what their
 * guests will get.
 */
export function PhoneFrame({ card, className, poster, alt, priority }: { card: CardData; className?: string; poster?: string; alt?: string; priority?: boolean }) {
  return (
    <div className={cn("relative aspect-[9/16] overflow-hidden rounded-[2.2rem] border-[6px] border-neutral-900 bg-neutral-900 shadow-2xl ring-1 ring-black/10", className)}>
      <div className="absolute left-1/2 top-1.5 z-30 h-1.5 w-14 -translate-x-1/2 rounded-full bg-white/25" />
      <DesignTile card={card} poster={poster} alt={alt} priority={priority} className="h-full rounded-[1.8rem]" />
    </div>
  );
}
