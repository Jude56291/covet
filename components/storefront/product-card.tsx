"use client";

import Link from "next/link";
import { Eye, Heart, ShoppingCart, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { discountPercent, type ProductCardData } from "@/lib/catalog/types";
import { count, money } from "@/lib/format";
import { useCart, useWishlist } from "@/lib/store/shop";
import { ProductImage } from "./product-image";
import { useQuickView } from "./quick-view";
import { RatingStars } from "./rating-stars";

/**
 * The marketplace product card (design system §8). `product.seller` is required by
 * type: every card shows which seller the product comes from.
 */
export function ProductCard({ product: p }: { product: ProductCardData }) {
  const openQuickView = useQuickView();
  const cart = useCart();
  const wishlist = useWishlist();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const discount = discountPercent(p.price, p.compareAt);
  const wished = wishlist.has(p.id);
  const href = `/product/${p.slug}`;
  const soldOut = p.stock <= 0;

  const addToCart = () => {
    cart.add(p, 1);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line-soft bg-surface shadow-xs transition-[box-shadow,transform] duration-250 hover:-translate-y-1 hover:shadow-md">
      <div className="relative">
        <Link href={href} tabIndex={-1} aria-hidden>
          <ProductImage title={p.title} imageUrl={p.imageUrl} className="aspect-square" />
        </Link>

        <button
          type="button"
          onClick={() => openQuickView(p)}
          aria-label={`Quick view: ${p.title}`}
          className="absolute top-1/2 left-1/2 z-3 flex size-12.5 -translate-1/2 scale-[.78] cursor-pointer items-center justify-center rounded-full bg-surface text-iris-500 opacity-0 shadow-md transition-[opacity,transform,background-color,color] duration-200 group-hover:scale-100 group-hover:opacity-100 hover:bg-iris-500 hover:text-white focus-visible:scale-100 focus-visible:opacity-100"
        >
          <Eye size={22} aria-hidden />
        </button>

        {discount && (
          <span className="absolute top-3 left-3 rounded-full bg-accent-bg px-2.25 py-1.5 font-sans text-micro font-semibold leading-none text-accent-fg">
            −{discount}%
          </span>
        )}
        {p.isNew && (
          <span className="absolute bottom-3 left-3 rounded-full bg-success-bg px-2.25 py-1.25 font-sans text-badge font-semibold uppercase leading-none tracking-caps text-success-solid">
            New
          </span>
        )}

        <button
          type="button"
          onClick={() => wishlist.toggle(p.id)}
          aria-label={wished ? `Remove ${p.title} from wishlist` : `Add ${p.title} to wishlist`}
          aria-pressed={wished}
          className="absolute top-2.5 right-2.5 flex size-9 cursor-pointer items-center justify-center rounded-full bg-surface/92 shadow-sm backdrop-blur-sm transition-transform duration-200 hover:scale-110"
        >
          <Heart size={18} className={wished ? "fill-error-solid text-error-solid" : "text-muted"} aria-hidden />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1.75 px-4 pt-4 pb-4.5">
        <Link
          href={`/store/${p.seller.slug}`}
          className="font-sans text-micro font-semibold uppercase leading-none tracking-caps text-iris-500"
        >
          {p.seller.name}
        </Link>
        <Link
          href={href}
          className="line-clamp-2 min-h-9.75 font-sans text-body font-medium leading-[1.4] text-ink hover:text-iris-600"
        >
          {p.title}
        </Link>
        <div className="flex items-center gap-1.5">
          <RatingStars rating={p.rating} />
          <span className="font-sans text-meta leading-none text-muted">({count(p.reviewCount)})</span>
        </div>
        <div className="mt-auto flex items-baseline gap-2 pt-1.5">
          <span className="font-display text-price font-bold leading-none text-ink">{money(p.price)}</span>
          {p.compareAt && <span className="font-sans text-ui leading-none text-muted-soft line-through">{money(p.compareAt)}</span>}
        </div>
        <button
          type="button"
          onClick={addToCart}
          disabled={soldOut}
          className={`mt-2 flex h-10 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border font-sans text-ui font-semibold leading-none transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${
            added
              ? "border-success-solid bg-success-bg text-success-solid"
              : "border-line bg-surface text-ink hover:border-iris-500 hover:bg-iris-500 hover:text-white"
          }`}
        >
          {added ? <Check size={16} aria-hidden /> : <ShoppingCart size={16} aria-hidden />}
          <span aria-live="polite">{soldOut ? "Sold out" : added ? "Added to cart" : "Add to cart"}</span>
        </button>
      </div>
    </article>
  );
}

/** Responsive product grid (auto-fill, minimum card width from the mockup). */
export function ProductGrid({ products, min = "210px" }: { products: ProductCardData[]; min?: "200px" | "210px" | "230px" }) {
  const cols = {
    "200px": "grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4.5",
    "210px": "grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-5",
    "230px": "grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-5",
  }[min];
  return (
    <div className={`grid ${cols}`}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
