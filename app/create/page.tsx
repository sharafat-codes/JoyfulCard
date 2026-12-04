import type { Metadata } from "next";
import Link from "next/link";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";

export const metadata: Metadata = {
  title: "Make an Invitation Online — Choose the Occasion",
  description: "Pick the occasion, choose a design, and share one link. Weddings, engagements, birthdays, baby showers and more.",
  alternates: { canonical: "/create" },
};

export default function CreatePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6">
        <div className="mb-10 text-center">
          <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">What are you celebrating?</h1>
          <p className="mt-3 text-muted-foreground">Choose the occasion — designs, wording and effects are set up for it.</p>
        </div>
        <ul className="flex flex-wrap justify-center gap-4">
          {FEATURED_OCCASIONS.map((o) => (
            <li key={o.id} className="w-full sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]">
              <Link
                href={`/create/${o.id}`}
                className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50 hover:bg-primary/5"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-2xl" aria-hidden>
                  {o.emoji}
                </span>
                <span>
                  <span className="block font-heading text-lg font-semibold group-hover:text-primary">{o.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{o.blurb}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
