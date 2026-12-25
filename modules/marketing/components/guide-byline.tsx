import Link from "next/link";

import { siteConfig } from "@/lib/site";

/**
 * "By Sharafat Ali · Updated 30 Nov 2026" under a guide's H1. Says who wrote
 * the page and how fresh it is; the name links to /about, where the founder is
 * introduced. The page's Article JSON-LD should name the same Person as author.
 */
export function GuideByline({ updated }: { updated: string }) {
  const date = new Date(`${updated}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <p className="mt-3 text-sm text-muted-foreground">
      By{" "}
      <Link href="/about" rel="author" className="font-medium text-foreground underline-offset-4 hover:underline">
        {siteConfig.founder}
      </Link>
      <span className="mx-2" aria-hidden>
        ·
      </span>
      Updated <time dateTime={updated}>{date}</time>
    </p>
  );
}
