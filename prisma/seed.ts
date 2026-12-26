import bcrypt from "bcryptjs";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../lib/generated/prisma/client";
import { slugify } from "../lib/slug";
import {
  BRANDS,
  DEAL_OF_DAY,
  DEPARTMENTS,
  FEATURED_DEALS,
  FLASH_DEAL,
  PRODUCTS,
  VENDORS,
} from "./seed-data/catalog";
import { DEMO_ADMIN, DEMO_CUSTOMER, DEMO_VENDOR, DEMO_VENDOR_PRODUCTS } from "./seed-data/accounts";
import { PRODUCT_PHOTOS, unsplashUrl } from "./seed-data/images";

try {
  process.loadEnvFile(".env");
} catch {
  // rely on the existing environment
}

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");

const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) });

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL ?? DEMO_ADMIN.email).toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? DEMO_ADMIN.password;
const ADMIN_NAME = process.env.ADMIN_NAME ?? DEMO_ADMIN.name;
const SELLER_PASSWORD = process.env.SEED_SELLER_PASSWORD ?? "SellerDemo2026";

const HOUR = 3_600_000;
const DAY = 24 * HOUR;

async function seedAdmin() {
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  // Re-seeding resets the admin's password and role so the printed credentials always work.
  return prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: { name: ADMIN_NAME, passwordHash, role: "ADMIN" },
    create: { name: ADMIN_NAME, email: ADMIN_EMAIL, passwordHash, role: "ADMIN" },
  });
}

/** The fixed customer + vendor demo logins (prisma/seed-data/accounts.ts). Passwords reset on every seed. */
async function seedDemoAccounts(vendors: Map<string, string>) {
  const customerHash = await bcrypt.hash(DEMO_CUSTOMER.password, 12);
  await prisma.user.upsert({
    where: { email: DEMO_CUSTOMER.email },
    update: { name: DEMO_CUSTOMER.name, passwordHash: customerHash, role: "CUSTOMER" },
    create: { name: DEMO_CUSTOMER.name, email: DEMO_CUSTOMER.email, passwordHash: customerHash, role: "CUSTOMER" },
  });

  const vendorHash = await bcrypt.hash(DEMO_VENDOR.password, 12);
  const user = await prisma.user.upsert({
    where: { email: DEMO_VENDOR.email },
    update: { name: DEMO_VENDOR.name, passwordHash: vendorHash, role: "VENDOR", phone: DEMO_VENDOR.phone },
    create: {
      name: DEMO_VENDOR.name,
      email: DEMO_VENDOR.email,
      passwordHash: vendorHash,
      role: "VENDOR",
      phone: DEMO_VENDOR.phone,
    },
  });
  const { slug, ...profile } = DEMO_VENDOR.store;
  const store = { ...profile, status: "APPROVED" as const };
  const vendor = await prisma.vendor.upsert({
    where: { userId: user.id },
    update: { ...store, slug },
    create: { ...store, slug, userId: user.id },
  });
  vendors.set(slug, vendor.id);
}

async function seedCategories() {
  const ids = new Map<string, string>(); // department slug → id
  for (const [d, dept] of DEPARTMENTS.entries()) {
    const top = await prisma.category.upsert({
      where: { slug: dept.slug },
      update: { name: dept.name, sortOrder: d, parentId: null },
      create: { name: dept.name, slug: dept.slug, sortOrder: d },
    });
    ids.set(dept.slug, top.id);
    for (const [g, group] of dept.groups.entries()) {
      const groupSlug = `${dept.slug}-${slugify(group.title)}`;
      const grp = await prisma.category.upsert({
        where: { slug: groupSlug },
        update: { name: group.title, sortOrder: g, parentId: top.id },
        create: { name: group.title, slug: groupSlug, sortOrder: g, parentId: top.id },
      });
      for (const [i, item] of group.items.entries()) {
        const leafSlug = `${groupSlug}-${slugify(item)}`;
        await prisma.category.upsert({
          where: { slug: leafSlug },
          update: { name: item, sortOrder: i, parentId: grp.id },
          create: { name: item, slug: leafSlug, sortOrder: i, parentId: grp.id },
        });
      }
    }
  }
  return ids;
}

async function seedBrands() {
  const ids = new Map<string, string>();
  for (const name of BRANDS) {
    const b = await prisma.brand.upsert({
      where: { slug: slugify(name) },
      update: { name },
      create: { name, slug: slugify(name) },
    });
    ids.set(name, b.id);
  }
  return ids;
}

async function seedVendors() {
  const passwordHash = await bcrypt.hash(SELLER_PASSWORD, 12);
  const ids = new Map<string, string>();
  const logins: string[] = [];
  for (const v of VENDORS) {
    const profile = { storeName: v.storeName, tagline: v.tagline, rating: v.rating, reviewCount: v.reviewCount, status: "APPROVED" as const };
    const existing = await prisma.vendor.findUnique({ where: { slug: v.slug } });
    if (existing) {
      // A store with this slug already exists (e.g. registered through the UI): reuse it.
      await prisma.vendor.update({ where: { id: existing.id }, data: profile });
      ids.set(v.slug, existing.id);
      continue;
    }
    const email = `${v.slug}@sellers.covet.test`;
    const user = await prisma.user.upsert({
      where: { email },
      update: { role: "VENDOR" },
      create: { name: v.owner, email, passwordHash, role: "VENDOR" },
    });
    const vendor = await prisma.vendor.upsert({
      where: { userId: user.id },
      update: { ...profile, slug: v.slug },
      create: { ...profile, slug: v.slug, userId: user.id },
    });
    ids.set(v.slug, vendor.id);
    logins.push(email);
  }
  return { ids, logins };
}

async function seedProducts(vendors: Map<string, string>, departments: Map<string, string>, brands: Map<string, string>) {
  const ids = new Map<string, string>(); // title → id
  const now = Date.now();
  for (const [i, row] of [...PRODUCTS, ...DEMO_VENDOR_PRODUCTS].entries()) {
    const [title, vendorSlug, deptSlug, brand, price, compareAt, rating, reviews, sold, ageDays, featured] = row;
    const vendorId = vendors.get(vendorSlug);
    const categoryId = departments.get(deptSlug);
    if (!vendorId || !categoryId) throw new Error(`Unknown vendor/department for "${title}"`);
    const data = {
      title,
      vendorId,
      categoryId,
      brandId: brand ? (brands.get(brand) ?? null) : null,
      price,
      compareAtPrice: compareAt,
      rating,
      reviewCount: reviews,
      soldCount: sold,
      stock: 12 + ((i * 37) % 130),
      isFeatured: Boolean(featured),
      imageUrl: PRODUCT_PHOTOS[title] ? unsplashUrl(PRODUCT_PHOTOS[title].id) : null,
      status: "APPROVED" as const,
      createdAt: new Date(now - ageDays * DAY - i * 60_000),
    };
    const slug = slugify(title);
    const p = await prisma.product.upsert({ where: { slug }, update: data, create: { ...data, slug } });
    ids.set(title, p.id);
  }
  return ids;
}

async function seedCampaigns(products: Map<string, string>) {
  // Recreated on every seed so countdowns restart from now.
  await prisma.campaign.deleteMany({});
  const now = Date.now();
  const id = (title: string) => {
    const pid = products.get(title);
    if (!pid) throw new Error(`Campaign product not found: ${title}`);
    return pid;
  };

  await prisma.campaign.create({
    data: {
      type: "FLASH_DEAL",
      title: "Flash Deal",
      startsAt: new Date(now - HOUR),
      endsAt: new Date(now + 2 * DAY + 9 * HOUR + 41 * 60_000),
      items: { create: FLASH_DEAL.map((t, i) => ({ productId: id(t), sortOrder: i })) },
    },
  });
  await prisma.campaign.create({
    data: {
      type: "DEAL_OF_DAY",
      title: "Deal of the Day",
      startsAt: new Date(now - HOUR),
      endsAt: new Date(now + DAY),
      items: {
        create: [{ productId: id(DEAL_OF_DAY.title), quantityTotal: DEAL_OF_DAY.quantityTotal, quantitySold: DEAL_OF_DAY.quantitySold }],
      },
    },
  });
  await prisma.campaign.create({
    data: {
      type: "FEATURED_DEALS",
      title: "Featured Deals",
      startsAt: new Date(now - DAY),
      endsAt: new Date(now + 30 * DAY),
      items: { create: FEATURED_DEALS.map((t, i) => ({ productId: id(t), sortOrder: i })) },
    },
  });
}

async function main() {
  const admin = await seedAdmin();
  const departments = await seedCategories();
  const brands = await seedBrands();
  const { ids: vendors, logins } = await seedVendors();
  await seedDemoAccounts(vendors);
  const products = await seedProducts(vendors, departments, brands);
  await seedCampaigns(products);

  console.log("\nDemo logins");
  console.log(`  Customer  /login         ${DEMO_CUSTOMER.email} / ${DEMO_CUSTOMER.password}`);
  console.log(`  Vendor    /vendor/login  ${DEMO_VENDOR.email} / ${DEMO_VENDOR.password}  (store "${DEMO_VENDOR.store.storeName}")`);
  console.log(`  Admin     /admin/login   ${admin.email} / ${ADMIN_PASSWORD}`);
  console.log("  (override the admin with ADMIN_EMAIL / ADMIN_PASSWORD / ADMIN_NAME in .env)");
  console.log(`\nCatalog: ${DEPARTMENTS.length} departments, ${BRANDS.length} brands, ${VENDORS.length + 1} stores, ${PRODUCTS.length + DEMO_VENDOR_PRODUCTS.length} products`);
  if (logins.length) {
    console.log(`Seller logins (password ${SELLER_PASSWORD}, override with SEED_SELLER_PASSWORD):`);
    for (const l of logins) console.log(`  ${l}`);
  }
  console.log("Re-run `pnpm db:seed` to restart the Flash Deal / Deal of the Day timers.\n");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
