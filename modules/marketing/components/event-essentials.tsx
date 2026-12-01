import { ArrowUpRightIcon, SignpostIcon, BookOpenIcon, GiftIcon, MailIcon, PackageIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  AFFILIATE_REL,
  AMAZON_ASSOCIATE_DISCLOSURE,
  liveEssentials,
  type EssentialCategory,
  type EventEssential,
} from "@/lib/affiliate-links";

const ICON: Record<EssentialCategory, typeof GiftIcon> = {
  registry: GiftIcon,
  "guest-book": BookOpenIcon,
  decor: SignpostIcon,
  stationery: MailIcon,
  favors: PackageIcon,
};

/**
 * Amazon affiliate picks for hosts planning a wedding: the registry as a
 * banner, then a grid of physical essentials. Renders nothing until at least
 * one link in lib/affiliate-links.ts is filled in. No prices or ratings, by
 * Associates rules; every link is rel="nofollow sponsored" in a new tab.
 */
export function EventEssentialsSection({ className, items }: { className?: string; items?: readonly EventEssential[] }) {
  const live = liveEssentials(items);
  if (live.length === 0) return null;
  const registry = live.find((i) => i.category === "registry");
  const rest = live.filter((i) => i !== registry);

  return (
    <section aria-labelledby="event-essentials" className={cn("w-full", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Planning the day</p>
      <h2 id="event-essentials" className="mt-2 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
        Event essentials &amp; gift registry
      </h2>
      <p className="mt-2 text-xs text-muted-foreground">{AMAZON_ASSOCIATE_DISCLOSURE}</p>

      {registry && (
        // Light artwork in both themes, so the text on it keeps fixed dark colours.
        // The image is decoration only: just the button links out, so a stray tap
        // on the picture never opens Amazon.
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-primary/25 bg-[#faede6]">
          {/* Static, pre-sized WebP with srcset; next/image's optimizer adds nothing here. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/affiliate/registry-gifts-768.webp"
            srcSet="/affiliate/registry-gifts-768.webp 768w, /affiliate/registry-gifts.webp 1536w"
            sizes="(min-width: 1024px) 1024px, 100vw"
            alt=""
            width={1536}
            height={1024}
            loading="lazy"
            decoding="async"
            className="h-44 w-full object-cover object-[78%_60%] sm:absolute sm:inset-0 sm:h-full sm:object-right"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#faede6] via-[#faede6]/85 to-transparent sm:block sm:w-[70%] lg:w-[58%]" />
          <div className="relative p-5 sm:max-w-[56%] sm:py-10 sm:pl-8 lg:max-w-[46%]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-700">
              <GiftIcon className="size-3.5" /> {registry.badge}
            </span>
            <h3 className="mt-3 font-heading text-xl font-semibold leading-snug text-neutral-900 sm:text-2xl">{registry.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">{registry.subtitle}</p>
            <Button size="lg" className="mt-5" render={<a href={registry.url} target="_blank" rel={AFFILIATE_REL} />}>
              {registry.ctaText} <ArrowUpRightIcon className="size-4" />
              <span className="sr-only"> (opens Amazon in a new tab)</span>
            </Button>
          </div>
        </div>
      )}

      {rest.length > 0 && (
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((item) => {
            const Icon = ICON[item.category];
            return (
              <li key={item.id} className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
                {item.image ? (
                  // Decorative and not a link: only "View on Amazon" opens Amazon.
                  <div className="relative aspect-[3/2] bg-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt="" width={768} height={512} loading="lazy" decoding="async" className="size-full object-cover" />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-medium text-neutral-700 shadow-sm">{item.badge}</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2 px-4 pt-4">
                    <span className="grid size-9 place-items-center rounded-lg bg-muted text-foreground/80">
                      <Icon className="size-4" />
                    </span>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">{item.badge}</span>
                  </div>
                )}
                <div className="flex flex-1 flex-col px-4 pb-4 pt-3">
                  <h3 className="text-sm font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-muted-foreground">
                    {item.subtitle}
                    {item.image && item.imageNote && <span className="mt-1 block italic">{item.imageNote}</span>}
                  </p>
                  <a
                    href={item.url}
                    target="_blank"
                    rel={AFFILIATE_REL}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    {item.ctaText} <ArrowUpRightIcon className="size-3.5" />
                    <span className="sr-only"> (opens Amazon in a new tab)</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
