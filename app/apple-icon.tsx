import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

// Home-screen icon for iPhone ("Add to Home Screen") and some link previews.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const { gradientFrom, gradientTo } = siteConfig.brand;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
          color: "#fff",
          fontSize: 110,
          fontWeight: 700,
        }}
      >
        I
      </div>
    ),
    size,
  );
}
