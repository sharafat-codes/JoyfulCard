import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { GUIDES } from "@/modules/marketing/guides";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guides for Hosting and Inviting",
  description: `Practical guides from ${siteConfig.name}: hosting an iftar, sending invitations on WhatsApp, and more on planning family events.`,
  alternates: { canonical: "/guides" },
};

export default function GuidesIndex() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <h1 className="font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Guides</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Practical notes on hosting and inviting, written by {siteConfig.founder}: what to plan, what to say, and how
          much to make.
        </p>
        <ul className="mt-8 flex flex-col gap-3">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="group block rounded-2xl border border-border/70 bg-card p-5 transition-colors hover:border-primary/40"
              >
                <h2 className="font-heading text-xl font-semibold tracking-tight group-hover:text-primary">{g.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{g.summary}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Read the guide <ArrowRightIcon className="size-3.5" />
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
