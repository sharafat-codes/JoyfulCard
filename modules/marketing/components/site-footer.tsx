import Link from "next/link";

import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <Logo size="sm" />
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">{siteConfig.tagline}</p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <Link href="/designs" className="hover:text-foreground">Designs</Link>
          <Link href="/create" className="hover:text-foreground">Create</Link>
          <Link href="/pricing" className="hover:text-foreground">Premium</Link>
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
      </div>
    </footer>
  );
}
