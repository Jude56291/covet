"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { unstable_update } from "@/auth";
import { requireRole } from "@/lib/auth/guards";
import { toFieldErrors, type FieldErrors } from "@/lib/auth/validation";
import { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { profileSchema, type ProfileInput } from "./validation";

export type ProfileResult = { ok: true } | { ok: false; error?: string; fieldErrors?: FieldErrors };

const EMAIL_TAKEN = "An account with this email already exists.";

/** Saves the signed-in customer's own profile. The user id comes from the session only. */
export async function updateProfileAction(input: ProfileInput): Promise<ProfileResult> {
  const session = await requireRole("CUSTOMER");
  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) return { ok: false, fieldErrors: toFieldErrors(parsed.error) };
  const { firstName, lastName, phone, email, password } = parsed.data;

  try {
    const taken = await prisma.user.findFirst({
      where: { email, NOT: { id: session.user.id } },
      select: { id: true },
    });
    if (taken) return { ok: false, fieldErrors: { email: EMAIL_TAKEN } };

    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name: [firstName, lastName].filter(Boolean).join(" "),
        email,
        phone: phone ? `+1 ${phone}` : null,
        ...(password ? { passwordHash: await bcrypt.hash(password, 12) } : {}),
      },
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return { ok: false, fieldErrors: { email: EMAIL_TAKEN } };
    }
    console.error("[account] profile update failed:", err instanceof Error ? err.message : err);
    return { ok: false, error: "We couldn't save your profile. Please try again." };
  }

  // Refresh name/email in the session token (the jwt callback re-reads them from the DB).
  await unstable_update({});
  revalidatePath("/dashboard", "layout");
  return { ok: true };
}
