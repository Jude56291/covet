import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthBrandPanel } from "@/components/auth/brand-panel";
import { FormSkeleton } from "@/components/auth/form-skeleton";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="mx-auto grid max-w-page grid-cols-1 items-stretch gap-10 px-cpad pt-14 pb-5 lg:grid-cols-[1.05fr_.95fr]">
      <AuthBrandPanel className="hidden lg:flex" />

      <div className="flex flex-col justify-center rounded-2xl border border-line-soft bg-surface px-6 py-11 shadow-xs sm:px-11.5">
        <h1 className="m-0 font-display text-h1 font-extrabold leading-none tracking-heading text-ink">Welcome back</h1>
        <p className="mt-3 mb-7.5 font-sans text-body leading-normal text-muted">Sign in to your Covet account to continue.</p>

        <Suspense fallback={<FormSkeleton />}>
          <LoginForm variant="customer" />
        </Suspense>

        <p className="mt-7 text-center font-sans text-ui-lg leading-none text-muted">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-semibold">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
