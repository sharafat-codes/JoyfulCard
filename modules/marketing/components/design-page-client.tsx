"use client";

import * as React from "react";
import { CheckIcon, CopyIcon, MessageCircleIcon } from "lucide-react";

import { PhoneFrame } from "@/modules/marketing/components/phone-frame";
import { previewAlt, previewCard, previewImage, type Design } from "@/modules/marketing/designs";
import { OCCASIONS, type Occasion } from "@/modules/cards/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * The live preview on a design page, with chips to see the design worded
 * for each occasion it is offered for.
 */
export function DesignPreview({ design, initial, emoji }: { design: Design; initial: Occasion; emoji: Record<string, string> }) {
  const [occ, setOcc] = React.useState<Occasion>(initial);
  return (
    <div>
      <PhoneFrame card={previewCard(design, occ)} poster={previewImage(design.id, occ)} alt={previewAlt(design, occ)} className="mx-auto w-full max-w-[320px]" />
      {design.occasions.length > 1 && (
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {design.occasions.map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => setOcc(o)}
              aria-pressed={o === occ}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                o === occ ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/50",
              )}
            >
              {emoji[o] ? `${emoji[o]} ` : ""}{OCCASIONS[o].label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** "Send to family": the design page itself goes out on WhatsApp, or the link is copied. */
export function DesignShare({ name, url }: { name: string; url: string }) {
  const [copied, setCopied] = React.useState(false);
  const text = `What do you think of this invitation design — ${name}?\n${url}`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch { /* clipboard blocked; the link is in the address bar */ }
  }
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" render={<a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" />}>
        <MessageCircleIcon className="size-4 text-[#25D366]" /> Send to family on WhatsApp
      </Button>
      <Button variant="outline" onClick={copy}>
        {copied ? <CheckIcon className="size-4 text-emerald-500" /> : <CopyIcon className="size-4" />}
        {copied ? "Link copied" : "Copy link"}
      </Button>
    </div>
  );
}
