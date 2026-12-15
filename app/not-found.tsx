import Link from "next/link";

import { SiteHeader } from "@/modules/marketing/components/site-header";
import { SiteFooter } from "@/modules/marketing/components/site-footer";
import { Button } from "@/components/ui/button";

// Branded 404 — a guest who mistypes or opens a deleted invitation link lands
// somewhere that still looks like InvitifyCard and offers a way forward.
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">404</p>
        <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">This page isn&apos;t here</h1>
        <p className="mt-3 text-muted-foreground">
          The link may be mistyped, or the invitation it pointed to may have been removed by its host.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button render={<Link href="/" />}>Go to the home page</Button>
          <Button variant="outline" render={<Link href="/create" />}>Make an invitation</Button>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
