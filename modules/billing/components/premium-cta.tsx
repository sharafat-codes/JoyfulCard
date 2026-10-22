"use client";

import Link from "next/link";
import { SparklesIcon } from "lucide-react";

import { useSession } from "@/components/plan-provider";
import { PaddleUpgradeButton, isPaddleClientConfigured } from "@/components/paddle-upgrade-button";
import { PASS_DAYS, PASS_PRICE, isPaddlePassOffered } from "@/lib/pro-pass";
import { isPro } from "@/lib/plans";
import { Button } from "@/components/ui/button";

/**
 * The "Get Premium" button. Signed-in visitors open checkout right here;
 * signed-out ones go through sign-up and land on billing. Until Paddle is
 * configured it only leads to sign-up, so the page works before checkout does.
 */
export function PremiumCta({ className }: { className?: string }) {
  const { data } = useSession();
  const user = data?.user as { id?: string; email?: string; plan?: string } | undefined;
  const label = PASS_PRICE ? `Get Premium for one event — ${PASS_PRICE}` : "Get Premium for one event";

  if (user?.plan && isPro(user.plan)) {
    return (
      <Button className={className} render={<Link href="/create" />}>
        <SparklesIcon className="size-4" /> You have Premium — create
      </Button>
    );
  }
  if (user?.id && isPaddleClientConfigured() && isPaddlePassOffered) {
    return (
      <PaddleUpgradeButton userId={user.id} email={user.email} pass className={className}>
        <SparklesIcon className="size-4" /> {label}
      </PaddleUpgradeButton>
    );
  }
  return (
    <Button className={className} render={<Link href={user?.id ? "/dashboard/billing" : "/signup?redirect=/dashboard/billing"} />}>
      <SparklesIcon className="size-4" /> {label}
    </Button>
  );
}

export const PASS_LENGTH_DAYS = PASS_DAYS;
