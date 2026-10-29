import type { Metadata } from "next";

import { prisma } from "@/lib/prisma";
import { money } from "@/modules/admin/components/users-table";

export const metadata: Metadata = { title: "Admin — Payments" };

export default async function AdminPaymentsPage() {
  const rows = await prisma.payment.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    select: { id: true, amount: true, currency: true, provider: true, reference: true, status: true, createdAt: true, user: { select: { name: true, email: true, proUntil: true } } },
  });
  const paid = rows.filter((r) => r.status === "paid");
  const total = paid.reduce((n, p) => n + p.amount, 0);
  const currency = paid[0]?.currency ?? "USD";

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Payments</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {paid.length === 0 ? "No payments yet." : `${paid.length} paid · ${money(total, currency)} all-time. Refunds and invoices live in the payment provider's dashboard.`}
        </p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/40 text-left text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-2.5 font-medium">When</th>
              <th className="px-4 py-2.5 font-medium">Customer</th>
              <th className="px-4 py-2.5 font-medium">Amount</th>
              <th className="px-4 py-2.5 font-medium">Provider</th>
              <th className="px-4 py-2.5 font-medium">Status</th>
              <th className="px-4 py-2.5 font-medium">Pass ends</th>
              <th className="px-4 py-2.5 font-medium">Reference</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id} className="border-b border-border/50 last:border-0">
                <td className="whitespace-nowrap px-4 py-2.5 text-muted-foreground">{p.createdAt.toISOString().slice(0, 16).replace("T", " ")}</td>
                <td className="px-4 py-2.5">
                  <div className="font-medium">{p.user.name || "—"}</div>
                  <div className="text-xs text-muted-foreground">{p.user.email}</div>
                </td>
                <td className="whitespace-nowrap px-4 py-2.5 font-medium tabular-nums">{money(p.amount, p.currency)}</td>
                <td className="px-4 py-2.5 capitalize">{p.provider}</td>
                <td className="px-4 py-2.5">{p.status}</td>
                <td className="whitespace-nowrap px-4 py-2.5 text-muted-foreground">{p.user.proUntil ? p.user.proUntil.toISOString().slice(0, 10) : "—"}</td>
                <td className="max-w-[12rem] truncate px-4 py-2.5 font-mono text-xs text-muted-foreground" title={p.reference}>{p.reference}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-muted-foreground">Nothing yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
