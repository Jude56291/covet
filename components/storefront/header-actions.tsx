"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Heart, Minus, Plus, ShoppingCart, Trash2, Truck, X } from "lucide-react";
import { useState } from "react";
import { money } from "@/lib/format";
import { FREE_DELIVERY_THRESHOLD, useCart, useWishlist } from "@/lib/store/shop";
import { ProductImage } from "./product-image";

export function HeaderWishlist() {
  const { count } = useWishlist();
  return (
    <Link
      href="/dashboard/wishlist"
      aria-label={`Wishlist${count ? `, ${count} items` : ""}`}
      className="relative flex flex-col items-center gap-0.75 rounded-md px-2.5 py-1.5 text-ink-soft transition-colors duration-200 hover:bg-field hover:text-ink-soft"
    >
      <Heart size={21} aria-hidden />
      <span className="font-sans text-micro font-medium leading-none text-muted">Wishlist</span>
      {count > 0 && (
        <span className="absolute top-0.5 right-1 h-4.25 min-w-4.25 rounded-full bg-error-solid px-1 text-center font-sans text-badge font-semibold leading-4.25 text-white">
          {count}
        </span>
      )}
    </Link>
  );
}

/** Header cart button + hover popover. Items are grouped by seller (marketplace rule). */
export function CartPopover() {
  const cart = useCart();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  // Close when navigating away.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - cart.subtotal);
  const unlocked = cart.count > 0 && remaining === 0;
  const progress = Math.min(100, (cart.subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <div
      className="relative ml-1.5"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`My cart, ${cart.count} items, ${money(cart.subtotal)}`}
        onClick={() => setOpen((o) => !o)}
        className="flex cursor-pointer items-center gap-3 rounded-md border border-iris-100 bg-iris-50 py-2.25 pr-3.5 pl-3 transition-colors duration-200 hover:bg-iris-100"
      >
        <span className="relative text-iris-500">
          <ShoppingCart size={23} aria-hidden />
          <span className="absolute -top-1.75 -right-2 h-4.5 min-w-4.5 rounded-full bg-iris-500 px-1 text-center font-sans text-badge font-semibold leading-4.5 text-white">
            {cart.count}
          </span>
        </span>
        <span className="hidden text-left sm:block">
          <span className="mb-0.75 block font-sans text-micro leading-none text-muted">My cart</span>
          <span className="block font-display text-body font-bold leading-none text-ink">{money(cart.subtotal)}</span>
        </span>
      </button>

      {/* padding-top bridges the gap so the pointer can reach the panel */}
      <div
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute top-full right-0 z-60 w-97 max-w-[calc(100vw-2rem)] pt-3.5 transition-[opacity,transform] duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="overflow-hidden rounded-xl border border-line-soft bg-surface shadow-lg">
          <div className="flex items-center justify-between border-b border-iris-100 bg-iris-50 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8.5 items-center justify-center rounded-md bg-iris-500 text-white">
                <ShoppingCart size={18} aria-hidden />
              </span>
              <span className="font-display text-lead font-bold leading-none text-ink">Shopping Cart</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex cursor-pointer items-center gap-1.5 font-sans text-ui font-medium leading-none text-muted hover:text-ink"
            >
              <X size={16} aria-hidden />
              Close
            </button>
          </div>

          {cart.count === 0 ? (
            <div className="px-7 py-10 text-center">
              <div className="mx-auto mb-4 flex size-15 items-center justify-center rounded-lg bg-iris-50 text-iris-400">
                <ShoppingCart size={28} strokeWidth={1.7} aria-hidden />
              </div>
              <div className="mb-2 font-display text-lead font-bold leading-tight text-ink">Your cart is empty</div>
              <div className="font-sans text-ui leading-normal text-muted">Browse the marketplace and add something you love.</div>
            </div>
          ) : (
            <>
              <div className="max-h-80 overflow-y-auto px-5 py-2">
                {cart.groups.map((g) => (
                  <section key={g.seller.slug} aria-label={`Sold by ${g.seller.name}`}>
                    <div className="pt-3.5 pb-1.5 font-sans text-badge font-semibold uppercase leading-none tracking-caps text-iris-500">
                      Sold by {g.seller.name}
                    </div>
                    {g.items.map((item) => (
                      <div key={item.productId} className="flex gap-3.5 border-b border-line-soft py-3.5">
                        <Link href={`/product/${item.slug}`} tabIndex={-1} aria-hidden className="flex-none">
                          <ProductImage title={item.title} imageUrl={item.imageUrl ?? null} label={false} className="size-18.5 rounded-md" sizes="74px" />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/product/${item.slug}`}
                            className="line-clamp-2 font-sans text-ui-lg font-medium leading-snug text-ink hover:text-iris-600"
                          >
                            {item.title}
                          </Link>
                          <div className="mt-1.75 font-display text-body-lg font-bold leading-none text-ink">{money(item.price * item.qty)}</div>
                        </div>
                        <div className="flex flex-none flex-col items-center gap-2">
                          <button
                            type="button"
                            onClick={() => cart.remove(item.productId)}
                            aria-label={`Remove ${item.title}`}
                            className="flex size-7.5 cursor-pointer items-center justify-center rounded-sm text-error-solid hover:bg-error-bg"
                          >
                            <Trash2 size={16} aria-hidden />
                          </button>
                          <div className="flex flex-col items-center overflow-hidden rounded-md border border-line">
                            <button
                              type="button"
                              onClick={() => cart.setQty(item.productId, item.qty + 1)}
                              disabled={item.qty >= item.max}
                              aria-label={`Increase ${item.title}`}
                              className="flex h-7 w-7.5 cursor-pointer items-center justify-center bg-surface text-iris-500 hover:bg-iris-50 disabled:cursor-not-allowed disabled:text-muted-soft"
                            >
                              <Plus size={14} strokeWidth={2.2} aria-hidden />
                            </button>
                            <span className="w-7.5 border-y border-line-soft py-1.25 text-center font-display text-ui font-bold leading-none text-ink">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => cart.setQty(item.productId, item.qty - 1)}
                              disabled={item.qty <= 1}
                              aria-label={`Decrease ${item.title}`}
                              className="flex h-7 w-7.5 cursor-pointer items-center justify-center bg-surface text-muted hover:bg-field disabled:cursor-not-allowed disabled:text-muted-soft"
                            >
                              <Minus size={14} strokeWidth={2.2} aria-hidden />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </section>
                ))}
              </div>

              <div className="px-5 pt-4.5 pb-5">
                <div className="mb-2.5 flex items-center gap-2 font-sans text-ui leading-none">
                  <Truck size={18} className="text-iris-500" aria-hidden />
                  {unlocked ? (
                    <span className="font-semibold text-success-solid">You&apos;ve unlocked free delivery</span>
                  ) : (
                    <span className="text-ink-soft">
                      <span className="font-bold text-iris-500">{money(remaining)}</span> away from free delivery
                    </span>
                  )}
                </div>
                <div
                  className="mb-4.5 h-1.75 overflow-hidden rounded-full bg-line"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress)}
                  aria-label="Progress to free delivery"
                >
                  <div
                    className={`h-full rounded-full transition-[width] duration-300 ${unlocked ? "bg-success-solid" : "bg-linear-90 from-iris-400 to-iris-500"}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mb-4 flex items-baseline justify-between">
                  <span className="font-sans text-body font-medium leading-none text-muted">Subtotal</span>
                  <span className="font-display text-h2-sm font-extrabold leading-none text-ink">{money(cart.subtotal)}</span>
                </div>
                <div className="flex gap-2.5">
                  <Link
                    href="/cart"
                    className="flex h-12 flex-none items-center gap-1.5 whitespace-nowrap rounded-md border border-line bg-surface px-4 font-sans text-ui font-semibold leading-none text-ink transition-colors hover:bg-field hover:text-ink"
                  >
                    Expand cart
                    <ChevronRight size={15} aria-hidden />
                  </Link>
                  <Link
                    href="/checkout"
                    className="flex h-12 flex-1 items-center justify-center rounded-md bg-iris-500 font-display text-body font-bold leading-none text-white transition-colors hover:bg-iris-600 hover:text-white"
                  >
                    Proceed to Checkout
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const NAV = [
  { href: "/", label: "Home" },
  { href: "/brands", label: "Brands" },
  { href: "/offers", label: "Offers" },
  { href: "/sellers", label: "Sellers" },
  { href: "/gift-cards", label: "Gift Cards" },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {NAV.map(({ href, label }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex h-9.5 items-center rounded-sm px-3.5 font-sans text-ui-lg leading-none ${
              active ? "font-semibold text-iris-500" : "font-medium text-ink-soft hover:text-iris-500"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </>
  );
}
