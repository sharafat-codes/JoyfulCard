import Link from "next/link";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

/**
 * Public-site header. Signed-in state is unknown on these cached pages, so it
 * shows both "Log in" and "My invitations" and lets CSS pick (see the
 * data-authed rules in globals.css, stamped by components/plan-provider).
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <nav className="flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" size="sm" render={<Link href="/designs" />}>
            Designs
          </Button>
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex" render={<Link href="/create" />}>
            Create
          </Button>
          <Button variant="ghost" size="sm" render={<Link href="/pricing" />}>
            Premium
          </Button>
          <Button variant="ghost" size="sm" className="auth-only-out" render={<Link href="/login" />}>
            Log in
          </Button>
          <Button size="sm" className="auth-only-in" render={<Link href="/dashboard/cards" />}>
            My invitations
          </Button>
        </nav>
      </div>
    </header>
  );
}
