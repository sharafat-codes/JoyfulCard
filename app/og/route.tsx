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
          <div
            style={{
              display: "flex",
              width: "72px",
              height: "72px",
              borderRadius: "18px",
              background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
            }}
          />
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
