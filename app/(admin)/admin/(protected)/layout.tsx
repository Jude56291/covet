import { Suspense } from "react";
import { SellerShell } from "@/components/dashboard/seller-shell";
import { ShellSkeleton } from "@/components/dashboard/shell-skeleton";
import { requireRole } from "@/lib/auth/guards";
import { ADMIN_FIGURES } from "@/lib/dashboard/pending-figures";

/** Every /admin page except /admin/login: role must be ADMIN. Renders the admin shell. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: React.ReactNode }) {
  const { user } = await requireRole("ADMIN");
  return (
    <SellerShell
      area="admin"
      profile={{ name: user.name?.split(" ")[0] ?? "Admin", sub: "Master Admin" }}
      setupPercent={ADMIN_FIGURES.setupPercent}
      notifications={ADMIN_FIGURES.notifications}
      messages={ADMIN_FIGURES.messages}
    >
      {children}
    </SellerShell>
  );
}
