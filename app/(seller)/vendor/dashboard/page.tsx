import type { Metadata } from "next";
import Link from "next/link";
import {
  Banknote,
  ChartColumn,
  ChartLine,
  ChevronDown,
  Clock,
  Coins,
  DollarSign,
  Star,
  Tag,
  User,
  Wallet,
} from "lucide-react";
import { TrendCard } from "@/components/dashboard/charts";
import { DashboardEmpty } from "@/components/dashboard/states";
import {
  DashboardBody,
  DeliveryManCard,
  OrderStatusGrid,
  PageHeading,
  Panel,
  RatedProductRow,
  ScopePill,
  SectionCard,
  TopProductTile,
  WalletHero,
  WalletStat,
} from "@/components/dashboard/widgets";
import { requireApprovedVendor } from "@/lib/auth/guards";
import { getVendorDashboard } from "@/lib/dashboard/queries";
import { money } from "@/lib/format";

export const metadata: Metadata = { title: "Seller dashboard" };

/** vendordashboard.dc.html */
export default async function VendorDashboardPage() {
  const { session, vendor } = await requireApprovedVendor();
  const d = await getVendorDashboard(vendor.id);
  const name = session.user.name ?? vendor.storeName;

  const productsButton = (
    <Link
      href="/vendor/products"
      className="flex h-11 items-center gap-2 rounded-md bg-iris-500 px-5 font-display text-ui font-bold leading-none text-white transition-colors duration-200 hover:bg-iris-600 hover:text-white"
    >
      <Tag size={17} strokeWidth={2} aria-hidden />
      Products
    </Link>
  );

  return (
    <DashboardBody>
      <PageHeading title={`Welcome ${name}`} action={productsButton} />

      {d.productCount === 0 ? (
        <DashboardEmpty
          icon={ChartLine}
          title="No analytics yet"
          message="Once you start selling, your business analytics and earnings will appear here."
          action={{ label: "Add your first product", href: "/vendor/products/new" }}
        />
      ) : (
        <>
          <SectionCard
            title="Business Analytics"
            icon={ChartLine}
            action={
              <ScopePill>
                Overall Statistics
                <ChevronDown size={14} strokeWidth={2} className="text-muted" aria-hidden />
              </ScopePill>
            }
          >
            <OrderStatusGrid counts={d.orders} />
          </SectionCard>

          <SectionCard title="Vendor Wallet" icon={Wallet}>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[300px_1fr_1fr]">
              <WalletHero
                icon={Banknote}
                value={money(d.wallet.withdrawable)}
                label="Withdrawable Balance"
                action={
                  <Link
                    href="/vendor/withdrawals"
                    className="flex h-11 w-full items-center justify-center rounded-md bg-iris-500 font-display text-ui font-bold leading-none text-white transition-colors duration-200 hover:bg-iris-600 hover:text-white"
                  >
                    Withdraw
                  </Link>
                }
              />
              <div className="flex flex-col gap-4">
                <WalletStat icon={Clock} rows={[{ value: money(d.wallet.pendingWithdraw), label: "Pending Withdraw" }]} />
                <WalletStat
                  icon={Coins}
                  rows={[
                    { value: money(d.wallet.alreadyWithdrawn), label: "Already Withdrawn" },
                    { value: money(d.wallet.totalTax), label: "Total Tax" },
                  ]}
                />
              </div>
              <div className="flex flex-col gap-4">
                <WalletStat icon={DollarSign} rows={[{ value: money(d.wallet.totalCommission), label: "Total Commission" }]} />
                <WalletStat
                  icon={Banknote}
                  rows={[
                    { value: money(d.wallet.deliveryChargeEarned), label: "Total Delivery Charge Earned" },
                    { value: money(d.wallet.collectedCash), label: "Collected Cash" },
                  ]}
                />
              </div>
            </div>
          </SectionCard>

          <TrendCard
            title="Earning Statistics"
            icon={<ChartColumn size={17} strokeWidth={2} aria-hidden />}
            series={[
              { label: "Income", color: "iris", fill: { type: "gradient", alpha: 0.22 } },
              { label: "Commission given", color: "success", fill: { type: "flat", alpha: 0.08 } },
            ]}
            data={d.earnings}
          />

          <div className="grid grid-cols-1 gap-5.5 lg:grid-cols-[1fr_1.3fr]">
            <Panel title="Most Rated Products" href="/vendor/reviews" tone="star" icon={<Star size={16} className="fill-current" strokeWidth={0} aria-hidden />}>
              {d.ratedProducts.length ? (
                <div className="flex flex-col gap-2.5">
                  {d.ratedProducts.map((p) => (
                    <RatedProductRow key={p.id} p={p} />
                  ))}
                </div>
              ) : (
                <PanelNote>Ratings appear here once customers review your products.</PanelNote>
              )}
            </Panel>
            <Panel title="Top Selling Products" href="/vendor/products" icon={<DollarSign size={16} strokeWidth={2} aria-hidden />}>
              {d.topProducts.length ? (
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
                  {d.topProducts.map((p) => (
                    <TopProductTile key={p.id} p={p} solid />
                  ))}
                </div>
              ) : (
                <PanelNote>Your best sellers appear here after your first sales.</PanelNote>
              )}
            </Panel>
          </div>

          <Panel title="Top Delivery Man" href="/vendor/delivery-men" tone="error" icon={<User size={16} strokeWidth={2} aria-hidden />}>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
              {d.deliveryMen.map((m) => (
                <DeliveryManCard key={m.name} d={m} />
              ))}
            </div>
          </Panel>
        </>
      )}
    </DashboardBody>
  );
}

function PanelNote({ children }: { children: React.ReactNode }) {
  return <p className="py-6 text-center font-sans text-ui leading-normal text-muted">{children}</p>;
}
