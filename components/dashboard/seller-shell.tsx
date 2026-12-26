"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChartColumn,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe,
  House,
  LayoutDashboard,
  Lock,
  LogOut,
  Maximize,
  Menu,
  MessageSquare,
  Monitor,
  Package,
  Search,
  Send,
  Settings,
  ShoppingBag,
  ShoppingCart,
  SlidersVertical,
  SquareCheckBig,
  User,
  Users,
  Volume1,
  type LucideIcon,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { signOutAction } from "@/lib/auth/actions";

type Area = "vendor" | "admin";
type NavItem = { href: string; label: string; icon: LucideIcon };

const RAIL: Record<Area, NavItem[]> = {
  vendor: [
    { href: "/vendor/dashboard", label: "Dashboard", icon: House },
    { href: "/vendor/products", label: "Products", icon: Package },
    { href: "/vendor/orders", label: "Orders", icon: ShoppingBag },
    { href: "/vendor/withdrawals", label: "Withdrawals", icon: Send },
    { href: "/vendor/coupons", label: "Promotions", icon: Volume1 },
    { href: "/vendor/reports", label: "Reports", icon: ChartColumn },
    { href: "/vendor/reviews", label: "Customers & reviews", icon: Users },
    { href: "/vendor/settings", label: "Store settings", icon: SlidersVertical },
  ],
  admin: [
    { href: "/admin/dashboard", label: "Dashboard", icon: House },
    { href: "/admin/products", label: "Products", icon: Package },
    { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
    { href: "/admin/notifications", label: "Push notifications", icon: Send },
    { href: "/admin/promotions", label: "Promotions", icon: Volume1 },
    { href: "/admin/reports", label: "Reports", icon: ChartColumn },
    { href: "/admin/customers", label: "Users", icon: Users },
    { href: "/admin/settings", label: "Business settings", icon: SlidersVertical },
  ],
};

const SIDEBAR: Record<Area, NavItem[]> = {
  vendor: [
    { href: "/vendor/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/vendor/pos", label: "POS", icon: Monitor },
  ],
  admin: [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/pos", label: "POS", icon: Monitor },
  ],
};

const MENU: Record<Area, NavItem[]> = {
  vendor: [
    { href: "/vendor/profile", label: "Profile Setting", icon: User },
    { href: "/vendor/change-password", label: "Change Password", icon: Lock },
  ],
  admin: [
    { href: "/admin/profile", label: "Profile", icon: User },
    { href: "/admin/settings", label: "Settings", icon: Settings },
  ],
};

type Props = {
  area: Area;
  /** Pill label + sub line in the topbar (e.g. "James" / masked email). */
  profile: { name: string; sub: string };
  /** Vendor menu header (full name + masked email). */
  menuHeader?: { name: string; sub: string };
  /** Vendor only: their public store page (globe button). */
  storeHref?: string;
  setupPercent: number;
  notifications: number;
  messages: number;
  children: ReactNode;
};

const within = (path: string, href: string) => path === href || path.startsWith(href + "/");

/** "/vendor/change-password" → "Change Password" */
const crumb = (path: string) =>
  (path.split("/").filter(Boolean).at(-1) ?? "dashboard").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * Seller / Admin shell (design system §9): dark icon rail + white sidebar + sticky topbar,
 * content on --bg-dash. Mirrors vendordashboard.dc.html / AdminDashboard.dc.html.
 */
export function SellerShell(props: Props) {
  const { area, children } = props;
  const pathname = usePathname();
  const [open, setOpen] = useState(true); // ≥lg: rail + sidebar visible
  const [mobileOpen, setMobileOpen] = useState(false); // <lg: overlay drawer

  const toggle = () => {
    if (window.matchMedia("(min-width: 1024px)").matches) setOpen((o) => !o);
    else setMobileOpen((o) => !o);
  };
  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="flex min-h-screen bg-bg-dash">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={closeMobile}
          className="fixed inset-0 z-40 cursor-default bg-ink/55 backdrop-blur-[3px] lg:hidden"
        />
      )}

      <div
        className={[
          "h-screen flex-none",
          mobileOpen ? "fixed inset-y-0 left-0 z-50 flex" : "hidden",
          open ? "lg:sticky lg:top-0 lg:flex" : "lg:hidden",
        ].join(" ")}
      >
        {/* icon rail */}
        <nav aria-label="Sections" className="flex h-full w-rail flex-col items-center gap-2 bg-ink py-4">
          <span className="mb-3.5 flex size-9.5 items-center justify-center rounded-md bg-iris-500 text-white">
            <ShoppingCart size={20} strokeWidth={2} aria-hidden />
          </span>
          {RAIL[area].map(({ href, label, icon: Icon }) => {
            const active = within(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                title={label}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                onClick={closeMobile}
                className={`flex size-10 items-center justify-center rounded-md transition-all duration-200 ${
                  active ? "bg-iris-500 text-white hover:text-white" : "text-on-dark-muted hover:bg-white/6 hover:text-white"
                }`}
              >
                <Icon size={20} strokeWidth={1.9} aria-hidden />
              </Link>
            );
          })}
        </nav>

        {/* sidebar */}
        <aside className="h-full w-sidebar overflow-y-auto border-r border-line bg-surface px-4 py-5">
          <div
            className={`flex items-center gap-2.5 border-b border-line-soft px-2 ${
              area === "admin" ? "mb-3.5 pb-4.5" : "mb-4 pb-5"
            }`}
          >
            <span className="flex size-8.5 items-center justify-center rounded-md bg-iris-50 text-iris-500">
              <House size={18} strokeWidth={2} aria-hidden />
            </span>
            <span className="font-display text-lead font-bold leading-none text-ink">Home</span>
          </div>
          <div className="mb-2.5 px-2 font-sans text-micro font-semibold uppercase leading-none tracking-caps text-muted-soft">
            Overview
          </div>
          <div className="flex flex-col gap-0.75">
            {SIDEBAR[area].map(({ href, label, icon: Icon }) => {
              const active = within(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMobile}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-2.75 rounded-md px-3 py-2.5 font-sans text-ui-lg leading-none transition-colors duration-150 ${
                    active
                      ? "bg-iris-50 font-semibold text-iris-500 hover:text-iris-500"
                      : "font-medium text-ink-soft hover:bg-field hover:text-ink-soft"
                  }`}
                >
                  <Icon size={17} strokeWidth={1.9} aria-hidden />
                  <span>{label}</span>
                </Link>
              );
            })}
          </div>
          <SetupGuide percent={props.setupPercent} />
        </aside>
      </div>

      {/* main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar {...props} open={open} onToggle={toggle} />
        {children}
      </div>
    </div>
  );
}

function SetupGuide({ percent }: { percent: number }) {
  return (
    <div className="mt-5.5 rounded-lg bg-linear-135 from-iris-500 to-iris-700 p-4 text-white">
      <div className="flex items-center gap-2.5">
        <span className="flex size-8.5 flex-none items-center justify-center rounded-md bg-white/16">
          <SquareCheckBig size={18} strokeWidth={2} aria-hidden />
        </span>
        <div>
          <div className="font-display text-ui font-semibold leading-none">Setup Guide</div>
          <div className="mt-1.25 font-sans text-micro leading-none text-white/75">{percent}% Complete</div>
        </div>
      </div>
      <div
        role="progressbar"
        aria-label="Setup progress"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20"
      >
        <div className="h-full rounded-full bg-white" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

const iconBtn =
  "relative flex size-9.5 cursor-pointer items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors duration-150 hover:bg-field hover:text-iris-500";

function Topbar({ area, profile, menuHeader, storeHref, notifications, messages, open, onToggle }: Props & { open: boolean; onToggle: () => void }) {
  const breadcrumb = crumb(usePathname());
  const home = area === "vendor" ? "/" : "/admin/dashboard";
  const fullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.();
  };

  return (
    <header className="sticky top-0 z-30 flex h-topbar items-center gap-4 border-b border-line bg-surface px-6.5">
      <button
        type="button"
        onClick={onToggle}
        aria-label="Toggle sidebar"
        className="flex size-7.5 flex-none cursor-pointer items-center justify-center rounded-sm border border-line bg-surface text-muted transition-colors hover:bg-field"
      >
        <ChevronLeft size={15} strokeWidth={2} aria-hidden className={open ? "hidden lg:block" : "hidden"} />
        <Menu size={15} strokeWidth={2} aria-hidden className={open ? "lg:hidden" : ""} />
      </button>

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-sans text-ui font-medium leading-none">
        <Link href={home} className="text-iris-500">
          Home
        </Link>
        <ChevronRight size={14} strokeWidth={2} className="text-line-strong" aria-hidden />
        <span className="text-muted" aria-current="page">
          {breadcrumb}
        </span>
      </nav>

      {area === "admin" && (
        <form
          role="search"
          action="/admin/search"
          className="ml-3.5 hidden h-10 max-w-105 flex-1 items-center overflow-hidden rounded-md border border-line bg-field transition-[border-color,box-shadow] focus-within:border-iris-500 focus-within:ring-3 focus-within:ring-iris-100 md:flex"
        >
          <span className="px-3 text-muted-soft">
            <Search size={16} strokeWidth={2} aria-hidden />
          </span>
          <input
            name="q"
            aria-label="Search menu"
            placeholder="Search Menu..."
            className="min-w-0 flex-1 border-none bg-transparent px-1 font-sans text-ui leading-none text-ink outline-none"
          />
        </form>
      )}

      <div className="ml-auto flex items-center gap-2">
        {storeHref && (
          <Link href={storeHref} aria-label="Visit store" title="Visit store" className={`${iconBtn} max-sm:hidden`}>
            <Globe size={18} strokeWidth={1.9} aria-hidden />
          </Link>
        )}
        <Link href={`/${area}/notifications`} aria-label={`Notifications${notifications ? `, ${notifications} unread` : ""}`} className={iconBtn}>
          <Bell size={18} strokeWidth={1.9} aria-hidden />
          {notifications > 0 && <Count tone="error">{notifications}</Count>}
        </Link>
        <Link href={`/${area}/support`} aria-label={`Support inbox${messages ? `, ${messages} unread` : ""}`} className={`${iconBtn} max-sm:hidden`}>
          <MessageSquare size={18} strokeWidth={1.9} aria-hidden />
          {messages > 0 && <Count tone="iris">{messages}</Count>}
        </Link>
        <button type="button" onClick={fullscreen} aria-label="Fullscreen" className={`${iconBtn} max-md:hidden`}>
          <Maximize size={17} strokeWidth={2} aria-hidden />
        </button>
        <ProfileMenu area={area} profile={profile} menuHeader={menuHeader} />
      </div>
    </header>
  );
}

function Count({ tone, children }: { tone: "error" | "iris"; children: ReactNode }) {
  return (
    <span
      className={`absolute -top-1.25 -right-1.25 h-4.25 min-w-4.25 rounded-full px-1 text-center font-sans text-badge font-semibold leading-4.25 text-white ${
        tone === "error" ? "bg-error-solid" : "bg-iris-500"
      }`}
    >
      {children}
    </span>
  );
}

function Avatar({ className }: { className: string }) {
  return (
    <span className={`flex flex-none items-center justify-center bg-linear-135 from-iris-100 to-iris-50 text-iris-500 ${className}`}>
      <User size={18} strokeWidth={2} aria-hidden />
    </span>
  );
}

/** Opens on hover or click; the wrapper's padding-top is the bridge to the panel. */
function ProfileMenu({ area, profile, menuHeader }: Pick<Props, "area" | "profile" | "menuHeader">) {
  const [open, setOpen] = useState(false);
  const item =
    "flex items-center gap-2.75 rounded-md px-3.5 py-2.5 font-sans text-ui-lg font-medium leading-none text-ink-soft transition-colors hover:bg-iris-50 hover:text-iris-500";

  return (
    <div
      className="relative ml-1.5"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        // Open only: with a mouse, hover has already opened it, and a toggle would close it.
        // Escape, moving the pointer away or focus leaving the menu closes it.
        onClick={() => setOpen(true)}
        className="flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-line bg-surface pr-2 pl-1.5 transition-colors hover:bg-field"
      >
        <Avatar className="size-8.5 rounded-full" />
        <span className="text-left max-sm:hidden">
          <span className="block font-display text-ui font-semibold leading-none text-ink">{profile.name}</span>
          <span className="mt-1 block font-sans text-micro leading-none text-muted-soft">{profile.sub}</span>
        </span>
        <ChevronDown size={15} strokeWidth={2} className="text-muted" aria-hidden />
      </button>

      <div
        className={`absolute top-full right-0 z-60 pt-2.5 transition-[opacity,transform,visibility] duration-150 ${
          area === "vendor" ? "w-59" : "w-55"
        } ${open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1.5 opacity-0"}`}
      >
        <div role="menu" className="rounded-lg border border-line-soft bg-surface p-1.5 shadow-lg">
          {menuHeader && (
            <div className="mb-1.5 flex items-center gap-2.75 border-b border-line-soft px-3.5 py-3">
              <Avatar className="size-9.5 rounded-md" />
              <div className="min-w-0">
                <div className="truncate font-display text-ui-lg font-bold leading-none text-ink">{menuHeader.name}</div>
                <div className="mt-1.25 font-sans text-micro leading-none text-muted-soft">{menuHeader.sub}</div>
              </div>
            </div>
          )}
          {MENU[area].map(({ href, label, icon: Icon }) => (
            <Link key={href} role="menuitem" href={href} className={item}>
              <Icon size={17} strokeWidth={1.9} aria-hidden />
              {label}
            </Link>
          ))}
          <form action={signOutAction}>
            <button
              type="submit"
              role="menuitem"
              className="mt-0.5 flex w-full cursor-pointer items-center gap-2.75 rounded-md border-t border-line-soft px-3.5 pt-3 pb-2.5 font-sans text-ui-lg font-semibold leading-none text-error-solid transition-colors hover:bg-error-bg"
            >
              <LogOut size={17} strokeWidth={1.9} aria-hidden />
              Logout
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
