import type { Metadata } from "next";
import Link from "next/link";
import { AuthBrandPanel } from "@/components/auth/brand-panel";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = { title: "Create your account" };

export default function RegisterPage() {
  return (
    <div className="mx-auto grid max-w-page grid-cols-1 items-stretch gap-10 px-cpad pt-14 pb-5 lg:grid-cols-[1.05fr_.95fr]">
      <AuthBrandPanel className="hidden lg:flex" />

      <div className="flex flex-col justify-center rounded-2xl border border-line-soft bg-surface px-6 py-11 shadow-xs sm:px-11.5">
        <h1 className="m-0 font-display text-h1 font-extrabold leading-none tracking-heading text-ink">Create your account</h1>
        <p className="mt-3 mb-7.5 font-sans text-body leading-normal text-muted">Join Covet to shop across thousands of sellers.</p>

        <RegisterForm />

        <p className="mt-7 text-center font-sans text-ui-lg leading-none text-muted">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
