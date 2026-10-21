import "server-only";

/**
 * Whether this process is serving the live public site. Analytics and ad tags
 * key off this, and they fail silently when it is wrong, so it is an explicit
 * flag rather than a guess from NODE_ENV (which is "production" on every
 * host, including staging). Set at BUILD time as well as runtime — the root
 * layout is prerendered.
 */
export const isLiveSite = process.env.APP_ENV === "production";
