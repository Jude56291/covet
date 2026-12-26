"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { Department } from "@/lib/catalog/types";
import { DepartmentGroups, DepartmentRow } from "@/components/storefront/mega-menu";

type Slide = {
  eyebrow: string;
  title: string;
  body: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

const SLIDES: Slide[] = [
  {
    eyebrow: "New season · 2,400+ sellers",
    title: "Everything you love, from sellers you trust.",
    body: "One storefront, one checkout, thousands of independent makers and brands. Discover today's best.",
    primary: { label: "Shop new arrivals", href: "#new-arrivals" },
    secondary: { label: "Explore deals", href: "#flash-deal" },
  },
  {
    eyebrow: "Flash Deal · live now",
    title: "Flagship tech, priced to move.",
    body: "Phones, headphones and styling tools from verified sellers. Prices climb back when the timer ends.",
    primary: { label: "Shop the Flash Deal", href: "#flash-deal" },
    secondary: { label: "Meet top sellers", href: "#top-sellers" },
  },
  {
    eyebrow: "For sellers",
    title: "Open your Covet store in minutes.",
    body: "Reach shoppers across the marketplace from one seller dashboard, with no listing or monthly fees.",
    primary: { label: "Start selling", href: "/vendor/register" },
    secondary: { label: "Seller login", href: "/vendor/login" },
  },
];

const AUTOPLAY_MS = 6500;

export function Hero({ departments }: { departments: Department[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused]);

  const current = active == null ? null : departments[active];
  const s = SLIDES[slide];

  return (
    <section className="mx-auto max-w-page px-cpad pt-8" aria-label="Featured">
      <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-[250px_1fr]" onMouseLeave={() => setActive(null)}>
        {/* category rail */}
        <nav aria-label="Shop by department" className="hidden rounded-xl border border-line-soft bg-surface p-2.5 shadow-xs lg:block">
          {departments.map((d, i) => (
            <DepartmentRow key={d.id} department={d} active={i === active} onActivate={() => setActive(i)} />
          ))}
        </nav>

        {/* mega panel, slides over the banner */}
        <div
          className={`absolute top-0 right-0 bottom-0 left-[calc(250px+--spacing(6))] z-30 hidden overflow-y-auto rounded-xl border border-line-soft bg-surface px-8.5 py-7.5 shadow-lg transition-[opacity,transform] duration-150 lg:block ${
            current ? "visible translate-x-0 opacity-100" : "pointer-events-none invisible -translate-x-1.5 opacity-0"
          }`}
        >
          {current && <DepartmentGroups department={current} size="lg" />}
        </div>

        {/* banner */}
        <div
          className="relative flex min-h-95 overflow-hidden rounded-2xl bg-linear-120 from-iris-900 via-iris-700 via-45% to-iris-500"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-roledescription="carousel"
        >
          <div aria-hidden className="absolute -top-20 -right-10 size-90 rounded-full bg-white/6" />
          <div aria-hidden className="absolute right-30 -bottom-30 size-70 rounded-full bg-white/5" />

          <div key={slide} className="relative z-2 flex max-w-full flex-col justify-center px-6 py-14 sm:px-13 md:max-w-[56%]" aria-live="polite">
            <span className="mb-5.5 inline-flex items-center gap-1.75 self-start rounded-full bg-white/14 px-3.25 py-2 font-sans text-meta font-semibold leading-none tracking-[.04em] text-white">
              {s.eyebrow}
            </span>
            <h1 className="m-0 mb-4.5 font-display text-h1-lg font-extrabold leading-[1.05] tracking-display text-white md:text-display">
              {s.title}
            </h1>
            <p className="m-0 mb-7.5 max-w-100 font-sans text-lead leading-[1.55] text-white/82">{s.body}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={s.primary.href}
                className="flex h-12.5 items-center gap-2.25 rounded-md bg-surface px-6.5 font-display text-body font-bold leading-none text-ink transition-transform duration-200 hover:-translate-y-0.5 hover:text-ink"
              >
                {s.primary.label}
                <ArrowRight size={17} strokeWidth={2.2} aria-hidden />
              </Link>
              <Link
                href={s.secondary.href}
                className="flex h-12.5 items-center rounded-md border border-white/35 px-6 font-sans text-body font-semibold leading-none text-white transition-colors duration-200 hover:bg-white/12 hover:text-white"
              >
                {s.secondary.label}
              </Link>
            </div>
            <div className="mt-9.5 flex gap-2" role="tablist" aria-label="Choose slide">
              {SLIDES.map((sl, i) => (
                <button
                  key={sl.title}
                  type="button"
                  role="tab"
                  aria-selected={i === slide}
                  aria-label={`Slide ${i + 1}: ${sl.title}`}
                  onClick={() => setSlide(i)}
                  className={`h-1.25 cursor-pointer rounded-full transition-[width,background-color] duration-300 ${i === slide ? "w-6.5 bg-white" : "w-2.25 bg-white/40 hover:bg-white/60"}`}
                />
              ))}
            </div>
          </div>

          <div className="relative z-2 hidden flex-1 items-center justify-center py-7.5 pr-10 md:flex">
            <div aria-hidden className="h-70 w-full rounded-xl border border-dashed border-white/30 bg-white/8" />
          </div>
        </div>
      </div>
    </section>
  );
}
