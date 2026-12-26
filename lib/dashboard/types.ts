export const ORDER_STATUSES = [
  "pending",
  "confirmed",
  "packaging",
  "outForDelivery",
  "delivered",
  "canceled",
  "returned",
  "failed",
] as const;
export type OrderStatusKey = (typeof ORDER_STATUSES)[number];
export type OrderStatusCounts = Record<OrderStatusKey, number>;

export const RANGES = ["year", "month", "week"] as const;
export type Range = (typeof RANGES)[number];
/** One `values` row per chart series, aligned with `labels`. */
export type TrendData = Record<Range, { labels: string[]; values: number[][] }>;

export type RatedProduct = {
  id: string;
  slug: string;
  title: string;
  seller: string;
  rating: number;
  reviews: number;
  imageUrl: string | null;
};

export type TopProduct = {
  id: string;
  slug: string;
  title: string;
  seller: string;
  /** price × units sold */
  revenue: number;
  sold: number;
  imageUrl: string | null;
};

export type DeliveryMan = { name: string; rating: string; delivered: number };

export type StoreStat = { name: string; slug: string; value: number };
