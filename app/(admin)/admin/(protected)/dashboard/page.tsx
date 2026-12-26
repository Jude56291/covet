import type { Metadata } from "next";
import {
  ChartColumn,
  ChartLine,
  ChevronDown,
  Clock,
  DollarSign,
  FileText,
  Heart,
  Package,
  ShoppingCart,
  SquarePercent,
  Star,
  Store,
  Truck,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import { TrendCard, UserOverviewCard } from "@/components/dashboard/charts";
import { DashboardEmpty } from "@/components/dashboard/states";
import {
  DashboardBody,
  DeliveryManCard,
  GroupHeading,
  OrderStatusGrid,
  PageHeading,
  Panel,
  PersonAvatar,
  RatedProductRow,
  ScopePill,
  SectionCard,
  StoreTile,
  TopProductTile,
  WalletHero,
  WalletStat,
} from "@/components/dashboard/widgets";
import { requireRole } from "@/lib/auth/guards";
import { getAdminDashboard } from "@/lib/dashboard/queries";
import { count, money } from "@/lib/format";

export const metadata: Metadata = { title: "Admin dashboard" };

const two = "grid grid-cols-1 gap-5.5 lg:grid-cols-2";

/** AdminDashboard.dc.html */
export default async function AdminDashboardPage() {
  const { user } = await requireRole("ADMIN");
  const d = await getAdminDashboard();

  return (
    <DashboardBody wide>
      <PageHeading title={`Welcome ${user.name?.split(" ")[0] ?? "Admin"}`} />

      {d.storeCount === 0 && d.productCount === 0 ? (
        <DashboardEmpty
          icon={ChartLine}
          title="No analytics yet"
          message="As stores and orders come in across the marketplace, platform analytics will appear here."
        />
      ) : (
        <>
          <SectionCard
            title="Business Analytics"
            icon={ChartLine}
            action={
              <ScopePill>
                This Year Statistics
                <ChevronDown size={14} strokeWidth={2} className="text-muted" aria-hidden />
              </ScopePill>
            }
          >
            <div className="mb-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
              <BizTile label="Total Order" value={d.totalOrders} icon={FileText} tone="bg-iris-50 text-iris-500" />
              <BizTile label="Total Stores" value={d.storeCount} icon={Store} tone="bg-info-bg text-info" />
              <BizTile label="Total Products" value={d.productCount} icon={Package} tone="bg-success-bg text-success" />
              <BizTile label="Total Customers" value={d.customerCount} icon={Users} tone="bg-warning-bg text-warning" />
            </div>
            <OrderStatusGrid counts={d.orders} size="sm" />
          </SectionCard>

          <SectionCard title="Admin Wallet" icon={ChartColumn}>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[300px_1fr_1fr]">
              <WalletHero icon={ChartColumn} value={money(d.wallet.totalEarning)} label="Total Admin Earning" size="md" />
              <div className="flex flex-col gap-4">
                <WalletStat align="center" icon={DollarSign} rows={[{ value: money(d.wallet.commissionEarned), label: "Commission Earned" }]} />
                <WalletStat align="center" icon={SquarePercent} rows={[{ value: money(d.wallet.taxCollected), label: "Total Tax Collected" }]} />
              </div>
              <div className="flex flex-col gap-4">
                <WalletStat align="center" icon={Truck} rows={[{ value: money(d.wallet.deliveryChargeEarned), label: "Delivery Charge Earned" }]} />
                <WalletStat align="center" icon={Clock} rows={[{ value: money(d.wallet.pendingAmount), label: "Pending Amount" }]} />
              </div>
            </div>
          </SectionCard>

          <div className="grid grid-cols-1 items-start gap-5.5 lg:grid-cols-[1fr_380px]">
            <TrendCard
              compactHeader
              title="Order Statistics"
              icon={<ChartLine size={17} strokeWidth={2} aria-hidden />}
              series={[
                { label: "Inhouse", color: "iris", fill: { type: "gradient", alpha: 0.2 } },
                { label: "Vendor", color: "success", fill: { type: "gradient", alpha: 0.18 } },
              ]}
              data={d.orderTrend}
            />
            <UserOverviewCard
              segments={[
                { label: "Total Customer", value: d.customerCount, color: "info" },
                { label: "Total Vendor", value: d.storeCount, color: "warning" },
                { label: "Total Delivery Man", value: d.deliveryManCount, color: "deep" },
              ]}
            />
          </div>

          <TrendCard
            compactHeader
            title="Earning Statistics"
            icon={<ChartColumn size={17} strokeWidth={2} aria-hidden />}
            series={[
              { label: "Inhouse", color: "iris", fill: { type: "gradient", alpha: 0.18 } },
              { label: "Vendor", color: "success", fill: { type: "flat", alpha: 0.06 } },
              { label: "Commission", color: "warning", fill: { type: "flat", alpha: 0.06 } },
            ]}
            data={d.earningTrend}
          />

          <GroupHeading>Users</GroupHeading>
          <div className={two}>
            <Panel variant="bare" title="Top Customers" href="/admin/customers" icon={<User size={18} strokeWidth={2} className="text-iris-500" aria-hidden />}>
              <div className="flex flex-col gap-2.5">
                {d.topCustomers.map((c) => (
                  <div key={c.name} className="flex items-center gap-3.5 rounded-lg border border-line-soft p-3 transition-colors hover:bg-bg-subtle">
                    <PersonAvatar size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="font-sans text-body font-semibold leading-[1.2] text-ink">{c.name}</div>
                      <div className="mt-1.5 font-sans text-micro leading-none text-muted-soft">{c.email}</div>
                    </div>
                    <span className="inline-flex items-center whitespace-nowrap rounded-full bg-iris-50 px-3 py-1.5 font-sans text-micro font-semibold leading-none text-accent-fg">
                      Orders : {c.orders}
                    </span>
                  </div>
                ))}
              </div>
            </Panel>
            <Panel variant="bare" title="Top Delivery Man" href="/admin/delivery-men" icon={<Truck size={18} strokeWidth={2} className="text-error-solid" aria-hidden />}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {d.deliveryMen.map((m) => (
                  <DeliveryManCard key={m.name} d={m} size="md" />
                ))}
              </div>
            </Panel>
          </div>

          <GroupHeading>Stores</GroupHeading>
          <div className={two}>
            <Panel variant="bare" title="Most Popular Stores" href="/admin/vendors" icon={<Heart size={18} strokeWidth={0} className="fill-error-solid" aria-hidden />}>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {d.popularStores.map((s) => (
                  <StoreTile key={s.slug} name={s.name} slug={s.slug}>
                    <span className="flex items-center gap-1 font-sans text-meta leading-none text-muted" title={`${count(s.value)} reviews`}>
                      <Heart size={12} strokeWidth={0} className="fill-error-solid" aria-hidden />
                      {count(s.value)}
                    </span>
                  </StoreTile>
                ))}
              </div>
            </Panel>
            <Panel variant="bare" title="Top Selling Stores" href="/admin/vendors" icon={<Clock size={18} strokeWidth={2} className="text-iris-500" aria-hidden />}>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {d.topStores.map((s) => (
                  <StoreTile key={s.slug} name={s.name} slug={s.slug}>
                    <span className="flex items-center gap-1.25 font-display text-small font-bold leading-none text-iris-500">
                      <ShoppingCart size={13} strokeWidth={2} aria-hidden />
                      {money(s.value)}
                    </span>
                  </StoreTile>
                ))}
              </div>
            </Panel>
          </div>

          <GroupHeading>Inhouse Products</GroupHeading>
          <div className={two}>
            <Panel variant="bare" title="Most Rated Products" href="/admin/products" icon={<StarIcon />}>
              <div className="flex flex-col gap-3">
                {d.inhouseRated.map((p) => (
                  <RatedProductRow key={p.id} p={p} sellerPrefix="Sold by" compact />
                ))}
              </div>
            </Panel>
            <Panel variant="bare" title="Top Selling Products" href="/admin/products" icon={<DollarIcon />}>
              <div className="grid grid-cols-2 gap-3.5">
                {d.inhouseTop.map((p) => (
                  <TopProductTile key={p.id} p={p} />
                ))}
              </div>
            </Panel>
          </div>

          <GroupHeading>Vendor Products</GroupHeading>
          <div className={two}>
            <Panel variant="bare" title="Most Rated Products" href="/admin/vendor-products" icon={<StarIcon />}>
              <div className="flex flex-col gap-3">
                {d.vendorRated.map((p) => (
                  <RatedProductRow key={p.id} p={p} sellerPrefix="Sold by" compact />
                ))}
              </div>
            </Panel>
            <Panel variant="bare" title="Top Selling Products" href="/admin/vendor-products" icon={<DollarIcon />}>
              <div className="grid grid-cols-2 gap-3.5">
                {d.vendorTop.map((p) => (
                  <TopProductTile key={p.id} p={p} showSeller />
                ))}
              </div>
            </Panel>
          </div>
        </>
      )}
    </DashboardBody>
  );
}

const StarIcon = () => <Star size={18} strokeWidth={0} className="fill-star" aria-hidden />;
const DollarIcon = () => <DollarSign size={18} strokeWidth={2} className="text-iris-500" aria-hidden />;

function BizTile({ label, value, icon: Icon, tone }: { label: string; value: number; icon: LucideIcon; tone: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-line-soft bg-bg-subtle p-4.5">
      <div>
        <div className="font-sans text-small font-medium leading-[1.2] text-muted">{label}</div>
        <div className="mt-3 font-display text-h3 font-extrabold leading-none text-ink">{count(value)}</div>
      </div>
      <span className={`flex size-11 flex-none items-center justify-center rounded-lg ${tone}`}>
        <Icon size={22} strokeWidth={1.8} aria-hidden />
      </span>
    </div>
  );
}
