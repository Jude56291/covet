import Link from "next/link";
import { ArrowRight, BadgeCheck, RotateCcw, Shield, ShoppingBag, Star, Store, Truck } from "lucide-react";
import type { ReactNode } from "react";
import type { CategoryRail, DepartmentTile, ProductCardData, TopSeller } from "@/lib/catalog/types";
import { discountPercent } from "@/lib/catalog/types";
import { count, money } from "@/lib/format";
import { ProductGrid } from "@/components/storefront/product-card";
import { ProductImage } from "@/components/storefront/product-image";
import { SectionHeader } from "@/components/storefront/section-header";

const Section = ({ children, id, label, top = "pt-18" }: { children: ReactNode; id?: string; label?: string; top?: string }) => (
  <section id={id} aria-label={label} className={`mx-auto max-w-page scroll-mt-28 px-cpad ${top}`}>
    {children}
  </section>
);

const card = "rounded-xl border border-line-soft bg-surface shadow-xs transition-[box-shadow,transform] duration-250 hover:-translate-y-0.75 hover:shadow-md";

export function ProductSection({
  title,
  subtitle,
  href,
  products,
  id,
}: {
  title: string;
  subtitle?: string;
  href: string;
  products: ProductCardData[];
  id?: string;
}) {
  if (!products.length) return null;
  return (
    <Section id={id}>
      <SectionHeader title={title} subtitle={subtitle} href={href} />
      <ProductGrid products={products} />
    </Section>
  );
}

export function CategoryTiles({ tiles }: { tiles: DepartmentTile[] }) {
  if (!tiles.length) return null;
  return (
    <Section label="Shop by category">
      <SectionHeader title="Shop by Category" href="/categories" linkLabel="All categories" />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
        {tiles.map((c) => (
          <Link key={c.id} href={`/category/${c.slug}`} className={`flex flex-col items-center gap-3.5 px-4 py-6.5 ${card}`}>
            <span className="flex size-16.5 items-center justify-center rounded-full bg-radial-[at_35%_30%] from-iris-100 to-iris-50 text-iris-500">
              <ShoppingBag size={26} strokeWidth={1.8} aria-hidden />
            </span>
            <span className="text-center">
              <span className="block font-sans text-body font-semibold leading-tight text-ink">{c.name}</span>
              <span className="mt-1.5 block font-sans text-meta leading-none text-muted-soft">
                {count(c.productCount)} {c.productCount === 1 ? "item" : "items"}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

export function FeaturedDeals({ products }: { products: ProductCardData[] }) {
  if (!products.length) return null;
  return (
    <Section label="Featured deals">
      <SectionHeader title="Featured Deals" subtitle="Save more on our most-loved products." href="/offers" />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
        {products.map((p) => {
          const discount = discountPercent(p.price, p.compareAt);
          return (
            <Link key={p.id} href={`/product/${p.slug}`} className={`flex items-center gap-3.5 p-3.5 ${card}`}>
              <span className="relative flex-none overflow-hidden rounded-md">
                <ProductImage title={p.title} imageUrl={p.imageUrl} label={false} className="size-20.5" sizes="82px" />
                {discount && (
                  <span className="absolute top-1.5 left-1.5 rounded-xs bg-accent-bg px-1.5 py-1 font-sans text-badge font-semibold leading-none text-accent-fg">
                    −{discount}%
                  </span>
                )}
              </span>
              <span className="min-w-0">
                <span className="mb-2 line-clamp-2 font-sans text-body font-medium leading-[1.35] text-ink">{p.title}</span>
                <span className="mb-1.5 block font-sans text-badge font-semibold uppercase leading-none tracking-caps text-muted">
                  {p.seller.name}
                </span>
                <span className="flex items-baseline gap-2">
                  <span className="font-display text-lead font-bold leading-none text-iris-500">{money(p.price)}</span>
                  {p.compareAt && <span className="font-sans text-small leading-none text-muted-soft line-through">{money(p.compareAt)}</span>}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}

export function PromoBanner() {
  return (
    <Section label="Promotion">
      <div className="relative flex min-h-60 items-center overflow-hidden rounded-2xl bg-linear-115 from-ink via-iris-900 via-60% to-iris-700">
        <div aria-hidden className="absolute -top-22.5 right-45 size-75 rounded-full bg-iris-400/18" />
        <div className="relative z-2 max-w-full px-6 py-11 sm:px-13 md:max-w-[56%]">
          <span className="mb-3.5 inline-block font-sans text-meta font-semibold uppercase leading-none tracking-[.1em] text-iris-300">
            Audio · Hanover Electronics
          </span>
          <h2 className="m-0 mb-5.5 font-display text-h1-lg font-extrabold leading-[1.1] tracking-display text-white md:text-promo">
            Dive into a world of
            <br />
            crystal-clear sound.
          </h2>
          <Link
            href="/category/electronics-audio"
            className="inline-flex h-12 items-center gap-2.25 rounded-md bg-surface px-6.5 font-display text-body font-bold leading-none text-ink transition-transform duration-200 hover:-translate-y-0.5 hover:text-ink"
          >
            Shop audio
            <ArrowRight size={17} strokeWidth={2.2} aria-hidden />
          </Link>
        </div>
        <div aria-hidden className="relative z-2 my-6 mr-10 hidden flex-1 self-stretch rounded-xl border border-dashed border-white/28 bg-white/7 md:block" />
      </div>
    </Section>
  );
}

export function TopSellers({ sellers }: { sellers: TopSeller[] }) {
  if (!sellers.length) return null;
  return (
    <Section id="top-sellers">
      <SectionHeader title="Top Sellers" subtitle="Independent stores our shoppers rate highest." href="/sellers" linkLabel="All sellers" />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-4.5">
        {sellers.map((s) => (
          <div key={s.id} className={`overflow-hidden ${card}`}>
            <div aria-hidden className="h-15 bg-linear-120 from-iris-100 to-iris-50" />
            <div className="px-4.5 pb-5">
              <div className="-mt-7 flex size-14 items-center justify-center rounded-lg border border-line-soft bg-surface text-iris-500 shadow-sm">
                <Store size={26} strokeWidth={1.8} aria-hidden />
              </div>
              <div className="mt-3.5 font-display text-lead font-bold leading-tight text-ink">{s.name}</div>
              {s.tagline && <div className="mt-1.5 font-sans text-small leading-none text-muted">{s.tagline}</div>}
              <div className="mt-3.5 flex items-center gap-1.5">
                <Star size={15} className="fill-star" strokeWidth={0} aria-hidden />
                <span className="font-display text-ui font-bold leading-none text-ink">{s.rating.toFixed(1)}</span>
                <span className="font-sans text-meta leading-none text-muted-soft">({count(s.reviewCount)})</span>
                <span className="ml-auto font-sans text-meta leading-none text-muted-soft">
                  {count(s.productCount)} {s.productCount === 1 ? "product" : "products"}
                </span>
              </div>
              <Link
                href={`/store/${s.slug}`}
                className="mt-4 flex h-10 w-full items-center justify-center rounded-md border border-line bg-surface font-sans text-ui font-semibold leading-none text-ink transition-colors duration-200 hover:border-iris-500 hover:bg-iris-500 hover:text-white"
              >
                Visit store
              </Link>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Brands({ brands }: { brands: Array<{ name: string; slug: string }> }) {
  if (!brands.length) return null;
  return (
    <Section label="Shop by brand">
      <SectionHeader title="Shop by Brand" href="/brands" linkLabel="All brands" />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-3.5">
        {brands.map((b) => (
          <Link
            key={b.slug}
            href={`/brand/${b.slug}`}
            className="flex h-19 items-center justify-center rounded-lg border border-line-soft bg-surface font-display text-subtitle font-semibold leading-none text-muted shadow-xs transition-[color,box-shadow] duration-250 hover:text-ink hover:shadow-md"
          >
            {b.name}
          </Link>
        ))}
      </div>
    </Section>
  );
}

export function CategoryRails({ rails }: { rails: CategoryRail[] }) {
  return (
    <>
      {rails.map((r) => (
        <Section key={r.slug} label={r.title}>
          <SectionHeader title={r.title} href={`/category/${r.slug}`} variant="rail" />
          <ProductGrid products={r.products} />
        </Section>
      ))}
    </>
  );
}

const TRUST = [
  { icon: Truck, title: "Fast delivery", sub: "Nationwide, 2–4 days" },
  { icon: Shield, title: "Secure payment", sub: "Encrypted Stripe checkout" },
  { icon: RotateCcw, title: "7-day returns", sub: "Hassle-free refunds" },
  { icon: BadgeCheck, title: "100% authentic", sub: "Verified sellers only" },
];

export function TrustBadges() {
  return (
    <Section label="Why shop with Covet" top="pt-20">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5 rounded-2xl border border-line-soft bg-surface p-8.5 shadow-xs">
        {TRUST.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="flex items-center gap-4">
            <span className="flex size-13 flex-none items-center justify-center rounded-lg bg-iris-50 text-iris-500">
              <Icon size={24} strokeWidth={1.9} aria-hidden />
            </span>
            <span>
              <span className="block font-display text-body font-semibold leading-tight text-ink">{title}</span>
              <span className="mt-1.25 block font-sans text-small leading-snug text-muted">{sub}</span>
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}
