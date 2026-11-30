"use client";

import * as React from "react";
import { PauseIcon, PlayIcon } from "lucide-react";

import { WALKTHROUGH } from "@/modules/marketing/walkthrough";
import { cn } from "@/lib/utils";

type Step = { title: string; body: string };

/**
 * The walkthrough video beside the numbered steps. Each step is a chapter:
 * tapping one seeks the video there, and the step whose chapter is playing
 * is highlighted. `?t=<seconds>` in the URL seeks on load, which is what
 * Google's key-moment links use.
 *
 * The file is ~5 MB, so it never loads with the page: `preload="none"`, no
 * `autoPlay`, and it starts (muted) only once it scrolls into view, pausing
 * again when it leaves. Visitors who prefer reduced motion get the poster
 * and press play themselves.
 */
export function WalkthroughVideo({ steps, children }: { steps: readonly Step[]; children?: React.ReactNode }) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [active, setActive] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const chapters = WALKTHROUGH.chapters;

  // Play while on screen, pause when scrolled away.
  React.useEffect(() => {
    const v = ref.current;
    if (!v || !("IntersectionObserver" in window)) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const t = Number(new URLSearchParams(window.location.search).get("t"));
    if (t > 0 && t < WALKTHROUGH.duration) {
      const seek = () => { v.currentTime = t; };
      if (v.readyState >= 1) seek(); else v.addEventListener("loadedmetadata", seek, { once: true });
      document.getElementById("how-it-works")?.scrollIntoView({ block: "start" });
    }
  }, []);

  function onTime() {
    const v = ref.current;
    if (!v) return;
    const t = v.currentTime;
    const i = chapters.findIndex((c, k) => t >= c.start && (k === chapters.length - 1 || t < chapters[k + 1].start));
    if (i >= 0 && i !== active) setActive(i);
  }

  function seekTo(i: number) {
    const v = ref.current;
    if (!v) return;
    v.currentTime = chapters[Math.min(i, chapters.length - 1)]?.start ?? 0;
    void v.play();
    setActive(i);
  }

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play(); else v.pause();
  }

  return (
    <>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl p-5 text-center sm:p-7" style={{ background: "linear-gradient(160deg, #F43F5E14, #A21CAF12)" }}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Watch it happen</p>
          <p className="mt-2 font-heading text-2xl font-semibold leading-tight">
            A wedding invitation <span className="text-primary">in 80 seconds</span>
          </p>
          <p className="mt-1.5 text-xs text-muted-foreground">A real recording on a phone — tap a step to jump to it</p>
          <div className="relative mx-auto mt-5 w-full max-w-[300px]">
            <video
              ref={ref}
              src={WALKTHROUGH.src}
              poster={WALKTHROUGH.poster}
              muted
              loop
              playsInline
              preload="none"
              onTimeUpdate={onTime}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onClick={toggle}
              className="aspect-[9/16] w-full cursor-pointer rounded-[1.6rem] bg-neutral-900 shadow-2xl ring-1 ring-black/10"
              aria-label={WALKTHROUGH.name}
            />
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-opacity hover:bg-black/70"
            >
              {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
            </button>
          </div>
        </div>
      </div>
      <ol className="flex flex-col gap-3">
        {steps.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              onClick={() => seekTo(i)}
              aria-current={i === active ? "step" : undefined}
              className={cn(
                "flex w-full gap-4 rounded-2xl border bg-card p-5 text-left shadow-sm transition-colors",
                i === active ? "border-primary/50 ring-2 ring-primary/15" : "border-border/70 hover:border-primary/40",
              )}
            >
              <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold", i === active ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary")}>{i + 1}</span>
              <div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </button>
          </li>
        ))}
        {children}
      </ol>
    </>
  );
}
