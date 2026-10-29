import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Next.js 16: this file replaces `middleware.ts`.
//
// OPTIMISTIC check only — it reads the presence of the session cookie without
// validating it. Real authorization lives in lib/dal.ts (requireUser), which
// every protected page and Server Action must still call.

const AUTH_PAGES = ["/login", "/signup"];

export default function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // The built-in image optimizer is unused (no next/image anywhere) and has
  // had serious security bugs in Next 16 (SSRF, RCE via SVG). Closing the
  // endpoint removes that attack surface entirely.
  if (pathname.startsWith("/_next/image")) {
    return new NextResponse("Not found", { status: 404 });
  }

  const hasSession = Boolean(getSessionCookie(req));

  if (!hasSession && (pathname.startsWith("/dashboard") || pathname.startsWith("/admin"))) {
    const url = new URL("/login", req.nextUrl);
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  if (hasSession && AUTH_PAGES.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/_next/image", "/dashboard/:path*", "/admin/:path*", "/login", "/signup", "/forgot-password", "/reset-password"],
};
