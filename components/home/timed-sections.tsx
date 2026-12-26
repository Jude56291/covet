"use client";

import Link from "next/link";
import { Zap } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import type { DealOfDay as DealOfDayData, ProductCardData, TimedCollection } from "@/lib/catalog/types";
import { discountPercent } from "@/lib/catalog/types";
import { money } from "@/lib/format";
import { useCart } from "@/lib/store/shop";
import { ProductGrid } from "@/components/storefront/product-card";
import { ProductImage } from "@/components/storefront/product-image";
import { ViewAll } from "@/components/storefront/section-header";
import { useCountdown } from "@/components/storefront/use-countdown";

function TimeBox({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1.25">
      <span
        className={`flex h-12 min-w-12 items-center justify-center rounded-md font-display text-stat font-bold leading-none text-white tabular-nums ${accent ? "bg-iris-500" : "bg-ink"}`}
      >
        {value}
      </span>
      <span className="font-sans text-badge font-medium uppercase leading-none tracking-[.08em] text-muted-soft">{label}</span>
    </div>
  );
}

const Colon = () => (
  <span aria-hidden className="mb-4 font-display text-stat font-bold leading-none text-iris-300">
    :
  </span>
);

export function FlashDeal({ deal }: { deal: TimedCollection }) {
  const t = useCountdown(deal.endsAt);
  if (t.done) return null; // Deal over: hide rather than show stale prices.
  return (
    <section id="flash-deal" aria-labelledby="flash-deal-title" className="mx-auto max-w-page scroll-mt-28 px-cpad pt-16">
      <div className="rounded-2xl border border-iris-100 bg-linear-120 from-iris-50 to-iris-25 px-7 pt-7 pb-7.5">
        <div className="mb-6.5 flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-lg bg-iris-500 text-white shadow-md">
              <Zap size={24} className="fill-white" strokeWidth={0} aria-hidden />
            </div>
            <div>
              <h2 id="flash-deal-title" className="m-0 font-display text-h3 font-bold leading-none tracking-heading text-ink">
                Flash Deal
              </h2>
              <p className="mt-2 font-sans text-ui-lg leading-none text-muted">Limited stock — prices climb back when the timer ends.</p>
            </div>
          </div>
          <div className="flex items-center gap-3.5" role="timer" aria-label={`Ends in ${t.d} days ${t.h} hours ${t.m} minutes`}>
            <span className="font-sans text-ui font-medium leading-none text-muted">Ends in</span>
            <div className="flex items-center gap-1.75">
              <TimeBox value={t.d} label="Days" />
              <Colon />
              <TimeBox value={t.h} label="Hrs" />
              <Colon />
              <TimeBox value={t.m} label="Min" />
              <Colon />
              <TimeBox value={t.s} label="Sec" accent />
            </div>
          </div>
          <ViewAll href="/offers?deal=flash" />
        </div>
        <ProductGrid products={deal.products} />
      </div>
    </section>
  );
}

export function DealOfDay({ deal }: { deal: DealOfDayData }) {
  const t = useCountdown(deal.endsAt);
  const cart = useCart();
  const p = deal.product;
  const discount = discountPercent(p.price, p.compareAt);
  const pct = Math.min(100, Math.round((deal.quantitySold / Math.max(1, deal.quantityTotal)) * 100));
  const soldOut = deal.quantitySold >= deal.quantityTotal || p.stock <= 0;
  if (t.done) return null;

  return (
    <aside
      aria-labelledby="dod-title"
      className="rounded-2xl bg-linear-160 from-ink to-iris-900 p-6.5 text-white lg:sticky lg:top-25"
    >
      <div className="mb-5 inline-flex items-center gap-2 font-sans text-micro font-semibold uppercase leading-none tracking-[.1em] text-iris-300">
        <span aria-hidden className="size-1.75 rounded-full bg-error-solid ring-4 ring-error-solid/25" />
        Deal of the Day
      </div>
      <Link href={`/product/${p.slug}`} className="relative mb-4.5 block overflow-hidden rounded-xl">
        <ProductImage title={p.title} imageUrl={p.imageUrl} className="aspect-square" sizes="290px" />
        {discount && (
          <span className="absolute top-3 left-3 rounded-full bg-error-solid px-2.5 py-1.5 font-display text-meta font-bold leading-none text-white">
            −{discount}%
          </span>
        )}
      </Link>
      <Link
        href={`/store/${p.seller.slug}`}
        className="font-sans text-micro font-semibold uppercase leading-none tracking-caps text-iris-300 hover:text-iris-200"
      >
        {p.seller.name}
      </Link>
      <h3 id="dod-title" className="mt-2 mb-3.5 font-display text-price font-semibold leading-[1.35] text-white">
        {p.title}
      </h3>
      <div className="mb-4.5 flex items-baseline gap-2.5">
        <span className="font-display text-h3 font-extrabold leading-none text-white">{money(p.price)}</span>
        {p.compareAt && <span className="font-sans text-body-lg leading-none text-white/45 line-through">{money(p.compareAt)}</span>}
      </div>
      <div
        className="mb-2.25 h-2 overflow-hidden rounded-full bg-white/14"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={deal.quantityTotal}
        aria-valuenow={deal.quantitySold}
        aria-label="Deal stock sold"
      >
        <div className="h-full rounded-full bg-linear-90 from-iris-400 to-iris-500" style={{ width: `${pct}%` }} />
      </div>
      <div className="mb-5 font-sans text-meta leading-none text-white/70">
        Sold <span className="font-semibold text-white">{deal.quantitySold}</span> of {deal.quantityTotal} — going fast
      </div>
      <div className="mb-5 flex gap-2" role="timer" aria-label={`Ends in ${t.h} hours ${t.m} minutes`}>
        {[
          [String(Number(t.d) * 24 + Number(t.h)).padStart(2, "0"), "Hrs"],
          [t.m, "Min"],
          [t.s, "Sec"],
        ].map(([v, l]) => (
          <div key={l} className="flex-1 rounded-md bg-white/8 py-2.5 text-center">
            <div className="font-display text-subtitle font-bold leading-none text-white tabular-nums">{v}</div>
            <div className="mt-1.25 font-sans text-badge font-medium uppercase leading-none tracking-caps text-white/50">{l}</div>
          </div>
        ))}
      </div>
      <button
        type="button"
        disabled={soldOut}
        onClick={() => {
          cart.add(p, 1);
          toast.success(`Added to cart · ${p.seller.name}`);
        }}
        className="h-12 w-full cursor-pointer rounded-md bg-surface font-display text-body font-bold leading-none text-ink transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {soldOut ? "Sold out" : "Grab the deal"}
      </button>
    </aside>
  );
}

export function BestTabs({ bestSelling, topRated }: { bestSelling: ProductCardData[]; topRated: ProductCardData[] }) {
  const [tab, setTab] = useState<"best" | "rated">("best");
  const products = tab === "best" ? bestSelling : topRated;
  const btn = (active: boolean) =>
    `h-10 cursor-pointer rounded-md px-5 font-sans text-ui-lg font-semibold leading-none transition-colors duration-200 ${
      active ? "border border-ink bg-ink text-white" : "border border-line bg-surface text-muted hover:text-ink"
    }`;
  return (
    <section className="mx-auto max-w-page px-cpad pt-18" aria-label="Best selling and top rated">
      <div className="mb-6 flex items-center gap-3" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "best"} onClick={() => setTab("best")} className={btn(tab === "best")}>
          Best Selling
        </button>
        <button type="button" role="tab" aria-selected={tab === "rated"} onClick={() => setTab("rated")} className={btn(tab === "rated")}>
          Top Rated
        </button>
        <span className="ml-auto">
          <ViewAll href={tab === "best" ? "/search?sort=best-selling" : "/search?sort=top-rated"} />
        </span>
      </div>
      <div role="tabpanel">
        <ProductGrid products={products} min="230px" />
      </div>
    </section>
  );
}
