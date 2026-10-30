"use client";

import * as React from "react";
import { EyeIcon } from "lucide-react";

/**
 * On a phone the live preview sits above the form, so once the host is
 * editing the message or picking a design it has scrolled away. This pill
 * appears whenever the preview is off-screen and jumps back to it — but only
 * while the editor itself fills the screen, so it never covers the guide, FAQ
 * or footer links underneath.
 */
export function PreviewJump({ targetId }: { targetId: string }) {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const el = document.getElementById(targetId);
    const editor = el?.parentElement;
    if (!el || !editor || !("IntersectionObserver" in window)) return;
    let previewOff = false;
    let inEditor = true;
    const sync = () => setShow(previewOff && inEditor);
    const preview = new IntersectionObserver(([e]) => { previewOff = !e.isIntersecting; sync(); }, { threshold: 0.15 });
    // The editor counts as on screen while it still reaches the lower third.
    const area = new IntersectionObserver(([e]) => { inEditor = e.isIntersecting; sync(); }, { rootMargin: "0px 0px -35% 0px" });
    preview.observe(el);
    area.observe(editor);
    return () => { preview.disconnect(); area.disconnect(); };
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
