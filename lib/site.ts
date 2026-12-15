// Canonical production origin, used for metadata, share links, sitemap and
// JSON-LD. Hardcoded to the known domain (with an env override) so canonical
// and Open Graph URLs can never resolve to localhost by accident.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://invitifycard.com").replace(/\/+$/, "");

export const SITE_NAME = "InvitifyCard";

/** Central brand config — the one place site-wide values live. */
export const siteConfig = {
  name: SITE_NAME,
  /** Earlier and spaced spellings, so search engines tie them to this site. */
  alternateNames: ["Invitify", "Invitify Card"],
  url: SITE_URL,
  tagline: "Beautiful invitations your guests will remember.",
  description:
    "Design animated wedding, engagement and birthday invitations in minutes. Share one link on WhatsApp, collect RSVPs, and give guests a full invitation website.",
  founder: "Sharafat Ali",
  social: {
    linkedin: "https://www.linkedin.com/in/sharafat-ali-04586028a/",
  },
  /** Google AdSense publisher id — the same account as public/ads.txt. */
  adsenseClient: "ca-pub-9457374000076613",
  /** The custom-design offer: a starting price and a turnaround, shown wherever it's sold. */
  custom: { from: "$19", days: 3 },
  /** Brand gradient — rose to orchid, as in the logo. Logo and OG images read from here. */
  brand: {
    gradientFrom: "#F43F5E",
    gradientTo: "#A21CAF",
  },
} as const;
