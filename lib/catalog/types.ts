/** Serializable catalog shapes passed from server queries to (client) components. */

export type SellerRef = { name: string; slug: string };

/** Everything a ProductCard needs. `seller` is required: every product shows its seller. */
export type ProductCardData = {
  id: string;
  slug: string;
  title: string;
  seller: SellerRef;
  price: number;
  compareAt: number | null;
  rating: number;
  reviewCount: number;
  stock: number;
  isNew: boolean;
  imageUrl: string | null;
};

export type CategoryLink = { id: string; name: string; slug: string };

export type Department = CategoryLink & {
  groups: Array<CategoryLink & { items: CategoryLink[] }>;
};

export type DepartmentTile = CategoryLink & { productCount: number };

export type TopSeller = SellerRef & {
  id: string;
  tagline: string | null;
  rating: number;
  reviewCount: number;
  productCount: number;
};

export type TimedCollection = { endsAt: string; products: ProductCardData[] };

export type DealOfDay = {
  endsAt: string;
  product: ProductCardData;
  quantityTotal: number;
  quantitySold: number;
};

export type CategoryRail = { title: string; slug: string; products: ProductCardData[] };

export type HomeData = {
  flashDeal: TimedCollection | null;
  featured: ProductCardData[];
  departmentTiles: DepartmentTile[];
  featuredDeals: ProductCardData[];
  topSellers: TopSeller[];
  dealOfDay: DealOfDay | null;
  latest: ProductCardData[];
  newArrivals: ProductCardData[];
  bestSelling: ProductCardData[];
  topRated: ProductCardData[];
  brands: Array<{ name: string; slug: string }>;
  rails: CategoryRail[];
};

/** Whole-percent discount, or null when there is no (valid) compare-at price. */
export function discountPercent(price: number, compareAt: number | null): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round((1 - price / compareAt) * 100);
}
