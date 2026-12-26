/**
 * Fixed demo logins, one per role. `pnpm db:seed` (re)creates them and resets their
 * passwords, so these credentials always work in a local database.
 */

export const DEMO_CUSTOMER = {
  name: "Jude Daniel",
  email: "judedaniel9@gmail.com",
  password: "@Jude2026",
};

export const DEMO_ADMIN = {
  name: "Admin",
  email: "admin@gmail.com",
  password: "@admin2026",
};

export const DEMO_VENDOR = {
  name: "James Dawson",
  email: "vendor@gmail.com",
  password: "@vendor2026",
  phone: "+1 555 018 2290",
  store: {
    slug: "dawson-co",
    storeName: "Dawson & Co.",
    tagline: "Everyday apparel & goods",
    rating: 4.7,
    reviewCount: 46,
  },
};

/** Same row shape as PRODUCTS in catalog.ts: the demo vendor's own catalog. */
type Row = [string, string, string, string | null, number, number | null, number, number, number, number, boolean?];

export const DEMO_VENDOR_PRODUCTS: Row[] = [
  ["Vimly Women Blazer Suit", "dawson-co", "womens-fashion", null, 189, 229, 4.6, 38, 120, 45],
  ["Full-Grain Leather Shoulder Bag", "dawson-co", "womens-fashion", null, 249, null, 4.5, 52, 84, 70],
  ["Quilted Crossbody Bag", "dawson-co", "womens-fashion", null, 98, 120, 4.3, 21, 66, 30],
  ["Ugly Love: A Novel", "dawson-co", "books-stationery", null, 16, null, 4.8, 64, 140, 90],
  ["Trail Hydration Pack 2L", "dawson-co", "sports-outdoor", null, 54, 65, 4.4, 17, 48, 20],
  ["Merino Wool Crew Sweater", "dawson-co", "mens-fashion", null, 118, null, 4.2, 12, 31, 12],
];
