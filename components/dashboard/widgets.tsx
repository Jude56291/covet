import Link from "next/link";
import {
  Check,
  CircleAlert,
  CircleCheckBig,
  CircleX,
  Clock,
  Package,
  RotateCcw,
  ShoppingCart,
  Star,
  Store,
  Truck,
  User,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { ProductImage } from "@/components/storefront/product-image";
import { money } from "@/lib/format";
import type { DeliveryMan, OrderStatusCounts, OrderStatusKey, RatedProduct, TopProduct } from "@/lib/dashboard/types";
import { ORDER_STATUSES } from "@/lib/dashboard/types";

// ───────────────────────── layout ─────────────────────────

/** Content column inside the seller/admin shell. */
export function DashboardBody({ wide = false, children }: { wide?: boolean; children: ReactNode }) {
  return (
    <main className={`mx-auto flex w-full flex-col gap-5.5 p-4 sm:p-6.5 ${wide ? "max-w-320" : "max-w-310"}`}>{children}</main>
  );
}

export function PageHeading({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="m-0 font-display text-h3 font-extrabold leading-[1.1] tracking-heading text-ink">{title}</h1>
        <p className="mt-3 font-sans text-body leading-none text-muted">Monitor your business analytics and statistics.</p>
      </div>
      {action}
    </div>
  );
}

/** Primary section card with a 30px iris icon tile + 17px title. */
export function SectionCard({
  title,
  icon: Icon,
  action,
  className = "",
  children,
}: {
  title: string;
  icon: LucideIcon;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={`rounded-xl border border-line-soft bg-surface px-6.5 py-6 shadow-xs ${className}`}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7.5 items-center justify-center rounded-sm bg-iris-50 text-iris-500">
            <Icon size={17} strokeWidth={2} aria-hidden />
          </span>
          <h2 className="font-display text-price font-bold leading-none text-ink">{title}</h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

/** "Overall Statistics" / "This Year Statistics" pill shown beside Business Analytics. */
export function ScopePill({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-10 items-center gap-2 rounded-md border border-line px-3.5 font-sans text-ui font-medium leading-none text-ink-soft">
      {children}
    </span>
  );
}

const TILE_TONE = {
  iris: "bg-iris-50 text-iris-500",
  warning: "bg-warning-bg text-warning-solid",
  error: "bg-error-bg text-error-solid",
  star: "bg-warning-bg text-warning-solid",
} as const;

/**
 * Secondary panel (product lists, stores, people). `tile` = vendor style (28px tinted
 * icon tile, 16px title); `bare` = admin style (18px icon, 15px title).
 */
export function Panel({
  title,
  icon,
  href,
  variant = "tile",
  tone = "iris",
  children,
}: {
  title: string;
  icon: ReactNode;
  href: string;
  variant?: "tile" | "bare";
  tone?: keyof typeof TILE_TONE;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-line-soft bg-surface px-6 py-5.5 shadow-xs">
      <div className={`flex items-center justify-between ${variant === "tile" ? "mb-4.5" : "mb-4"}`}>
        <div className={`flex items-center ${variant === "tile" ? "gap-2.5" : "gap-2.25"}`}>
          {variant === "tile" ? (
            <span className={`flex size-7 items-center justify-center rounded-sm ${TILE_TONE[tone]}`}>{icon}</span>
          ) : (
            icon
          )}
          <h3 className={`font-display font-bold leading-none text-ink ${variant === "tile" ? "text-lead" : "text-body-lg"}`}>{title}</h3>
        </div>
        <Link href={href} className="font-sans text-small font-semibold leading-none text-iris-500">
          View All
        </Link>
      </div>
      {children}
    </section>
  );
}

/** Small heading between admin panel rows ("Users", "Stores", …). */
export function GroupHeading({ children }: { children: ReactNode }) {
  return <h2 className="-mb-1.5 font-display text-subtitle font-bold leading-none text-ink">{children}</h2>;
}

// ───────────────────────── order status tiles ─────────────────────────

type StatusMeta = { label: string; icon: LucideIcon; chip: string; num: string };

const STATUS: Record<OrderStatusKey, StatusMeta> = {
  pending: { label: "Pending", icon: Clock, chip: "bg-info-bg text-info", num: "text-ink" },
  confirmed: { label: "Confirmed", icon: CircleCheckBig, chip: "bg-success-bg text-success", num: "text-success-solid" },
  packaging: { label: "Packaging", icon: Package, chip: "bg-warning-bg text-warning", num: "text-ink" },
  outForDelivery: { label: "Out For Delivery", icon: Truck, chip: "bg-iris-50 text-iris-500", num: "text-ink" },
  delivered: { label: "Delivered", icon: Check, chip: "bg-success-bg text-success", num: "text-success-solid" },
  canceled: { label: "Canceled", icon: CircleX, chip: "bg-error-bg text-error", num: "text-ink" },
  returned: { label: "Returned", icon: RotateCcw, chip: "bg-info-bg text-info", num: "text-ink" },
  failed: { label: "Failed To Deliver", icon: CircleAlert, chip: "bg-error-bg text-error", num: "text-error-solid" },
};

/** Eight order-status tiles. `lg` = vendor (filled tiles), `sm` = admin (compact, white). */
export function OrderStatusGrid({ counts, size = "lg" }: { counts: OrderStatusCounts; size?: "lg" | "sm" }) {
  const lg = size === "lg";
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
      {ORDER_STATUSES.map((key) => {
        const s = STATUS[key];
        const Icon = s.icon;
        return (
          <div
            key={key}
            className={
              lg
                ? "flex items-center gap-3.25 rounded-lg border border-line-soft bg-bg-subtle p-4 transition-shadow duration-200 hover:shadow-md"
                : "flex items-center gap-2.75 rounded-lg border border-line-soft bg-surface px-4 py-3.5"
            }
          >
            <span className={`flex flex-none items-center justify-center ${lg ? "size-10 rounded-md" : "size-8.5 rounded-md"} ${s.chip}`}>
              <Icon size={18} strokeWidth={1.9} aria-hidden />
            </span>
            <span className={`flex-1 font-sans text-small leading-[1.2] ${lg ? "text-muted" : "font-medium text-ink-soft"}`}>
              {key === "failed" && !lg ? "Failed To Delivery" : s.label}
            </span>
            <span className={`font-display leading-none ${lg ? "text-stat font-extrabold" : "text-lead font-bold"} ${s.num}`}>
              {counts[key]}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ───────────────────────── wallet ─────────────────────────

/** Large balance card at the left of the wallet section. */
export function WalletHero({
  icon: Icon,
  value,
  label,
  size = "lg",
  action,
}: {
  icon: LucideIcon;
  value: string;
  label: string;
  /** lg = vendor (28px figure, top-aligned), md = admin (24px figure, centered). */
  size?: "lg" | "md";
  action?: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col items-center rounded-xl border border-iris-100 bg-linear-150 from-iris-50 to-iris-25 p-6 text-center ${
        size === "md" ? "justify-center" : ""
      }`}
    >
      <span className="mb-3.5 flex size-14 items-center justify-center rounded-xl bg-surface text-iris-500 shadow-iris">
        <Icon size={26} strokeWidth={1.8} aria-hidden />
      </span>
      <div className={`font-display font-extrabold leading-none text-ink ${size === "lg" ? "text-h1" : "text-stat-lg"}`}>{value}</div>
      <div className={`mt-2 font-sans text-ui leading-none text-muted ${action ? "mb-4" : ""}`}>{label}</div>
      {action}
    </div>
  );
}

export function WalletStat({ icon: Icon, rows, align = "start" }: { icon: LucideIcon; rows: Array<{ value: string; label: string }>; align?: "start" | "center" }) {
  return (
    <div
      className={`flex flex-1 justify-between gap-3 rounded-xl border border-line-soft bg-bg-subtle p-5 ${
        align === "center" ? "items-center" : "items-start"
      }`}
    >
      <div className="flex flex-col gap-3.5">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="font-display text-stat-md font-extrabold leading-none text-ink">{r.value}</div>
            <div className="mt-1.75 font-sans text-small leading-none text-muted">{r.label}</div>
          </div>
        ))}
      </div>
      <span className="flex size-11 flex-none items-center justify-center rounded-lg bg-iris-50 text-iris-500">
        <Icon size={22} strokeWidth={1.7} aria-hidden />
      </span>
    </div>
  );
}

// ───────────────────────── products ─────────────────────────

const StarIcon = ({ size }: { size: number }) => <Star size={size} className="fill-star text-star" strokeWidth={0} aria-hidden />;

/** Row in a "Most Rated Products" panel. */
export function RatedProductRow({ p, sellerPrefix = "by", compact = false }: { p: RatedProduct; sellerPrefix?: string; compact?: boolean }) {
  const body = (
    <>
      <ProductImage title={p.title} imageUrl={p.imageUrl} label={false} sizes="56px" className={`flex-none rounded-lg ${compact ? "size-13" : "size-14"}`} />
      <div className="min-w-0 flex-1">
        <div className={`font-sans font-semibold leading-[1.3] text-ink ${compact ? "text-ui-lg" : "text-body"}`}>{p.title}</div>
        <div className="mt-1.5 font-sans text-micro leading-none text-iris-500">
          {sellerPrefix} {p.seller}
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          <StarIcon size={compact ? 13 : 14} />
          <span className="font-display text-small font-bold leading-none text-ink">{p.rating % 1 ? p.rating.toFixed(1) : p.rating}</span>
          <span className="font-sans text-meta leading-none text-muted-soft">{compact ? `(${p.reviews} Reviews)` : `${p.reviews} Reviews`}</span>
        </div>
      </div>
    </>
  );
  const cls = "flex items-center gap-3.5 rounded-lg border border-line-soft p-3 text-inherit transition-colors hover:bg-bg-subtle hover:text-inherit";
  return p.slug ? (
    <Link href={`/product/${p.slug}`} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** Tile in a "Top Selling Products" grid. `solid` = vendor (iris pill w/ cart), else soft pill. */
export function TopProductTile({ p, showSeller = false, solid = false }: { p: TopProduct; showSeller?: boolean; solid?: boolean }) {
  return (
    <div className={`rounded-lg border border-line-soft text-center transition-shadow duration-200 hover:shadow-md ${solid ? "p-3" : "p-3.5"}`}>
      <ProductImage title={p.title} imageUrl={p.imageUrl} label={false} sizes="200px" className="mb-2.5 aspect-square rounded-md" />
      <div className="min-h-8 font-sans text-small font-semibold leading-[1.3] text-ink">{p.title}</div>
      {showSeller && <div className="mt-1.5 font-sans text-badge leading-none text-iris-500">{p.seller}</div>}
      <div className="mt-2 mb-1 font-sans text-micro leading-none text-muted-soft">Total Sold Price</div>
      <div className="mb-2.5 font-display text-body font-bold leading-none text-ink">{money(p.revenue)}</div>
      {solid ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-iris-500 px-3 py-1.5 font-sans text-micro font-semibold leading-none text-white">
          Sold: {p.sold}
          <ShoppingCart size={13} strokeWidth={2} aria-hidden />
        </span>
      ) : (
        <span className="inline-flex items-center rounded-full bg-iris-50 px-3 py-1.25 font-sans text-micro font-semibold leading-none text-accent-fg">
          Sold : {p.sold}
        </span>
      )}
    </div>
  );
}

// ───────────────────────── people & stores ─────────────────────────

export function PersonAvatar({ size }: { size: "sm" | "md" | "lg" }) {
  const box = { sm: "size-11", md: "size-15", lg: "size-17.5" }[size];
  const icon = { sm: 22, md: 28, lg: 32 }[size];
  return (
    <span className={`flex flex-none items-center justify-center rounded-full bg-linear-135 from-iris-100 to-iris-50 text-iris-400 ${box}`}>
      <User size={icon} strokeWidth={1.7} aria-hidden />
    </span>
  );
}

export function DeliveryManCard({ d, size = "lg" }: { d: DeliveryMan; size?: "md" | "lg" }) {
  const sep = size === "md" ? " : " : ": ";
  return (
    <div className={`flex flex-col items-center rounded-xl border border-line-soft text-center transition-shadow hover:shadow-md ${size === "lg" ? "p-5.5" : "rounded-lg p-5"}`}>
      <div className={size === "lg" ? "mb-3.5" : "mb-3"}>
        <PersonAvatar size={size} />
      </div>
      <div className="font-display text-body font-bold leading-none text-ink">{d.name}</div>
      <div className="mt-2.5 flex items-center justify-center gap-1.25 font-sans text-meta leading-none text-muted">
        Rating{sep}
        <span className="font-semibold text-ink">{d.rating}</span>
        <StarIcon size={12} />
      </div>
      <div className="mt-2 font-sans text-meta leading-none text-muted">
        {size === "md" ? "Order Delivered" : "Orders Delivered"}
        {sep}
        <span className="font-semibold text-ink">{d.delivered}</span>
      </div>
    </div>
  );
}

export function StoreTile({ name, slug, children }: { name: string; slug: string; children: ReactNode }) {
  return (
    <Link
      href={`/store/${slug}`}
      className="flex items-center gap-3 rounded-lg border border-line-soft p-3.5 text-inherit transition-colors hover:bg-bg-subtle hover:text-inherit"
    >
      <span className="flex size-11 flex-none items-center justify-center rounded-lg bg-linear-135 from-iris-100 to-iris-50 text-iris-500">
        <Store size={22} strokeWidth={1.7} aria-hidden />
      </span>
      <div className="min-w-0">
        <div className="truncate font-sans text-ui-lg font-semibold leading-[1.2] text-ink">{name}</div>
        <div className="mt-1.5">{children}</div>
      </div>
    </Link>
  );
}
