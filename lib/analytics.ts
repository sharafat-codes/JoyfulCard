/**
 * Google Analytics 4 for invitifycard.com, and what it is allowed to see.
 *
 * Invitations are personal: /c/<code> is an access link (anyone holding the
 * code can open the invitation, with its names, address and phone numbers),
 * /card/<occasion>?d=… carries the whole invitation in the URL, and their page
 * titles are the guest's name ("Happy Birthday, Sarah!"). Account links carry
 * tokens (/reset-password?token=…, unsubscribe links). GA records the URL,
 * title and referrer of every event by default, so every value we hand it goes
 * through sanitizeUrl() first: invitation pages collapse to a generic path and
 * title, and elsewhere only marketing parameters survive.
 *
 * No imports, so tests/analytics.test.ts can load it directly.
 */

export const GA_MEASUREMENT_ID = "G-WGTM4LWJR4";

/** Where analytics and ad cookies stay off until the visitor accepts (EEA, UK, CH). */
export const CONSENT_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU",
  "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];

/** Generic title reported for every invitation page. */
export const INVITATION_TITLE = "Invitation";

/** Query parameters that may reach GA (campaign attribution). Everything else is dropped. */
const KEEP_PARAMS = new Set(["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id", "gclid", "ref"]);

export type SafePage = { location: string; title?: string };

/**
 * The URL GA may record for a page on our own site. Returns `title` only when
 * the page's real title must not be sent (invitations).
 */
export function sanitizeUrl(href: string): SafePage {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return { location: "" };
  }
  const path = url.pathname;

  if (path === "/c" || path.startsWith("/c/")) {
    return { location: `${url.origin}/c/`, title: INVITATION_TITLE };
  }
  if (path === "/card" || path.startsWith("/card/")) {
    const occasion = path.split("/")[2] ?? "";
    return { location: `${url.origin}/card/${occasion}`, title: INVITATION_TITLE };
  }

  const kept = new URLSearchParams();
  url.searchParams.forEach((value, key) => {
    if (KEEP_PARAMS.has(key)) kept.append(key, value);
  });
  const query = kept.toString();
  return { location: `${url.origin}${path}${query ? `?${query}` : ""}` };
}

/**
 * The referrer GA may record. Our own pages go through sanitizeUrl; another
 * site keeps only its origin and path (its query string is not ours to send).
 */
export function sanitizeReferrer(referrer: string, ownOrigin: string): string | undefined {
  if (!referrer) return undefined;
  let url: URL;
  try {
    url = new URL(referrer);
  } catch {
    return undefined;
  }
  if (url.origin === ownOrigin) return sanitizeUrl(referrer).location || undefined;
  return `${url.origin}${url.pathname}`;
}

/**
 * Inline script for <head>, run before any Google script: consent defaults
 * (denied in CONSENT_REGIONS until the visitor accepts through Google's consent
 * message, granted elsewhere), then GA configured with automatic page views
 * off — GoogleAnalytics sends sanitized ones itself.
 */
export function analyticsBootstrap(id: string = GA_MEASUREMENT_ID): string {
  const regions = JSON.stringify(CONSENT_REGIONS);
  return [
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}",
    `gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${regions},wait_for_update:500});`,
    "gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});",
    "gtag('set','ads_data_redaction',true);",
    "gtag('js',new Date());",
    `gtag('config','${id}',{send_page_view:false});`,
  ].join("\n");
}
