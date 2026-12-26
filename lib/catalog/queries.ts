import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/lib/generated/prisma/client";
import type { CampaignType } from "@/lib/generated/prisma/enums";
import type { Department, HomeData, ProductCardData } from "./types";

/** Only approved products from approved stores ever reach the storefront. */
const VISIBLE = { status: "APPROVED", vendor: { status: "APPROVED" } } satisfies Prisma.ProductWhereInput;

const NEW_FOR_DAYS = 14;

const CARD_SELECT = {
  id: true,
  slug: true,
  title: true,
  price: true,
  compareAtPrice: true,
  rating: true,
  reviewCount: true,
  stock: true,
  imageUrl: true,
  createdAt: true,
  vendor: { select: { storeName: true, slug: true } },
} satisfies Prisma.ProductSelect;

type CardRow = Prisma.ProductGetPayload<{ select: typeof CARD_SELECT }>;

function toCard(p: CardRow, now: number): ProductCardData {
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    seller: { name: p.vendor.storeName, slug: p.vendor.slug },
    price: Number(p.price),
    compareAt: p.compareAtPrice == null ? null : Number(p.compareAtPrice),
    rating: Number(p.rating),
    reviewCount: p.reviewCount,
    stock: p.stock,
    isNew: now - p.createdAt.getTime() < NEW_FOR_DAYS * 86_400_000,
    imageUrl: p.imageUrl,
  };
}

/** Department → group → leaf tree for the mega-menu and hero category rail. */
export async function getDepartments(): Promise<Department[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("catalog", "categories");

  const rows = await prisma.category.findMany({
    where: { parentId: null },
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      children: {
        orderBy: { sortOrder: "asc" },
        select: {
          id: true,
          name: true,
          slug: true,
          children: { orderBy: { sortOrder: "asc" }, select: { id: true, name: true, slug: true } },
        },
      },
    },
  });
  return rows.map((d) => ({
    id: d.id,
    name: d.name,
    slug: d.slug,
    groups: d.children.map((g) => ({ id: g.id, name: g.name, slug: g.slug, items: g.children })),
  }));
}

async function activeCampaign(type: CampaignType, now: Date) {
  return prisma.campaign.findFirst({
    where: { type, startsAt: { lte: now }, endsAt: { gt: now } },
    orderBy: { endsAt: "asc" },
    select: {
      endsAt: true,
      items: {
        where: { product: VISIBLE },
        orderBy: { sortOrder: "asc" },
        select: { quantityTotal: true, quantitySold: true, product: { select: CARD_SELECT } },
      },
    },
  });
}

/** Everything the home page renders, in one cached call. */
export async function getHomeData(): Promise<HomeData> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog", "home");

  const nowDate = new Date();
  const now = nowDate.getTime();
  const card = (p: CardRow) => toCard(p, now);

  const [
    flash,
    dod,
    dealsCampaign,
    featured,
    newest,
    bestSelling,
    topRated,
    departments,
    deptCounts,
    vendors,
    brands,
  ] = await Promise.all([
    activeCampaign("FLASH_DEAL", nowDate),
    activeCampaign("DEAL_OF_DAY", nowDate),
    activeCampaign("FEATURED_DEALS", nowDate),
    prisma.product.findMany({ where: { ...VISIBLE, isFeatured: true }, orderBy: { soldCount: "desc" }, take: 5, select: CARD_SELECT }),
    prisma.product.findMany({ where: VISIBLE, orderBy: { createdAt: "desc" }, take: 13, select: CARD_SELECT }),
    prisma.product.findMany({ where: VISIBLE, orderBy: { soldCount: "desc" }, take: 4, select: CARD_SELECT }),
    prisma.product.findMany({
      where: VISIBLE,
      orderBy: [{ rating: "desc" }, { reviewCount: "desc" }],
      take: 4,
      select: CARD_SELECT,
    }),
    prisma.category.findMany({ where: { parentId: null }, orderBy: { sortOrder: "asc" }, select: { id: true, name: true, slug: true } }),
    prisma.product.groupBy({ by: ["categoryId"], where: VISIBLE, _count: { _all: true } }),
    prisma.vendor.findMany({
      where: { status: "APPROVED" },
      orderBy: [{ rating: "desc" }, { reviewCount: "desc" }],
      take: 4,
      select: {
        id: true,
        storeName: true,
        slug: true,
        tagline: true,
        rating: true,
        reviewCount: true,
        _count: { select: { products: { where: { status: "APPROVED" } } } },
      },
    }),
    prisma.brand.findMany({ orderBy: { products: { _count: "desc" } }, take: 10, select: { name: true, slug: true } }),
  ]);

  const countBy = new Map(deptCounts.map((c) => [c.categoryId, c._count._all]));

  // Category rails: departments with enough stock to fill a row, best sellers first.
  const railDepts = departments.filter((d) => (countBy.get(d.id) ?? 0) >= 4);
  const railProducts = await Promise.all(
    railDepts.map((d) =>
      prisma.product.findMany({
        where: { ...VISIBLE, categoryId: d.id },
        orderBy: { soldCount: "desc" },
        take: 5,
        select: CARD_SELECT,
      }),
    ),
  );

  const dodItem = dod?.items[0];

  return {
    flashDeal: flash && flash.items.length ? { endsAt: flash.endsAt.toISOString(), products: flash.items.slice(0, 4).map((i) => card(i.product)) } : null,
    featured: featured.map(card),
    departmentTiles: departments.slice(0, 8).map((d) => ({ ...d, productCount: countBy.get(d.id) ?? 0 })),
    featuredDeals: (dealsCampaign?.items ?? []).slice(0, 4).map((i) => card(i.product)),
    topSellers: vendors.map((v) => ({
      id: v.id,
      name: v.storeName,
      slug: v.slug,
      tagline: v.tagline,
      rating: Number(v.rating),
      reviewCount: v.reviewCount,
      productCount: v._count.products,
    })),
    dealOfDay:
      dod && dodItem
        ? {
            endsAt: dod.endsAt.toISOString(),
            product: card(dodItem.product),
            quantityTotal: dodItem.quantityTotal ?? dodItem.product.stock + dodItem.quantitySold,
            quantitySold: dodItem.quantitySold,
          }
        : null,
    newArrivals: newest.slice(0, 5).map(card),
    latest: newest.slice(5, 13).map(card),
    bestSelling: bestSelling.map(card),
    topRated: topRated.map(card),
    brands,
    rails: railDepts.map((d, i) => ({ title: d.name, slug: d.slug, products: railProducts[i].map(card) })),
  };
}
