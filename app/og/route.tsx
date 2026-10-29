import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

// Branded Open Graph card. Pages point `openGraph.images` at
// /og?title=…&subtitle=…&eyebrow=… so each share names the actual page.
export const runtime = "nodejs";

function clamp(v: string | null, max: number, fallback = ""): string {
  const s = (v ?? "").trim();
  if (!s) return fallback;
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const eyebrow = clamp(searchParams.get("eyebrow"), 40, siteConfig.name);
  const title = clamp(searchParams.get("title"), 80, "You're invited");
  const subtitle = clamp(searchParams.get("subtitle"), 150, siteConfig.tagline);
  const { gradientFrom, gradientTo } = siteConfig.brand;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: `linear-gradient(135deg, #1c1917 0%, #292524 100%)`,
          padding: "80px",
          color: "#fafaf9",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor={gradientFrom} />
                <stop offset="1" stopColor={gradientTo} />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#g)" />
            <path d="M20 20 L32 24 L32 50 L20 46 Z" fill="#fff" fillOpacity="0.6" />
            <path d="M32 24 L46 18 L46 44 L32 50 Z" fill="#fff" />
            <path d="M47 7.5 C47.88 12.12 47.88 12.12 52.5 13 C47.88 13.88 47.88 13.88 47 18.5 C46.12 13.88 46.12 13.88 41.5 13 C46.12 12.12 46.12 12.12 47 7.5Z" fill="#FDE68A" />
          </svg>
          <div style={{ fontSize: "40px", fontWeight: 700 }}>{siteConfig.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "26px", letterSpacing: "0.08em", textTransform: "uppercase", color: gradientTo, fontWeight: 600 }}>
            {eyebrow}
          </div>
          <div style={{ fontSize: "78px", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.02em", maxWidth: "1000px" }}>
            {title}
          </div>
          {subtitle && <div style={{ fontSize: "34px", color: "#d6d3d1", maxWidth: "900px" }}>{subtitle}</div>}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "26px", color: "#d6d3d1" }}>
          <div>invitifycard.com</div>
          <div>Tap to open</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
