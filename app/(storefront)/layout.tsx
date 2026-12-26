import { QuickViewProvider } from "@/components/storefront/quick-view";
import { SiteFooter } from "@/components/storefront/site-footer";
import { SiteHeader } from "@/components/storefront/site-header";

/** Storefront shell (design system §9): utility bar → sticky header → mega-nav → content on --bg → footer. */
export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <QuickViewProvider>
      <div className="flex min-h-screen flex-col bg-bg">
        <SiteHeader />
        <main className="flex-1 pb-14">{children}</main>
        <SiteFooter />
      </div>
    </QuickViewProvider>
  );
}
