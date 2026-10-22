"use client";

import * as React from "react";
import { toast } from "sonner";

import { PaddleUpgradeButton, isPaddleClientConfigured } from "@/components/paddle-upgrade-button";
import { PASS_DAYS, PASS_PRICE, isPaddlePassOffered } from "@/lib/pro-pass";

/** Buy or extend the pass, and the toast on return from checkout. */
export function BillingActions({
  userId,
  email,
  pro,
  onPass,
  checkoutStatus,
}: {
  userId: string;
  email: string;
  pro: boolean;
  onPass: boolean;
  checkoutStatus: string | null;
}) {
  React.useEffect(() => {
    if (checkoutStatus === "success") toast.success("Thank you! Premium is now active — if it isn't yet, give it a moment and refresh.");
    else if (checkoutStatus === "cancelled") toast.info("Checkout cancelled — no charge was made.");
  }, [checkoutStatus]);

  const ready = isPaddleClientConfigured() && isPaddlePassOffered;
  if (!ready) {
    return (
      <p className="rounded-lg border border-dashed border-border p-3 text-sm text-muted-foreground">
        Checkout opens very soon. Your account and invitations are ready for it.
      </p>
    );
  }

  const label = PASS_PRICE ? ` — ${PASS_PRICE}` : "";
  return (
    <div className="flex flex-col items-start gap-1.5">
      <PaddleUpgradeButton userId={userId} email={email} pass variant={pro ? "outline" : "default"}>
        {onPass ? `Add another event — ${PASS_DAYS} more days${label}` : `Get Premium for one event${label}`}
      </PaddleUpgradeButton>
      {onPass && <p className="text-xs text-muted-foreground">Added on top of the time you have left.</p>}
    </div>
  );
}
