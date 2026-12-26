"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import type { ProductCardData, SellerRef } from "@/lib/catalog/types";

/**
 * Client cart + wishlist (guest), persisted to localStorage and synced across tabs.
 * Prices here are display snapshots only: checkout must re-price on the server.
 * Server-side persistence for signed-in users arrives with the cart phase.
 */

export const FREE_DELIVERY_THRESHOLD = 50;

export type CartItem = {
  productId: string;
  slug: string;
  title: string;
  seller: SellerRef;
  price: number;
  imageUrl: string | null;
  qty: number;
  /** Max purchasable (stock at time of adding). */
  max: number;
};

type ShopState = { cart: CartItem[]; wishlist: string[] };

const KEY = "covet:shop:v1";
const EMPTY: ShopState = { cart: [], wishlist: [] };

let state: ShopState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ShopState>;
      state = {
        cart: Array.isArray(parsed.cart) ? parsed.cart.filter((i) => i && typeof i.productId === "string" && i.qty > 0) : [],
        wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist.filter((x) => typeof x === "string") : [],
      };
    }
  } catch {
    state = EMPTY;
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    loaded = false;
    load();
    emit();
  });
}

function emit() {
  for (const l of listeners) l();
}

function set(next: ShopState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage full or disabled: keep in memory
  }
  emit();
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => {
  load();
  return state;
};
const getServerSnapshot = () => EMPTY;

function useShop() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const clamp = (n: number, max: number) => Math.max(1, Math.min(n, Math.max(1, max)));

// ───────────────────────── Cart ─────────────────────────

export function useCart() {
  const { cart } = useShop();

  const add = useCallback((p: ProductCardData, qty = 1) => {
    const existing = state.cart.find((i) => i.productId === p.id);
    const cartNext = existing
      ? state.cart.map((i) => (i.productId === p.id ? { ...i, qty: clamp(i.qty + qty, p.stock), max: p.stock, price: p.price, imageUrl: p.imageUrl } : i))
      : [
          ...state.cart,
          { productId: p.id, slug: p.slug, title: p.title, seller: p.seller, price: p.price, imageUrl: p.imageUrl, qty: clamp(qty, p.stock), max: p.stock },
        ];
    set({ ...state, cart: cartNext });
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    set({ ...state, cart: state.cart.map((i) => (i.productId === productId ? { ...i, qty: clamp(qty, i.max) } : i)) });
  }, []);

  const remove = useCallback((productId: string) => {
    set({ ...state, cart: state.cart.filter((i) => i.productId !== productId) });
  }, []);

  return useMemo(() => {
    const count = cart.reduce((a, i) => a + i.qty, 0);
    const subtotal = cart.reduce((a, i) => a + i.price * i.qty, 0);
    // Marketplace rule: carts group by seller.
    const bySeller = new Map<string, { seller: SellerRef; items: CartItem[] }>();
    for (const item of cart) {
      const g = bySeller.get(item.seller.slug) ?? { seller: item.seller, items: [] };
      g.items.push(item);
      bySeller.set(item.seller.slug, g);
    }
    return { items: cart, groups: [...bySeller.values()], count, subtotal, add, setQty, remove };
  }, [cart, add, setQty, remove]);
}

// ───────────────────────── Wishlist ─────────────────────────

export function useWishlist() {
  const { wishlist } = useShop();
  const toggle = useCallback((productId: string) => {
    const has = state.wishlist.includes(productId);
    set({ ...state, wishlist: has ? state.wishlist.filter((x) => x !== productId) : [...state.wishlist, productId] });
    return !has;
  }, []);
  return useMemo(() => ({ ids: wishlist, count: wishlist.length, has: (id: string) => wishlist.includes(id), toggle }), [wishlist, toggle]);
}
