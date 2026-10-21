"use client";

import * as React from "react";
import { EyeIcon } from "lucide-react";

/**
 * On a phone the live preview sits above the form, so once the host is
 * editing the message or picking a design it has scrolled away. This pill
 * appears whenever the preview is off-screen and jumps back to it.
 */
export function PreviewJump({ targetId }: { targetId: string }) {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [targetId]);

  if (!show) return null;
  return (
    <button
      type="button"
      onClick={() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" })}
      className="fixed bottom-4 left-1/2 z-40 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-sm font-medium text-background shadow-lg lg:hidden"
    >
      <EyeIcon className="size-4" /> Preview
    </button>
  );
}
