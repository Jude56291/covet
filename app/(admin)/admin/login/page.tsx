import type { Metadata } from "next";
import { ChartColumn, ClipboardList, Store } from "lucide-react";
import { Suspense } from "react";
import { AuthBrandPanel } from "@/components/auth/brand-panel";
import { FormSkeleton } from "@/components/auth/form-skeleton";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Admin sign in" };

const ADMIN_PERKS = [
  { icon: Store, text: "Review and approve new vendor stores" },
  { icon: ClipboardList, text: "Oversee every order across the marketplace" },
  { icon: ChartColumn, text: "Platform earnings, commission & tax reports" },
];

/** Styled after login.dc.html (brand panel + form card). Admins are seeded: no register link. */
export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center bg-bg-dash">
      <div className="mx-auto grid w-full max-w-page grid-cols-1 items-stretch gap-10 px-cpad py-14 lg:grid-cols-[1.05fr_.95fr]">
        <AuthBrandPanel
          className="hidden lg:flex"
          tagline="Covet Admin — run the marketplace: vendors, customers, catalog and orders."
          perks={ADMIN_PERKS}
        />
        <div className="flex flex-col justify-center rounded-2xl border border-line-soft bg-surface px-6 py-11 shadow-xs sm:px-11.5">
          <span className="mb-4 inline-flex self-start rounded-full bg-accent-bg px-2.75 py-1.25 font-sans text-micro font-semibold leading-none text-accent-fg">
            Admin
          </span>
          <h1 className="m-0 font-display text-h1 font-extrabold leading-none tracking-heading text-ink">Admin sign in</h1>
          <p className="mt-3 mb-7.5 font-sans text-body leading-normal text-muted">
            Sign in with your administrator account to manage Covet.
          </p>
          <Suspense fallback={<FormSkeleton />}>
            <LoginForm variant="admin" />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
