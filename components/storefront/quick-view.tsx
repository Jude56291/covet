"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Minus, Plus, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import toast from "react-hot-toast";
import { discountPercent, type ProductCardData } from "@/lib/catalog/types";
import { count, money } from "@/lib/format";
import { useCart, useWishlist } from "@/lib/store/shop";
import { ProductImage } from "./product-image";
import { RatingStars } from "./rating-stars";

const QuickViewContext = createContext<(p: ProductCardData) => void>(() => {});

/** Open the quick-view modal for a product from any ProductCard. */
export const useQuickView = () => useContext(QuickViewContext);

export function QuickViewProvider({ children }: { children: ReactNode }) {
  const [product, setProduct] = useState<ProductCardData | null>(null);
  const open = useCallback((p: ProductCardData) => setProduct(p), []);
  return (
    <QuickViewContext.Provider value={open}>
      {children}
      {product && <QuickViewModal key={product.id} product={product} onClose={() => setProduct(null)} />}
    </QuickViewContext.Provider>
  );
}

function QuickViewModal({ product: p, onClose }: { product: ProductCardData; onClose: () => void }) {
  const [qty, setQty] = useState(1);
  const [thumb, setThumb] = useState(0);
  const cart = useCart();
  const wishlist = useWishlist();
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const discount = discountPercent(p.price, p.compareAt);
  const wished = wishlist.has(p.id);
  const inStock = p.stock > 0;

  // Escape closes; lock page scroll; focus the dialog.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const addToCart = () => {
    cart.add(p, qty);
    toast.success(`Added to cart · ${p.seller.name}`);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-200 flex items-center justify-center bg-ink/55 p-6 backdrop-blur-[3px]"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="qv-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[90vh] w-full max-w-235 grid-cols-1 overflow-y-auto rounded-2xl bg-surface shadow-xl outline-none md:grid-cols-2"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-5 flex size-9.5 cursor-pointer items-center justify-center rounded-full bg-field text-muted transition-colors hover:bg-iris-100 hover:text-iris-700"
        >
          <X size={18} aria-hidden />
        </button>

        {/* image side */}
        <div className="border-line-soft p-7.5 md:border-r">
          <div className="relative overflow-hidden rounded-xl border border-line-soft">
            <ProductImage title={p.title} imageUrl={p.imageUrl} className="aspect-square" sizes="470px" />
            {discount && (
              <span className="absolute top-3.5 left-3.5 rounded-full bg-accent-bg px-2.75 py-1.75 font-sans text-meta font-semibold leading-none text-accent-fg">
                −{discount}%
              </span>
            )}
          </div>
          <div className="mt-4 flex gap-3">
            {[0, 1, 2].map((k) => (
              <button
                key={k}
                type="button"
                aria-label={`View image ${k + 1}`}
                aria-pressed={k === thumb}
                onClick={() => setThumb(k)}
                className={`relative size-15 flex-none cursor-pointer overflow-hidden rounded-md border-2 ${k === thumb ? "border-iris-500" : "border-line"}`}
              >
                <ProductImage title={p.title} imageUrl={p.imageUrl} label={false} className="size-full" sizes="60px" />
              </button>
            ))}
          </div>
        </div>

        {/* details side */}
        <div className="p-8.5">
          <Link
            href={`/store/${p.seller.slug}`}
            className="mb-3 inline-block font-sans text-micro font-semibold uppercase leading-none tracking-caps text-iris-500"
          >
            {p.seller.name}
          </Link>
          <h2 id="qv-title" className="m-0 mb-4 font-display text-h3 font-bold leading-tight tracking-heading text-ink">
            {p.title}
          </h2>
          <div className="flex items-center gap-4 border-b border-line-soft pb-4.5 font-sans text-ui-lg leading-none text-muted">
            <span className="flex items-center gap-2">
              <RatingStars rating={p.rating} />
              <span>
                <span className="font-semibold text-ink">{count(p.reviewCount)}</span> Reviews
              </span>
            </span>
            <span aria-hidden className="h-3.5 w-px bg-line" />
            <span className={inStock ? "text-success" : "text-error"}>{inStock ? "In stock" : "Out of stock"}</span>
          </div>

          <div className="mt-5 mb-5.5 flex items-baseline gap-3">
            <span className="font-display text-h1-xl font-extrabold leading-none text-iris-500">{money(p.price)}</span>
            {p.compareAt && (
              <span className="font-sans text-lead leading-none text-muted-soft line-through">{money(p.compareAt)}</span>
            )}
          </div>

          <div className="mb-5.5 flex items-center gap-4">
            <span className="font-sans text-body font-medium leading-none text-ink-soft">Qty</span>
            <div className="flex items-center overflow-hidden rounded-md border border-line">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-11.5 w-11 cursor-pointer items-center justify-center bg-surface text-muted hover:bg-field"
              >
                <Minus size={16} strokeWidth={2.2} aria-hidden />
              </button>
              <span
                aria-live="polite"
                className="w-14 border-x border-line-soft text-center font-display text-body-lg font-bold leading-11.5 text-ink"
              >
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(Math.max(1, p.stock), q + 1))}
                className="flex h-11.5 w-11 cursor-pointer items-center justify-center bg-surface text-iris-500 hover:bg-iris-50"
              >
                <Plus size={16} strokeWidth={2.2} aria-hidden />
              </button>
            </div>
          </div>

          <div className="mb-6 font-sans text-body-lg font-medium leading-none text-ink-soft">
            Total Price :{" "}
            <span className="ml-1 font-display text-stat font-extrabold leading-none text-iris-500">{money(p.price * qty)}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={!inStock}
              onClick={() => {
                cart.add(p, qty);
                router.push("/checkout");
              }}
              className="h-13 flex-1 cursor-pointer rounded-md bg-iris-500 font-display text-body font-bold leading-none text-white transition-colors hover:bg-iris-600 disabled:cursor-not-allowed disabled:bg-iris-300"
            >
              Buy now
            </button>
            <button
              type="button"
              disabled={!inStock}
              onClick={addToCart}
              className="h-13 flex-1 cursor-pointer rounded-md bg-ink font-display text-body font-bold leading-none text-white transition-opacity hover:opacity-88 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Add to cart
            </button>
            <button
              type="button"
              aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wished}
              onClick={() => wishlist.toggle(p.id)}
              className={`flex size-13 flex-none cursor-pointer items-center justify-center rounded-md border bg-surface transition-colors ${
                wished ? "border-error-solid/30 text-error-solid" : "border-line text-muted hover:border-error-solid/30 hover:text-error-solid"
              }`}
            >
              <Heart size={20} className={wished ? "fill-error-solid" : ""} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
