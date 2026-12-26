import "server-only";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/lib/generated/prisma/client";
import { ADMIN_FIGURES, VENDOR_FIGURES } from "./pending-figures";
import type { RatedProduct, StoreStat, TopProduct } from "./types";

const PRODUCT_SELECT = {
  id: true,
  slug: true,
  title: true,
  price: true,
  rating: true,
  reviewCount: true,
  soldCount: true,
  imageUrl: true,
  vendor: { select: { storeName: true } },
} satisfies Prisma.ProductSelect;

type ProductRow = Prisma.ProductGetPayload<{ select: typeof PRODUCT_SELECT }>;

const toRated = (p: ProductRow): RatedProduct => ({
  id: p.id,
  slug: p.slug,
  title: p.title,
  seller: p.vendor.storeName,
  rating: Number(p.rating),
  reviews: p.reviewCount,
  imageUrl: p.imageUrl,
});

const toTop = (p: ProductRow): TopProduct => ({
  id: p.id,
  slug: p.slug,
  title: p.title,
  seller: p.vendor.storeName,
  revenue: Number(p.price) * p.soldCount,
  sold: p.soldCount,
  imageUrl: p.imageUrl,
});

const MOST_RATED = [{ rating: "desc" }, { reviewCount: "desc" }] satisfies Prisma.ProductOrderByWithRelationInput[];

/**
 * Seller dashboard. `vendorId` must come from the authenticated session
 * (requireApprovedVendor), never from the client: every query is scoped by it.
 */
export async function getVendorDashboard(vendorId: string) {
  const where = { vendorId } satisfies Prisma.ProductWhereInput;
  const [productCount, rated, top] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({ where: { ...where, reviewCount: { gt: 0 } }, orderBy: MOST_RATED, take: 3, select: PRODUCT_SELECT }),
    prisma.product.findMany({ where: { ...where, soldCount: { gt: 0 } }, orderBy: { soldCount: "desc" }, take: 6, select: PRODUCT_SELECT }),
  ]);

  return {
    productCount,
    ratedProducts: rated.map(toRated),
    topProducts: top.map(toTop).sort((a, b) => b.revenue - a.revenue),
    ...VENDOR_FIGURES,
  };
}

export type VendorDashboard = Awaited<ReturnType<typeof getVendorDashboard>>;

/** Platform-wide dashboard (admin only — the page gates with requireRole("ADMIN")). */
export async function getAdminDashboard() {
  const visible = { status: "APPROVED", vendor: { status: "APPROVED" } } satisfies Prisma.ProductWhereInput;

  const [storeCount, productCount, customerCount, popular, sales, rated, top] = await Promise.all([
    prisma.vendor.count(),
    prisma.product.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.vendor.findMany({
      where: { status: "APPROVED" },
      orderBy: [{ reviewCount: "desc" }, { rating: "desc" }],
      take: 2,
      select: { storeName: true, slug: true, reviewCount: true },
    }),
    prisma.product.findMany({
      where: { soldCount: { gt: 0 } },
      select: { price: true, soldCount: true, vendor: { select: { storeName: true, slug: true } } },
    }),
    prisma.product.findMany({ where: { ...visible, reviewCount: { gt: 0 } }, orderBy: MOST_RATED, take: 3, select: PRODUCT_SELECT }),
    prisma.product.findMany({ where: { ...visible, soldCount: { gt: 0 } }, orderBy: { soldCount: "desc" }, take: 4, select: PRODUCT_SELECT }),
  ]);

  // Store revenue = Σ price × units sold over the store's catalog.
  const byStore = new Map<string, StoreStat>();
  for (const p of sales) {
    const s = byStore.get(p.vendor.slug) ?? { name: p.vendor.storeName, slug: p.vendor.slug, value: 0 };
    s.value += Number(p.price) * p.soldCount;
    byStore.set(p.vendor.slug, s);
  }
  const topStores = [...byStore.values()].sort((a, b) => b.value - a.value).slice(0, 4);

  return {
    ...ADMIN_FIGURES,
    storeCount,
    productCount,
    customerCount,
    popularStores: popular.map((v): StoreStat => ({ name: v.storeName, slug: v.slug, value: v.reviewCount })),
    topStores,
    vendorRated: rated.map(toRated),
    vendorTop: top.map(toTop),
  };
}

export type AdminDashboard = Awaited<ReturnType<typeof getAdminDashboard>>;
