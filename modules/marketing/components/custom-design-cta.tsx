import Link from "next/link";
import { ArrowRightIcon, PenToolIcon, MessageSquareTextIcon, SparklesIcon, Share2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const STEPS = [
  { icon: MessageSquareTextIcon, title: "Tell us the idea", body: "A photo, a link or a few words. Any language." },
  { icon: SparklesIcon, title: `Designed in ${siteConfig.custom.days} days`, body: "You get a quote first and pay only when you approve." },
  { icon: Share2Icon, title: "Premium included", body: "No watermark, the invitation website, downloads and RSVP — all in." },
];

/**
 * The custom-design offer. Requests for designs we don't have already arrive
 * on their own; this gives them a price and a door. `compact` is the
 * single-line version for the pricing page.
 */
export function CustomDesignCta({ className, compact = false }: { className?: string; compact?: boolean }) {
  const from = siteConfig.brand.gradientFrom;
  const to = siteConfig.brand.gradientTo;

  if (compact) {
    return (
      <Link
        href="/contact?topic=custom"
        className={cn("group flex items-center gap-4 rounded-2xl border border-primary/25 bg-primary/5 px-5 py-4 transition-colors hover:bg-primary/10", className)}
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}>
          <PenToolIcon className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">Need a design made just for you?</span>
          <span className="block text-sm text-muted-foreground">Custom design from {siteConfig.custom.from}, Premium included, ready in about {siteConfig.custom.days} days.</span>
        </span>
        <ArrowRightIcon className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
      </Link>
    );
  }

  return (
    <section className={cn("relative overflow-hidden rounded-3xl border border-primary/20 bg-card shadow-sm", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `linear-gradient(120deg, ${from}12, transparent 45%, ${to}10)` }} />
      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:p-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Custom design</p>
          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">Want something made just for you?</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            A family colour, a venue, a style you saw on Instagram, a video you loved — send it over and we design the invitation around it. Several designs in the gallery started as someone&apos;s request.
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-border/70 bg-background/80 p-4 backdrop-blur">
                <div className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-full bg-primary/10 text-primary"><s.icon className="size-4" /></span>
                  <span className="text-[11px] font-semibold text-muted-foreground">Step {i + 1}</span>
                </div>
                <p className="mt-2.5 text-sm font-semibold">{s.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-3xl p-6 text-center text-white sm:p-8" style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}>
          <PenToolIcon className="mx-auto size-8 opacity-90" />
          <p className="mt-3 text-sm text-white/85">Custom design</p>
          <p className="font-heading text-4xl font-semibold leading-none">
            <span className="text-lg font-normal align-top">from </span>{siteConfig.custom.from}
          </p>
          <p className="mt-2 text-xs text-white/80">Includes Premium for your event · about {siteConfig.custom.days} days · pay when you approve the quote</p>
          <Button size="lg" variant="secondary" className="mt-5 w-full" render={<Link href="/contact?topic=custom" />}>
            Request a custom design <ArrowRightIcon className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
