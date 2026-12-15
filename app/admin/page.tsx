import type { Metadata } from "next";
import Link from "next/link";
import {
  UsersIcon, SparklesIcon, UserPlusIcon, MailOpenIcon, EyeIcon, CalendarCheckIcon, CreditCardIcon, BanknoteIcon,
  type LucideIcon,
} from "lucide-react";

import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { MiniBarChart } from "@/modules/admin/components/mini-bar-chart";
import { money } from "@/modules/admin/components/users-table";
import { OCCASIONS, CARD_TEMPLATES, type Occasion, type TemplateId } from "@/modules/cards/types";

export const metadata: Metadata = { title: "Admin — Overview" };

function Stat({ label, value, hint, icon: Icon, big }: { label: string; value: string | number; hint?: string; icon: LucideIcon; big?: boolean }) {
  return (
    <Card>
      <CardContent className={big ? "py-5" : "py-3.5"}>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{label}</span>
          <Icon className="size-4 text-muted-foreground" />
        </div>
        <div className={cn("mt-2 font-heading font-semibold tabular-nums", big ? "text-4xl" : "text-2xl")}>
          {typeof value === "number" ? value.toLocaleString() : value}
        </div>
        {hint && <div className="mt-0.5 text-xs text-muted-foreground">{hint}</div>}
      </CardContent>
    </Card>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 mt-8 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{children}</h2>;
}

/** Counts rows per day over the last `days` days, oldest first. */
function perDay(rows: { createdAt: Date }[], days: number) {
  const out: { label: string; value: number }[] = [];
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today.getTime() - i * 86_400_000);
    const key = d.toISOString().slice(0, 10);
    out.push({ label: key.slice(5), value: rows.filter((r) => r.createdAt.toISOString().slice(0, 10) === key).length });
  }
  return out;
}

export default async function AdminOverviewPage() {
  const now = Date.now();
  const d7 = new Date(now - 7 * 86_400_000);
  const d14 = new Date(now - 14 * 86_400_000);
  const d30 = new Date(now - 30 * 86_400_000);

  const [users, premium, users7, users30, userRows, cards, cards30, opened, opensAgg, rsvps, rsvpYes, cardRows, payments, recentUsers, recentPayments, byOccasion] =
    await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { plan: "PRO" } }),
      prisma.user.count({ where: { createdAt: { gte: d7 } } }),
      prisma.user.count({ where: { createdAt: { gte: d30 } } }),
      prisma.user.findMany({ where: { createdAt: { gte: d14 } }, select: { createdAt: true }, take: 5000 }),
      prisma.card.count(),
      prisma.card.count({ where: { createdAt: { gte: d30 } } }),
      prisma.card.count({ where: { lastOpenedAt: { not: null } } }),
      prisma.card.aggregate({ _sum: { views: true } }),
      prisma.rsvp.count(),
      prisma.rsvp.count({ where: { attending: true } }),
      prisma.card.findMany({ where: { createdAt: { gte: d14 } }, select: { createdAt: true, data: true }, take: 5000 }),
      prisma.payment.findMany({ where: { status: "paid" }, select: { amount: true, currency: true, createdAt: true } }),
      prisma.user.findMany({ orderBy: { createdAt: "desc" }, take: 8, select: { id: true, name: true, email: true, plan: true, createdAt: true } }),
      prisma.payment.findMany({ where: { status: "paid" }, orderBy: { createdAt: "desc" }, take: 6, select: { id: true, amount: true, currency: true, provider: true, createdAt: true, user: { select: { email: true, name: true } } } }),
      prisma.card.groupBy({ by: ["occasion"], _count: { _all: true }, orderBy: { _count: { occasion: "desc" } }, take: 8 }),
    ]);

  const currency = payments[0]?.currency ?? "USD";
  const revenue = payments.reduce((n, p) => n + p.amount, 0);
  const revenue30 = payments.filter((p) => p.createdAt >= d30).reduce((n, p) => n + p.amount, 0);

  // Which designs the last two weeks' invitations used — what to make more of.
  const designCount = new Map<string, number>();
  for (const r of cardRows) {
    try {
      const t = (JSON.parse(r.data) as { template?: string }).template;
      if (t) designCount.set(t, (designCount.get(t) ?? 0) + 1);
    } catch { /* malformed row */ }
  }
  const topDesigns = [...designCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([id, n]) => ({ id, n, name: CARD_TEMPLATES.find((t) => t.id === (id as TemplateId))?.name ?? id }));
  const maxOcc = Math.max(1, ...byOccasion.map((o) => o._count._all));

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">How InvitifyCard is doing, at a glance.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Revenue" value={money(revenue, currency)} hint={`${money(revenue30, currency)} in 30 days · ${payments.length} payments`} icon={BanknoteIcon} big />
        <Stat label="Users" value={users} hint={`${users7} this week · ${users30} this month`} icon={UsersIcon} big />
        <Stat label="Premium" value={premium} hint={users ? `${Math.round((premium / users) * 100)}% of users` : undefined} icon={SparklesIcon} big />
        <Stat label="Invitations" value={cards} hint={`${cards30} in 30 days`} icon={MailOpenIcon} big />
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Opened by guests" value={opened} hint={cards ? `${Math.round((opened / cards) * 100)}% of invitations` : undefined} icon={EyeIcon} />
        <Stat label="Total opens" value={opensAgg._sum.views ?? 0} icon={EyeIcon} />
        <Stat label="RSVPs" value={rsvps} hint={`${rsvpYes} attending`} icon={CalendarCheckIcon} />
        <Stat label="New signups" value={users7} hint="last 7 days" icon={UserPlusIcon} />
      </div>

      <SectionLabel>Last 14 days</SectionLabel>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-2">
        <MiniBarChart title="Signups per day" total={userRows.length} data={perDay(userRows, 14)} />
        <MiniBarChart title="Invitations per day" total={cardRows.length} data={perDay(cardRows, 14)} />
      </div>

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 font-heading text-lg font-semibold tracking-tight">Recent signups</h2>
          <Card>
            <CardContent className="py-1">
              {recentUsers.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">No users yet.</p>
              ) : (
                <ul className="divide-y divide-border">
                  {recentUsers.map((u) => (
                    <li key={u.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="font-medium">{u.name || "—"}</span>
                        <span className="truncate text-muted-foreground">{u.email}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                        {u.plan === "PRO" && <span className="rounded bg-primary/10 px-1.5 py-0.5 font-medium text-primary">Premium</span>}
                        {u.createdAt.toISOString().slice(0, 10)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="mb-3 flex items-baseline justify-between font-heading text-lg font-semibold tracking-tight">
            Recent payments
            <Link href="/admin/payments" className="text-xs font-normal text-primary hover:underline">All payments →</Link>
          </h2>
          <Card>
            <CardContent className="py-1">
              {recentPayments.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">No payments yet.</p>
              ) : (
                <ul className="divide-y divide-border">
                  {recentPayments.map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                      <span className="flex min-w-0 items-center gap-2">
                        <CreditCardIcon className="size-4 shrink-0 text-muted-foreground" />
                        <span className="truncate">{p.user.name || p.user.email}</span>
                        <span className="text-xs capitalize text-muted-foreground">{p.provider}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-3">
                        <span className="font-medium tabular-nums">{money(p.amount, p.currency)}</span>
                        <span className="text-xs text-muted-foreground">{p.createdAt.toISOString().slice(0, 10)}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {(byOccasion.length > 0 || topDesigns.length > 0) && (
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
          <div>
            <h2 className="mb-3 font-heading text-lg font-semibold tracking-tight">Invitations by occasion</h2>
            <Card>
              <CardContent className="flex flex-col gap-2.5 py-4">
                {byOccasion.map((o) => (
                  <div key={o.occasion} className="flex items-center gap-3 text-sm">
                    <span className="w-28 shrink-0 truncate text-muted-foreground">{OCCASIONS[o.occasion as Occasion]?.label ?? o.occasion}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary/80" style={{ width: `${(o._count._all / maxOcc) * 100}%` }} />
                    </div>
                    <span className="w-8 shrink-0 text-right tabular-nums text-muted-foreground">{o._count._all}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          <div>
            <h2 className="mb-3 flex items-baseline gap-2 font-heading text-lg font-semibold tracking-tight">
              Popular designs <span className="text-xs font-normal text-muted-foreground">14 days</span>
            </h2>
            <Card>
              <CardContent className="py-1">
                {topDesigns.length === 0 ? (
                  <p className="py-6 text-center text-sm text-muted-foreground">Nothing yet.</p>
                ) : (
                  <ol className="divide-y divide-border">
                    {topDesigns.map((t, i) => (
                      <li key={t.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                        <span className="flex items-center gap-2.5">
                          <span className="w-4 text-right tabular-nums text-muted-foreground">{i + 1}</span>
                          <span className="font-medium">{t.name}</span>
                        </span>
                        <span className="font-medium tabular-nums">{t.n}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
