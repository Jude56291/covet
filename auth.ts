import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/auth/validation";
import type { Role, VendorStatus } from "@/lib/generated/prisma/enums";

const DAY = 60 * 60 * 24;
const REMEMBER_MAX_AGE = 30 * DAY;
const SHORT_MAX_AGE = DAY;
/** How often a vendor's store status is re-read from the DB (seconds). */
const VENDOR_STATUS_TTL = 30;

// Compared against when the email is unknown, so a miss costs the same time as a
// wrong password and response timing does not reveal which emails exist.
const DUMMY_HASH = "$2b$12$UMol5cGky4RnBFNTjuBTOei.onS9Z3fSC/a3YNdDRyse.WoEDVv1S";

const now = () => Math.floor(Date.now() / 1000);

/**
 * What Covet stores in the JWT. (Module augmentation of the JWT interface does not
 * reach @auth/core under pnpm, so the shape is declared and applied here.)
 */
type CovetToken = {
  sub?: string;
  role: Role;
  vendorId: string | null;
  vendorStatus: VendorStatus | null;
  remember: boolean;
  /** Epoch seconds of the original sign-in. */
  loginAt: number;
  /** Epoch seconds of the last vendor-status refresh from the DB. */
  checkedAt: number;
};

export const { handlers, auth, signIn, signOut, unstable_update } = NextAuth({
  // Present for completeness; with Credentials + JWT it stores nothing.
  adapter: PrismaAdapter(prisma as unknown as Parameters<typeof PrismaAdapter>[0]),
  session: { strategy: "jwt", maxAge: REMEMBER_MAX_AGE },
  trustHost: true,
  logger: {
    // A wrong password is an expected outcome, not a server error worth a stack trace.
    error(error) {
      if (error.name === "CredentialsSignin") return;
      console.error("[auth]", error);
    },
  },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        remember: { label: "Remember me", type: "text" },
      },
      async authorize(raw) {
        const parsed = loginSchema.safeParse({
          email: raw?.email,
          password: raw?.password,
          remember: raw?.remember === "true",
        });
        if (!parsed.success) return null;
        const { email, password, remember } = parsed.data;

        const user = await prisma.user.findUnique({
          where: { email },
          include: { vendor: { select: { id: true, status: true } } },
        });

        const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
        if (!user || !valid) return null; // same generic failure either way

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          vendorId: user.vendor?.id ?? null,
          vendorStatus: user.vendor?.status ?? null,
          remember,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token: jwt, user, trigger }) {
      const token = jwt as typeof jwt & CovetToken;
      if (user) {
        // First call after sign-in.
        token.sub = user.id;
        token.role = user.role;
        token.vendorId = user.vendorId;
        token.vendorStatus = user.vendorStatus;
        token.remember = user.remember ?? false;
        token.loginAt = now();
        token.checkedAt = now();
        return token;
      }

      // Sessions without "Remember me" end after one day.
      if (!token.remember && now() - token.loginAt > SHORT_MAX_AGE) return null;

      // Profile edits call unstable_update(). The client can also hit this trigger, so
      // never copy its payload: re-read the fields from the DB instead.
      if (trigger === "update") {
        const fresh = await prisma.user.findUnique({ where: { id: token.sub }, select: { name: true, email: true } });
        if (!fresh) return null;
        token.name = fresh.name;
        token.email = fresh.email;
      }

      // Keep the vendor's store status fresh so an admin approval (or suspension)
      // takes effect without the vendor signing out and back in. Non-approved vendors
      // are re-checked on every request (so approval is instant and the pending page
      // can never bounce against a stale token); approved ones every VENDOR_STATUS_TTL.
      const stale =
        token.vendorStatus !== "APPROVED" || now() - (token.checkedAt ?? 0) > VENDOR_STATUS_TTL;
      if (token.role === "VENDOR" && stale) {
        const vendor = await prisma.vendor.findUnique({
          where: { userId: token.sub },
          select: { id: true, status: true },
        });
        token.vendorId = vendor?.id ?? null;
        token.vendorStatus = vendor?.status ?? null;
        token.checkedAt = now();
      }

      return token;
    },
    session({ session, token: jwt }) {
      const token = jwt as typeof jwt & CovetToken;
      session.user.id = token.sub!;
      session.user.role = token.role;
      session.user.vendorId = token.vendorId;
      session.user.vendorStatus = token.vendorStatus;
      return session;
    },
  },
});
