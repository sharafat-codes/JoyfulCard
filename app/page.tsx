import Link from "next/link";
import { ArrowRightIcon, LinkIcon, MailOpenIcon, UsersIcon, SparklesIcon } from "lucide-react";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const STEPS = [
  { icon: SparklesIcon, title: "Pick a design", body: "Elegant, modern, cultural or playful — made for the occasion, animated on every phone." },
  { icon: LinkIcon, title: "Share one link", body: "Send it on WhatsApp. Guests tap and the invitation opens with music and motion. No app, no download." },
  { icon: UsersIcon, title: "See who's coming", body: "Guests RSVP inside the invitation. Your list builds itself in the dashboard." },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] opacity-60 blur-3xl"
            style={{ background: `radial-gradient(60% 50% at 50% 0%, ${siteConfig.brand.gradientTo}33, transparent 70%)` }}
          />
          <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-20 text-center sm:px-6 sm:pt-28">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Invitations &amp; cards</p>
            <h1 className="mx-auto mt-4 max-w-3xl font-heading text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Invitations your guests will open twice
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
              Design an animated invitation for a wedding, engagement or birthday in minutes. Share one link, collect RSVPs, done.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" render={<Link href="/create" />}>
                Create an invitation <ArrowRightIcon className="size-4" />
              </Button>
              <Button size="lg" variant="outline" render={<Link href="/designs?occasion=wedding" />}>
                <MailOpenIcon className="size-4" /> Browse designs
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Free to start · No app for guests · Works inside WhatsApp</p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><s.icon className="size-5" /></span>
                  <span className="text-xs font-medium text-muted-foreground">Step {i + 1}</span>
                </div>
                <h2 className="mt-4 font-heading text-xl font-semibold">{s.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">Every occasion</h2>
            <Link href="/create" className="text-sm font-medium text-primary hover:underline">All occasions →</Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {FEATURED_OCCASIONS.slice(0, 8).map((o) => (
              <li key={o.id}>
                <Link
                  href={`/create/${o.id}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium transition-colors hover:border-primary/50 hover:bg-primary/5"
                >
                  <span className="text-xl" aria-hidden>{o.emoji}</span>
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
          <div className="rounded-3xl border border-border bg-card p-8 text-center sm:p-12">
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">Premium for the big day</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              A full invitation website — countdown, schedule, photo gallery, your own music and RSVP — plus every design, no watermark and video download. One payment per event, nothing renews.
            </p>
            <Button size="lg" className="mt-6" render={<Link href="/pricing" />}>See Premium</Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
