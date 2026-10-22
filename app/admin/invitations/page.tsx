import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon, ExternalLinkIcon } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { normalizeCard, OCCASIONS, CARD_TEMPLATES } from "@/modules/cards/types";
import { DesignTile } from "@/modules/cards/components/design-tile";
import { AdminCardDelete } from "@/modules/admin/components/admin-card-delete";
import { ago } from "@/modules/admin/components/users-table";

export const metadata: Metadata = { title: "Admin — Invitations" };

const PER_PAGE = 24;

export default async function AdminInvitationsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: pageParam } = await searchParams;
  const total = await prisma.card.count();
  const pageCount = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(Math.max(1, Number(pageParam) || 1), pageCount);

  const rows = await prisma.card.findMany({
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * PER_PAGE,
    take: PER_PAGE,
    select: {
      id: true, occasion: true, data: true, shortCode: true, views: true, lastOpenedAt: true, createdAt: true,
      user: { select: { name: true, email: true, plan: true } },
      _count: { select: { rsvps: true } },
    },
  });

  const cards = rows.map((r) => {
    let data;
    try { data = normalizeCard(JSON.parse(r.data)); } catch { data = normalizeCard({ occasion: r.occasion as never }); }
    return { ...r, card: data, design: CARD_TEMPLATES.find((t) => t.id === data.template)?.name ?? data.template };
  });

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Invitations</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {total === 0 ? "Nothing saved yet." : `${total.toLocaleString()} saved, newest first. Anonymous ones were minted by a share without an account.`}
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <li key={c.id} className="flex gap-3 rounded-2xl border border-border bg-card p-3">
            <div className="w-20 shrink-0">
              <DesignTile card={c.card} className="rounded-xl" />
            </div>
            <div className="min-w-0 flex-1 text-sm">
              <div className="truncate font-medium">{OCCASIONS[c.card.occasion].label} — {c.card.to}</div>
              <div className="mt-0.5 truncate text-xs text-muted-foreground">
                {c.design} · {c.user ? `${c.user.name || c.user.email}` : "anonymous"}
                {c.user?.plan === "PRO" && <Badge variant="secondary" className="ml-1 px-1 py-0 text-[10px]">Premium</Badge>}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1 text-[11px] text-muted-foreground">
                <span className="rounded-md bg-muted px-1.5 py-0.5">{c.views} open{c.views === 1 ? "" : "s"}</span>
                {c._count.rsvps > 0 && <span className="rounded-md bg-muted px-1.5 py-0.5">{c._count.rsvps} RSVP{c._count.rsvps === 1 ? "" : "s"}</span>}
                <span className="rounded-md bg-muted px-1.5 py-0.5">{c.lastOpenedAt ? `opened ${ago(c.lastOpenedAt)}` : "not opened"}</span>
                <span className="rounded-md bg-muted px-1.5 py-0.5">made {ago(c.createdAt)}</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                {c.shortCode && (
                  <a href={`${SITE_URL}/c/${c.shortCode}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                    <ExternalLinkIcon className="size-3" /> Open
                  </a>
                )}
                <AdminCardDelete id={c.id} />
              </div>
            </div>
          </li>
        ))}
      </ul>

      {pageCount > 1 && (
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">Page {page} of {pageCount}</p>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" disabled={page <= 1} render={page <= 1 ? <span /> : <Link href={`/admin/invitations?page=${page - 1}`} />}>
              <ChevronLeftIcon />Previous
            </Button>
            <Button size="sm" variant="outline" disabled={page >= pageCount} render={page >= pageCount ? <span /> : <Link href={`/admin/invitations?page=${page + 1}`} />}>
              Next<ChevronRightIcon />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
