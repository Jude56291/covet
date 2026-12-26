import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { AUTH_PAGES, homeFor } from "@/lib/auth/routes";
import type { Role } from "@/lib/generated/prisma/enums";

/**
 * Route protection (Next 16 "proxy", formerly middleware). First line of defense only:
 * every protected layout/page re-checks the role on the server.
 *
 *  /dashboard/*        → CUSTOMER
 *  /vendor/dashboard/* → VENDOR with an APPROVED store (else /vendor/pending)
 *  /vendor/pending     → VENDOR
 *  /admin/* (not /admin/login) → ADMIN
 *
 * Signed-in users hitting the wrong area, or an auth page, go to THEIR home.
 * Signed-out users go to the matching login page with ?from= to come back.
 */

const within = (path: string, base: string) => path === base || path.startsWith(base + "/");

export default auth((req) => {
  const { pathname, search } = req.nextUrl;
  const user = req.auth?.user;
  const to = (path: string) => NextResponse.redirect(new URL(path, req.nextUrl));
  const toLogin = (login: string) => {
    const url = new URL(login, req.nextUrl);
    url.searchParams.set("from", pathname + search);
    return NextResponse.redirect(url);
  };
  const home = user ? homeFor(user.role, user.vendorStatus) : null;
  const gate = (role: Role, login: string) => {
    if (!user) return toLogin(login);
    if (user.role !== role) return to(home!);
    return null;
  };

  // Auth pages: already signed in → own home.
  if ((AUTH_PAGES as readonly string[]).includes(pathname)) {
    return user ? to(home!) : NextResponse.next();
  }

  if (within(pathname, "/dashboard")) {
    return gate("CUSTOMER", "/login") ?? NextResponse.next();
  }

  if (within(pathname, "/vendor/dashboard")) {
    const denied = gate("VENDOR", "/vendor/login");
    if (denied) return denied;
    return user!.vendorStatus === "APPROVED" ? NextResponse.next() : to("/vendor/pending");
  }

  if (within(pathname, "/vendor/pending")) {
    const denied = gate("VENDOR", "/vendor/login");
    if (denied) return denied;
    return user!.vendorStatus === "APPROVED" ? to("/vendor/dashboard") : NextResponse.next();
  }

  if (pathname === "/vendor") {
    return user?.role === "VENDOR" ? to(home!) : to("/vendor/login");
  }

  if (within(pathname, "/admin")) {
    const denied = gate("ADMIN", "/admin/login");
    if (denied) return denied;
    return pathname === "/admin" ? to("/admin/dashboard") : NextResponse.next();
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/login", "/register", "/dashboard/:path*", "/vendor/:path*", "/admin/:path*"],
};
