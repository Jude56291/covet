import type { Metadata } from "next";
import { Hourglass, ShieldAlert } from "lucide-react";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AreaSkeleton } from "@/components/auth/area-skeleton";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Wordmark } from "@/components/wordmark";
import { requireRole } from "@/lib/auth/guards";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Store pending approval" };

export default function VendorPendingPage() {
  return (
    <Suspense fallback={<AreaSkeleton />}>
      <PendingStatus />
    </Suspense>
  );
}

async function PendingStatus() {
  const session = await requireRole("VENDOR");
  const vendor = await prisma.vendor.findUnique({
    where: { userId: session.user.id },
    select: { storeName: true, status: true, createdAt: true },
  });
  if (vendor?.status === "APPROVED") redirect("/vendor/dashboard");

  const suspended = vendor?.status === "SUSPENDED";
  const Icon = suspended ? ShieldAlert : Hourglass;

  return (
    <div className="flex min-h-screen flex-col bg-bg-dash">
      <header className="border-b border-line-soft bg-surface">
        <div className="mx-auto flex h-18 max-w-310 items-center px-8">
          <Wordmark href="/" size="text-h3" />
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-cpad py-14">
        <div className="w-full max-w-140 rounded-2xl border border-line-soft bg-surface p-10 text-center shadow-xs">
          <span
            className={`mx-auto flex size-14 items-center justify-center rounded-lg ${
              suspended ? "bg-error-bg text-error" : "bg-warning-bg text-warning"
            }`}
          >
            <Icon size={26} aria-hidden />
          </span>
          <span
            className={`mt-5 inline-flex rounded-full px-2.75 py-1.25 font-sans text-micro font-semibold leading-none ${
              suspended ? "bg-error-bg text-error" : "bg-warning-bg text-warning"
            }`}
          >
            {suspended ? "Suspended" : "Pending approval"}
          </span>
          <h1 className="mt-4 font-display text-h1 font-extrabold leading-[1.1] tracking-heading text-ink">
            {suspended ? "Your store is suspended" : "Your store is under review"}
          </h1>
          <p className="mx-auto mt-3 max-w-110 font-sans text-body leading-normal text-muted">
            {suspended
              ? "Your seller dashboard is unavailable while your store is suspended. Contact Covet support to resolve this."
              : "Thanks for registering. A Covet admin reviews every new store before it goes live. You'll get access to the seller dashboard as soon as you're approved."}
          </p>
          {vendor && (
            <div className="mx-auto mt-6 max-w-90 rounded-lg border border-line-soft bg-bg-subtle px-5 py-4 text-left">
              <div className="font-sans text-micro font-semibold uppercase leading-none tracking-caps text-muted-soft">Store</div>
              <div className="mt-2 font-display text-body font-bold leading-none text-ink">{vendor.storeName}</div>
              <div className="mt-1.5 font-sans text-ui leading-none text-muted">
                Submitted {vendor.createdAt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </div>
            </div>
          )}
          <div className="mt-7 flex justify-center">
            <SignOutButton />
          </div>
        </div>
      </main>
    </div>
  );
}
