import { Suspense } from "react";
import { SellerShell } from "@/components/dashboard/seller-shell";
import { ShellSkeleton } from "@/components/dashboard/shell-skeleton";
import { requireApprovedVendor } from "@/lib/auth/guards";
import { VENDOR_FIGURES } from "@/lib/dashboard/pending-figures";
import { maskEmail } from "@/lib/format";

/** Vendor dashboard: role VENDOR and an APPROVED store (status re-read from the DB). */
export default function VendorDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: React.ReactNode }) {
  const { session, vendor } = await requireApprovedVendor();
  const fullName = session.user.name ?? vendor.storeName;
  const email = maskEmail(session.user.email);
  return (
    <SellerShell
      area="vendor"
      profile={{ name: fullName.split(" ")[0], sub: email }}
      menuHeader={{ name: fullName, sub: email }}
      storeHref={`/store/${vendor.slug}`}
      setupPercent={VENDOR_FIGURES.setupPercent}
      notifications={VENDOR_FIGURES.notifications}
      messages={VENDOR_FIGURES.messages}
    >
      {children}
    </SellerShell>
  );
}
