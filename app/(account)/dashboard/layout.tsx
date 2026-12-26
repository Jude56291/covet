import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Suspense } from "react";
import { AccountSidebar } from "@/components/account/account-sidebar";
import { ProfileSkeleton, SidebarSkeleton } from "@/components/account/profile-skeleton";
import { HelpCards } from "@/components/help-cards";
import { SiteFooter } from "@/components/storefront/site-footer";
import { SiteHeader } from "@/components/storefront/site-header";
import { getMyProfile } from "@/lib/account/queries";
import { requireRole } from "@/lib/auth/guards";

const wrap = "mx-auto max-w-page px-cpad";

/**
 * Customer dashboard shell (design system §9, userdashboard.dc.html): storefront header
 * and footer, account sidebar + white content card, help cards.
 * Role must be CUSTOMER (proxy redirects first; the guards here are defense in depth).
 */
export default function CustomerDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <SiteHeader />
      <main className="flex-1 pb-14">
        <nav aria-label="Breadcrumb" className={`${wrap} flex items-center gap-2 pt-5.5 font-sans text-ui leading-none text-muted-soft`}>
          <Link href="/" className="text-muted hover:text-iris-500">
            Home
          </Link>
          <ChevronRight size={14} strokeWidth={2} className="text-line-strong" aria-hidden />
          <span className="font-semibold text-ink" aria-current="page">
            My Dashboard
          </span>
        </nav>

        <div className={`${wrap} grid grid-cols-1 items-start gap-6 pt-5 lg:grid-cols-[300px_1fr]`}>
          <Suspense fallback={<SidebarSkeleton />}>
            <Sidebar />
          </Suspense>
          <Suspense fallback={<ProfileSkeleton />}>
            <Gate>{children}</Gate>
          </Suspense>
        </div>

        <section className={`${wrap} pt-14`}>
          <HelpCards />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

async function Sidebar() {
  const me = await getMyProfile();
  return <AccountSidebar name={me.name} email={me.email} />;
}

async function Gate({ children }: { children: React.ReactNode }) {
  await requireRole("CUSTOMER");
  return <>{children}</>;
}
