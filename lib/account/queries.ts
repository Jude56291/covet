import "server-only";
import { cache } from "react";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/prisma";

/** The signed-in customer's own profile (memoized per request: sidebar + page share it). */
export const getMyProfile = cache(async () => {
  const session = await requireRole("CUSTOMER");
  const me = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, email: true, phone: true },
  });
  return me ?? { name: session.user.name ?? "", email: session.user.email ?? "", phone: null };
});
