import "server-only";
import type { Session } from "next-auth";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { Role } from "@/lib/generated/prisma/enums";
import { homeFor, loginFor } from "@/lib/auth/routes";

/**
 * Server-side role gates for protected layouts/pages. The proxy already redirects,
 * this is the second line of defense: never rely on the proxy alone.
 */
export async function requireRole(role: Role): Promise<Session> {
  const session = await auth();
  if (!session?.user) redirect(loginFor(role));
  if (session.user.role !== role) redirect(homeFor(session.user.role, session.user.vendorStatus));
  return session;
}

/** Vendor with an APPROVED store. Status is read from the DB, not trusted from the token. */
export async function requireApprovedVendor() {
  const session = await requireRole("VENDOR");
  const vendor = await prisma.vendor.findUnique({
    where: { userId: session.user.id },
    select: { id: true, storeName: true, slug: true, status: true },
  });
  if (!vendor || vendor.status !== "APPROVED") redirect("/vendor/pending");
  return { session, vendor };
}
