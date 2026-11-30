/**
 * Where the AdSense script (and with it Google's consent message) may load.
 * An allowlist on purpose: a new route gets no ads until someone decides it
 * should. Never: invitations guests open (/c, /card), the editor
 * (/create/<occasion>), the host's account, admin, sign-in, pricing and
 * checkout, /preview, or the 404 page. The privacy policy describes this list.
 */
const EXACT = new Set(["/", "/create", "/designs", "/about", "/contact", "/privacy", "/terms", "/refunds", "/wedding-invitation-website", "/nikah-invitation", "/mehndi-invitation"]);
const PREFIXES = ["/designs/", "/guides/"];

export function adsAllowed(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return EXACT.has(p) || PREFIXES.some((x) => p.startsWith(x));
}
