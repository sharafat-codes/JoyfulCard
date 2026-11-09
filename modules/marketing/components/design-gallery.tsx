"use client";

import * as React from "react";
import Link from "next/link";
import { LockIcon } from "lucide-react";

import { DESIGNS, DESIGN_STYLES, previewAlt, previewCard, previewImage, type DesignStyle } from "@/modules/marketing/designs";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";
import { DesignTile } from "@/modules/cards/components/design-tile";
import { OCCASIONS, type Occasion } from "@/modules/cards/types";
import { cn } from "@/lib/utils";

type Tier = "all" | "free" | "premium";

// The Free/Premium filter only means something while some design is locked.
const HAS_PREMIUM = DESIGNS.some((d) => d.pro);

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-sm transition-colors",
        active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/50",
      )}
    >
      {children}
    </button>
  );
}

/**
 * Every design, filterable by occasion, style and tier. The occasion filter
 * also changes what each preview says, so a wedding host sees wedding wording
 * on every tile. Initial occasion comes from `?occasion=` so the maker can
 * link here and back.
 */
export function DesignGallery() {
  const [occasion, setOccasion] = React.useState<Occasion | "all">("all");
  const [style, setStyle] = React.useState<DesignStyle | "all">("all");
  const [tier, setTier] = React.useState<Tier>("all");

  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const o = q.get("occasion");
    if (o && FEATURED_OCCASIONS.some((f) => f.id === o)) setOccasion(o as Occasion);
    const st = q.get("style");
    if (st && DESIGN_STYLES.some((d) => d.id === st)) setStyle(st as DesignStyle);
  }, []);

  // With an occasion chosen, follow that occasion’s own order (its best designs first).
  const order = occasion === "all" ? null : (OCCASIONS[occasion].templates as string[]);
  const shown = DESIGNS.filter(
    (d) =>
      (occasion === "all" || d.occasions.includes(occasion)) &&
      (style === "all" || d.style === style) &&
      (tier === "all" || (tier === "free" ? !d.pro : d.pro)),
  ).sort((a, b) => (order ? order.indexOf(a.id) - order.indexOf(b.id) : 0));

  return (
    <div>
      <div className="flex flex-col gap-3">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          <Chip active={occasion === "all"} onClick={() => setOccasion("all")}>All occasions</Chip>
          {FEATURED_OCCASIONS.map((o) => (
            <Chip key={o.id} active={occasion === o.id} onClick={() => setOccasion(o.id)}>
              {o.emoji} {o.title}
            </Chip>
          ))}
        </div>
        <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          <Chip active={style === "all"} onClick={() => setStyle("all")}>All styles</Chip>
          {DESIGN_STYLES.map((s) => (
            <Chip key={s.id} active={style === s.id} onClick={() => setStyle(s.id)}>{s.label}</Chip>
          ))}
          {HAS_PREMIUM && (
            <>
              <span className="mx-1 hidden h-5 w-px bg-border sm:block" />
              <Chip active={tier === "all"} onClick={() => setTier("all")}>Free &amp; Premium</Chip>
              <Chip active={tier === "free"} onClick={() => setTier("free")}>Free</Chip>
              <Chip active={tier === "premium"} onClick={() => setTier("premium")}>Premium</Chip>
            </>
          )}
        </div>
      </div>

      <p className="mt-5 text-sm text-muted-foreground">
        {shown.length} design{shown.length === 1 ? "" : "s"}
        {occasion !== "all" ? ` for ${FEATURED_OCCASIONS.find((f) => f.id === occasion)?.title.toLowerCase()}` : ""}
      </p>

      {shown.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          No design matches those filters yet.
        </div>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {shown.map((d) => {
            const occ = occasion === "all" ? d.occasions[0] : occasion;
            return (
              <li key={d.id} className="group">
                <Link href={`/create/${occ}?template=${d.id}`} className="block">
                  <div className="relative">
                    <DesignTile card={previewCard(d, occ)} poster={previewImage(d.id, occ)} alt={previewAlt(d, occ)} className="ring-1 ring-border transition-shadow group-hover:ring-primary/60" />
                    {d.pro && (
                      <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                        <LockIcon className="size-3" /> Premium
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5">
                    <div className="font-heading text-base font-semibold group-hover:text-primary">{d.name}</div>
                    <div className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{d.blurb}</div>
                  </div>
                </Link>
                <Link href={`/designs/${d.id}`} className="mt-1.5 inline-block text-xs font-medium text-primary hover:underline">
                  About this design →
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
