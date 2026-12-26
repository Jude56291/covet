import type { Metadata } from "next";
import { ShoppingCart } from "lucide-react";
import { Suspense } from "react";
import { FormSkeleton } from "@/components/auth/form-skeleton";
import { LoginForm } from "@/components/auth/login-form";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { Wordmark } from "@/components/wordmark";

export const metadata: Metadata = { title: "Vendor sign in" };

/** VendorLogin.dc.html — split screen, brand left, form right. */
export default function VendorLoginPage() {
  return (
    <div className="flex min-h-screen bg-surface">
      <div className="relative hidden flex-1 flex-col justify-center overflow-hidden bg-bg-dash px-[7%] py-16 lg:flex">
        <div className="mb-15 flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-lg bg-iris-500 text-white">
            <ShoppingCart size={24} aria-hidden />
          </span>
          <Wordmark href="/" size="text-h1-lg" />
        </div>
        <h1 className="m-0 max-w-140 font-display text-hero font-extrabold leading-[1.05] tracking-display text-ink">
          Make Your Business <span className="text-iris-500">Profitable...</span>
        </h1>
        <p className="mt-6.5 mb-10 max-w-110 font-sans text-lead leading-relaxed text-muted">
          Reach thousands of shoppers across the Covet marketplace. Set up your store, list products, and grow — all from
          one seller dashboard.
        </p>
        <ImagePlaceholder className="aspect-video w-full max-w-130 rounded-xl" />
      </div>

      <div className="flex flex-1 items-center justify-center px-[7%] py-12">
        <div className="w-full max-w-110">
          <h2 className="m-0 font-display text-h1-lg font-extrabold leading-none tracking-heading text-ink">Sign in</h2>
          <div className="mt-4 mb-9 font-sans text-body-lg font-semibold leading-none text-ink">Welcome back to Vendor Login</div>
          <Suspense fallback={<FormSkeleton />}>
            <LoginForm variant="vendor" />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
