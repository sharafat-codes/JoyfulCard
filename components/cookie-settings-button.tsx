"use client";

import { useRouter } from "next/navigation";

type GoogleFC = { callbackQueue?: Array<Record<string, () => void>>; showRevocationMessage?: () => void };

/**
 * Reopens Google's consent message so a visitor can change their choice.
 * The message only exists where Google shows it (EEA, UK, Switzerland, on
 * pages with ads); everywhere else the button explains cookies instead.
 */
export function CookieSettingsButton({ className }: { className?: string }) {
  const router = useRouter();
  function open() {
    const w = window as unknown as { googlefc?: GoogleFC };
    if (w.googlefc) {
      const fc = w.googlefc;
      fc.callbackQueue = fc.callbackQueue || [];
      fc.callbackQueue.push({ CONSENT_API_READY: () => fc.showRevocationMessage?.() });
      return;
    }
    router.push("/privacy#cookies");
  }
  return (
    <button type="button" onClick={open} className={className}>
      Privacy &amp; cookie settings
    </button>
  );
}
