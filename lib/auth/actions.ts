"use server";

import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { auth, signIn, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/lib/generated/prisma/client";
import { homeFor, loginFor } from "@/lib/auth/routes";
import { slugify } from "@/lib/slug";
import {
  customerRegisterSchema,
  loginSchema,
  toFieldErrors,
  vendorRegisterSchema,
  type CustomerRegisterInput,
  type FieldErrors,
  type LoginInput,
  type VendorRegisterInput,
} from "@/lib/auth/validation";

export type ActionResult = { ok: false; error?: string; fieldErrors?: FieldErrors };

const BCRYPT_COST = 12;
const INVALID_LOGIN = "Invalid email or password.";
const SERVER_ERROR = "Something went wrong on our side. Please try again.";
const EMAIL_TAKEN = "An account with this email already exists.";

function isUniqueViolation(err: unknown): err is Prisma.PrismaClientKnownRequestError {
  return err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002";
}

class InvalidCredentials extends Error {}

/**
 * Signs in with Credentials without letting Auth.js redirect (we pick the target by role).
 * With `redirect: false`, a rejected login does NOT throw: Auth.js returns its error-page
 * URL (`…?error=CredentialsSignin`). Treat that as failure explicitly.
 */
async function credentialsSignIn(email: string, password: string, remember: boolean) {
  const url: string = await signIn("credentials", {
    email,
    password,
    remember: String(remember),
    redirect: false,
  });
  if (new URL(url, "http://localhost").searchParams.has("error")) throw new InvalidCredentials();
}

/** Only follow ?from= when it is a local path inside the signed-in role's own area. */
function safeFrom(from: string | undefined, home: string): string | null {
  if (!from || !from.startsWith("/") || from.startsWith("//")) return null;
  const area = home.split("/").slice(0, 2).join("/"); // "/dashboard" | "/vendor" | "/admin"
  if (home.startsWith("/vendor/pending")) return null;
  return from === area || from.startsWith(area + "/") ? from : null;
}

// ───────────────────────── Login ─────────────────────────

export async function loginAction(input: LoginInput, from?: string): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return { ok: false, fieldErrors: toFieldErrors(parsed.error) };
  const { email, password, remember } = parsed.data;

  try {
    await credentialsSignIn(email, password, remember);
  } catch (err) {
    if (err instanceof InvalidCredentials || err instanceof AuthError) return { ok: false, error: INVALID_LOGIN };
    console.error("[auth] login failed:", err instanceof Error ? err.message : err);
    return { ok: false, error: SERVER_ERROR };
  }

  // The new session cookie isn't readable in this same request, so look the role up.
  const user = await prisma.user.findUnique({
    where: { email },
    select: { role: true, vendor: { select: { status: true } } },
  });
  if (!user) return { ok: false, error: INVALID_LOGIN };

  const home = homeFor(user.role, user.vendor?.status);
  redirect(safeFrom(from, home) ?? home);
}

// ───────────────────────── Customer registration ─────────────────────────

export async function registerCustomerAction(input: CustomerRegisterInput): Promise<ActionResult> {
  const parsed = customerRegisterSchema.safeParse(input);
  if (!parsed.success) return { ok: false, fieldErrors: toFieldErrors(parsed.error) };
  const { name, email, password } = parsed.data;

  try {
    const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (existing) return { ok: false, fieldErrors: { email: EMAIL_TAKEN } };

    const passwordHash = await bcrypt.hash(password, BCRYPT_COST);
    await prisma.user.create({ data: { name, email, passwordHash, role: "CUSTOMER" } });
  } catch (err) {
    if (isUniqueViolation(err)) return { ok: false, fieldErrors: { email: EMAIL_TAKEN } };
    console.error("[auth] customer registration failed:", err instanceof Error ? err.message : err);
    return { ok: false, error: SERVER_ERROR };
  }

  try {
    await credentialsSignIn(email, password, true);
  } catch {
    // Account exists; let them sign in manually.
    redirect("/login");
  }
  redirect("/dashboard");
}

// ───────────────────────── Vendor registration ─────────────────────────

async function uniqueSlug(storeName: string): Promise<string> {
  const base = slugify(storeName, "store");
  const taken = await prisma.vendor.findMany({
    where: { slug: { startsWith: base } },
    select: { slug: true },
  });
  const set = new Set(taken.map((t) => t.slug));
  if (!set.has(base)) return base;
  for (let i = 2; ; i++) if (!set.has(`${base}-${i}`)) return `${base}-${i}`;
}

export async function registerVendorAction(input: VendorRegisterInput): Promise<ActionResult> {
  const parsed = vendorRegisterSchema.safeParse(input);
  if (!parsed.success) return { ok: false, fieldErrors: toFieldErrors(parsed.error) };
  const { name, email, phone, password, storeName } = parsed.data;

  try {
    const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (existing) return { ok: false, fieldErrors: { email: EMAIL_TAKEN } };

    const passwordHash = await bcrypt.hash(password, BCRYPT_COST);
    const slug = await uniqueSlug(storeName);

    // User + store are created together or not at all.
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: { name, email, phone: `+1 ${phone}`, passwordHash, role: "VENDOR" },
      });
      await tx.vendor.create({ data: { userId: user.id, storeName, slug, status: "PENDING" } });
    });
  } catch (err) {
    if (isUniqueViolation(err)) {
      // Driver adapters nest the constraint info differently, so search the whole meta.
      const target = JSON.stringify(err.meta ?? {});
      return target.includes("slug")
        ? { ok: false, error: "That store name was just taken. Please try again." }
        : { ok: false, fieldErrors: { email: EMAIL_TAKEN } };
    }
    console.error("[auth] vendor registration failed:", err instanceof Error ? err.message : err);
    return { ok: false, error: SERVER_ERROR };
  }

  try {
    await credentialsSignIn(email, password, true);
  } catch {
    redirect("/vendor/login");
  }
  redirect("/vendor/pending");
}

// ───────────────────────── Sign-out ─────────────────────────

export async function signOutAction(): Promise<void> {
  const session = await auth();
  await signOut({ redirectTo: loginFor(session?.user.role ?? "CUSTOMER") });
}
