import type { Role, VendorStatus } from "@/lib/generated/prisma/enums";

/** Where each role lands after sign-in (and when it wanders into the wrong area). */
export function homeFor(role: Role, vendorStatus?: VendorStatus | null): string {
  switch (role) {
    case "ADMIN":
      return "/admin/dashboard";
    case "VENDOR":
      return vendorStatus === "APPROVED" ? "/vendor/dashboard" : "/vendor/pending";
    default:
      return "/dashboard";
  }
}

/** Login page for each role. */
export function loginFor(role: Role): string {
  switch (role) {
    case "ADMIN":
      return "/admin/login";
    case "VENDOR":
      return "/vendor/login";
    default:
      return "/login";
  }
}

/** Public auth pages: signed-in users are sent to their home instead. */
export const AUTH_PAGES = [
  "/login",
  "/register",
  "/vendor/login",
  "/vendor/register",
  "/admin/login",
] as const;
