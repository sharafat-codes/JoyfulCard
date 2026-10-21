// Canonical production origin, used for metadata, share links, sitemap and
// JSON-LD. Hardcoded to the known domain (with an env override) so canonical
// and Open Graph URLs can never resolve to localhost by accident.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://joyfulcard.app").replace(/\/+$/, "");

export const SITE_NAME = "JoyfulCard";

/** Central brand config — the one place site-wide values live. */
export const siteConfig = {
  name: SITE_NAME,
  url: SITE_URL,
  tagline: "Beautiful invitations your guests will remember.",
  description:
    "Design animated wedding, engagement and birthday invitations in minutes. Share one link on WhatsApp, collect RSVPs, and give guests a full invitation website.",
  founder: "Sharafat Ali",
  social: {
    linkedin: "https://www.linkedin.com/in/sharafat-ali-04586028a/",
  },
  /** Brand palette — warm rose-gold on ivory. Logo and OG images read from here. */
  brand: {
    gradientFrom: "#C2410C",
    gradientTo: "#F472B6",
  },
} as const;
