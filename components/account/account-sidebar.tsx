"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Heart,
  LifeBuoy,
  LogOut,
  Mail,
  MapPin,
  Package,
  RefreshCw,
  Share2,
  Ticket,
  Truck,
  User,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { signOutAction } from "@/lib/auth/actions";
import { useWishlist } from "@/lib/store/shop";

type Item = { href: string; label: string; icon: LucideIcon; badge?: "wishlist" };

const NAV: Item[] = [
  { href: "/dashboard", label: "Profile Info", icon: User },
  { href: "/dashboard/orders", label: "My Orders", icon: Package },
  { href: "/dashboard/restock-requests", label: "Restock Requests", icon: RefreshCw },
  { href: "/dashboard/wishlist", label: "Wish List", icon: Heart, badge: "wishlist" },
  { href: "/dashboard/wallet", label: "My Wallet", icon: Wallet },
  { href: "/dashboard/loyalty", label: "My Loyalty Point", icon: Award },
  { href: "/dashboard/inbox", label: "Inbox", icon: Mail },
  { href: "/dashboard/addresses", label: "My Address", icon: MapPin },
  { href: "/dashboard/support", label: "Support Ticket", icon: LifeBuoy },
  { href: "/dashboard/refer", label: "Refer & Earn", icon: Share2 },
  { href: "/dashboard/coupons", label: "Coupons", icon: Ticket },
  { href: "/dashboard/track-order", label: "Track Order", icon: Truck },
];

/** Customer account sidebar (userdashboard.dc.html). */
export function AccountSidebar({ name, email }: { name: string; email: string }) {
  const pathname = usePathname();
  const wishlist = useWishlist();
  const isActive = (href: string) => (href === "/dashboard" ? pathname === href : pathname === href || pathname.startsWith(href + "/"));

  return (
    <aside className="rounded-xl border border-line-soft bg-surface p-3.5 shadow-xs lg:sticky lg:top-24">
      <div className="mb-2 flex items-center gap-3.25 border-b border-line-soft px-3 pt-3 pb-4">
        <span className="flex size-11.5 flex-none items-center justify-center rounded-lg bg-linear-135 from-iris-100 to-iris-50 text-iris-500">
          <User size={24} strokeWidth={1.9} aria-hidden />
        </span>
        <div className="min-w-0">
          <div className="truncate font-display text-body-lg font-bold leading-[1.1] text-ink">{name}</div>
          <div className="mt-1.25 truncate font-sans text-meta leading-none text-muted-soft">{email}</div>
        </div>
      </div>

      <nav aria-label="Account" className="flex flex-col gap-0.5">
        {NAV.map(({ href, label, icon: Icon, badge }) => {
          const active = isActive(href);
          const count = badge === "wishlist" ? wishlist.count : 0;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-md px-3.5 py-2.75 font-sans text-ui-lg leading-none transition-colors duration-150 ${
                active ? "bg-iris-50 font-semibold text-iris-500 hover:text-iris-500" : "font-medium text-ink-soft hover:bg-field hover:text-ink-soft"
              }`}
            >
              <span
                className={`flex size-7.5 flex-none items-center justify-center rounded-sm ${
                  active ? "bg-iris-500 text-white" : "bg-field text-muted"
                }`}
              >
                <Icon size={18} strokeWidth={1.9} aria-hidden />
              </span>
              <span className="flex-1">{label}</span>
              {count > 0 && (
                <span className="flex h-5.5 min-w-5.5 items-center justify-center rounded-full bg-iris-100 px-1.75 font-sans text-micro font-semibold leading-none text-accent-fg">
                  {count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-2.5 border-t border-line-soft px-3 py-3.5">
        <form action={signOutAction}>
          <button
            type="submit"
            className="flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 font-sans text-ui-lg font-semibold leading-none text-error-solid transition-colors duration-150 hover:bg-error-bg"
          >
            <LogOut size={18} strokeWidth={2} aria-hidden />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
