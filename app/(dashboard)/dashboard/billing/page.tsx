import type { Metadata } from "next";
import Link from "next/link";
import { SparklesIcon } from "lucide-react";

import { requireUser } from "@/lib/dal";
import { isPro } from "@/lib/plans";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "Billing" };

// Checkout arrives once the domain is approved by the payment provider. Until
// then this page states the plan and points at pricing.
export default async function BillingPage() {
  const user = await requireUser();
  const pro = isPro((user as { plan?: string }).plan ?? "FREE");
  const until = (user as { proUntil?: Date | null }).proUntil ?? null;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <h1 className="mb-6 font-heading text-2xl font-semibold tracking-tight">Billing</h1>
      <Card>
        <CardHeader>
          <CardTitle>{pro ? "Premium" : "Free plan"}</CardTitle>
          <CardDescription>
            {pro
              ? until
                ? `Your Premium pass is active until ${until.toLocaleDateString()}.`
                : "Premium is active on your account."
              : "Free designs with a small JoyfulCard watermark. Premium unlocks every design, the invitation website, downloads and RSVP guest lists."}
          </CardDescription>
        </CardHeader>
        {!pro && (
          <CardContent>
            <Button render={<Link href="/pricing" />}>
              <SparklesIcon className="size-4" /> See Premium
            </Button>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
