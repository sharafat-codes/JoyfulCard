import Link from "next/link";

import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/site";
import { FEATURED_OCCASIONS } from "@/modules/marketing/occasions";
import { isEventOccasion } from "@/modules/cards/types";
import { CookieSettingsButton } from "@/components/cookie-settings-button";
import { AFFILIATE_LINKS_LIVE, AMAZON_ASSOCIATE_DISCLOSURE } from "@/lib/affiliate-links";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      {/* Every page links to every occasion page: it's how the deep pages get crawled. */}
      <nav aria-label="Invitations by occasion" className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Make an invitation</p>
        <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted-foreground sm:grid-cols-3 lg:grid-cols-4">
          {FEATURED_OCCASIONS.map((o) => (
            <li key={o.id}>
              <Link href={`/create/${o.id}`} className="hover:text-foreground">
                {o.title} {isEventOccasion(o.id) ? "invitation" : "card"} maker
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <Logo size="sm" />
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">{siteConfig.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <Link href="/designs" className="hover:text-foreground">Designs</Link>
          <Link href="/create" className="hover:text-foreground">Create</Link>
          <Link href="/pricing" className="hover:text-foreground">Premium</Link>
          <Link href="/wedding-invitation-website" className="hover:text-foreground">Invitation website</Link>
          <Link href="/guides/whatsapp-invitation" className="hover:text-foreground">WhatsApp guide</Link>
          <Link href="/about" className="hover:text-foreground">About</Link>
          <Link href="/contact" className="hover:text-foreground">Contact</Link>
          <Link href="/login" className="hover:text-foreground">Log in</Link>
        </nav>
      </div>
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center px-4 pb-8 text-xs text-muted-foreground sm:px-6">
        <span>© {new Date().getFullYear()} {siteConfig.name} · Made by {siteConfig.founder}</span>
        <span className="mx-2">·</span>
        <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
        <span className="mx-2">·</span>
        <Link href="/terms" className="hover:text-foreground">Terms</Link>
        <span className="mx-2">·</span>
        <Link href="/refunds" className="hover:text-foreground">Refunds</Link>
        <span className="mx-2">·</span>
        <CookieSettingsButton className="hover:text-foreground" />
        {AFFILIATE_LINKS_LIVE && <p className="mt-2 w-full">{AMAZON_ASSOCIATE_DISCLOSURE}</p>}
      </div>
    </footer>
  );
}
