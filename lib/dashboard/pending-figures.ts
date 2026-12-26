import "server-only";
import type { DeliveryMan, OrderStatusCounts, RatedProduct, TopProduct, TrendData } from "./types";

/**
 * Dashboard figures that have NO backing model yet: orders, wallets/payouts, delivery
 * staff, notifications and in-house (Covet-sold) catalog. Values are the mockups'
 * (vendordashboard.dc.html / AdminDashboard.dc.html) so the dashboards render as designed.
 *
 * Replace each block with a real query in lib/dashboard/queries.ts as its model lands
 * (Order + OrderItem split by seller, Wallet/Withdrawal, DeliveryMan, Notification).
 * Everything else on the dashboards is already read from the database.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKS = ["W1", "W2", "W3", "W4"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const VENDOR_FIGURES = {
  setupPercent: 20,
  notifications: 1,
  messages: 3,
  orders: {
    pending: 3,
    confirmed: 4,
    packaging: 1,
    outForDelivery: 2,
    delivered: 11,
    canceled: 1,
    returned: 1,
    failed: 2,
  } satisfies OrderStatusCounts,
  wallet: {
    withdrawable: 10081.5,
    pendingWithdraw: 500,
    alreadyWithdrawn: 600,
    totalTax: 2534.5,
    totalCommission: 6401.97,
    deliveryChargeEarned: 822,
    collectedCash: 25756.8,
  },
  /** series: [income, commission given] */
  earnings: {
    year: { labels: MONTHS, values: [[1.2, 1.8, 1.4, 2.6, 2.1, 3.4, 2.9, 3.8, 3.2, 4.4, 3.9, 4.8], [0.2, 0.3, 0.25, 0.4, 0.35, 0.5, 0.45, 0.6, 0.5, 0.7, 0.6, 0.75]] },
    month: { labels: WEEKS, values: [[2.1, 3.2, 2.8, 4.1], [0.3, 0.5, 0.45, 0.65]] },
    week: { labels: DAYS, values: [[0.6, 0.9, 0.7, 1.2, 1.0, 1.5, 1.3], [0.1, 0.15, 0.12, 0.2, 0.16, 0.24, 0.21]] },
  } satisfies TrendData,
  deliveryMen: [
    { name: "Marcus Reid", rating: "4.9", delivered: 2 },
    { name: "Jude Bellingham", rating: "4.7", delivered: 1 },
  ] satisfies DeliveryMan[],
};

export const ADMIN_FIGURES = {
  setupPercent: 38,
  notifications: 12,
  messages: 0,
  totalOrders: 248,
  orders: {
    pending: 3,
    confirmed: 4,
    packaging: 1,
    outForDelivery: 2,
    delivered: 11,
    canceled: 1,
    returned: 1,
    failed: 2,
  } satisfies OrderStatusCounts,
  wallet: {
    totalEarning: 27514.52,
    commissionEarned: 12927.52,
    taxCollected: 5240,
    deliveryChargeEarned: 1660,
    pendingAmount: 7687,
  },
  /** series: [inhouse, vendor] */
  orderTrend: {
    year: { labels: MONTHS, values: [[1.2, 1.8, 1.4, 2.6, 2.1, 3.4, 2.9, 3.8, 3.2, 4.4, 3.9, 4.8], [0.8, 1.2, 1.0, 1.8, 1.5, 2.4, 2.1, 2.8, 2.4, 3.2, 2.9, 3.6]] },
    month: { labels: WEEKS, values: [[2.1, 3.2, 2.8, 4.1], [1.4, 2.2, 1.9, 2.8]] },
    week: { labels: DAYS, values: [[0.6, 0.9, 0.7, 1.2, 1.0, 1.5, 1.3], [0.4, 0.6, 0.5, 0.9, 0.7, 1.1, 0.9]] },
  } satisfies TrendData,
  /** series: [inhouse, vendor, commission] */
  earningTrend: {
    year: {
      labels: MONTHS,
      values: [
        [1.4, 2.0, 1.6, 2.8, 2.3, 3.6, 3.1, 4.0, 3.4, 4.6, 4.1, 5.0],
        [1.0, 1.4, 1.2, 2.0, 1.7, 2.6, 2.3, 3.0, 2.6, 3.4, 3.1, 3.8],
        [0.3, 0.4, 0.35, 0.55, 0.45, 0.7, 0.6, 0.8, 0.7, 0.9, 0.82, 1.0],
      ],
    },
    month: { labels: WEEKS, values: [[2.4, 3.5, 3.0, 4.4], [1.6, 2.4, 2.1, 3.0], [0.4, 0.6, 0.5, 0.75]] },
    week: { labels: DAYS, values: [[0.7, 1.0, 0.8, 1.3, 1.1, 1.6, 1.4], [0.5, 0.7, 0.6, 1.0, 0.8, 1.2, 1.0], [0.1, 0.15, 0.12, 0.2, 0.16, 0.24, 0.2]] },
  } satisfies TrendData,
  /** Order counts need the Order model; customers themselves are real (see queries). */
  topCustomers: [
    { name: "Robert Downey", email: "r****@**mer.com", orders: 140 },
    { name: "David Jack", email: "t****@**mer.com", orders: 17 },
    { name: "Chris Evans", email: "c****@**mer.com", orders: 7 },
    { name: "Anthony Mackie", email: "t****@**mer.com", orders: 3 },
  ],
  deliveryMen: [
    { name: "Will Smith", rating: "4.50", delivered: 10 },
    { name: "Marcus Reid", rating: "4.20", delivered: 6 },
  ] satisfies DeliveryMan[],
  deliveryManCount: 4,
  inhouseRated: [
    { id: "ih-1", slug: "", title: "4 French Door Refrigerator", seller: "Covet Inhouse", rating: 5, reviews: 2, imageUrl: null },
    { id: "ih-2", slug: "", title: "Straps Plaid Patchwork Dress", seller: "Covet Inhouse", rating: 5, reviews: 1, imageUrl: null },
    { id: "ih-3", slug: "", title: "T900 Smart Watch", seller: "Covet Inhouse", rating: 4, reviews: 1, imageUrl: null },
  ] satisfies RatedProduct[],
  inhouseTop: [
    { id: "ih-1", slug: "", title: "4 French Door Refrigerator", seller: "Covet Inhouse", revenue: 5400, sold: 12, imageUrl: null },
    { id: "ih-2", slug: "", title: "Straps Plaid Patchwork Dress", seller: "Covet Inhouse", revenue: 3150, sold: 7, imageUrl: null },
    { id: "ih-4", slug: "", title: "Bohemiantee Shirt Tops", seller: "Covet Inhouse", revenue: 3430, sold: 7, imageUrl: null },
    { id: "ih-3", slug: "", title: "T900 Smart Watch", seller: "Covet Inhouse", revenue: 31500, sold: 7, imageUrl: null },
  ] satisfies TopProduct[],
};
