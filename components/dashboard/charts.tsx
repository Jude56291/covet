"use client";

import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartOptions,
  type ScriptableContext,
} from "chart.js";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Doughnut, Line } from "react-chartjs-2";
import { RANGES, type Range, type TrendData } from "@/lib/dashboard/types";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, ArcElement);

// ───────────────────────── tokens → chart colors ─────────────────────────

const TOKENS = {
  iris: "--iris-500",
  success: "--success-solid",
  warning: "--warning-solid",
  info: "--info-solid",
  deep: "--iris-900",
  grid: "--line-soft",
  tick: "--muted-soft",
  ink: "--ink",
  font: "--font-instrument-sans",
} as const;
type Palette = Record<keyof typeof TOKENS, string>;
export type SeriesColor = "iris" | "success" | "warning" | "info" | "deep";

let palette: Palette | null = null;
/** Chart.js paints on canvas, so it needs resolved values: read them from :root once. */
function readPalette(): Palette {
  if (!palette) {
    const css = getComputedStyle(document.documentElement);
    palette = Object.fromEntries(
      Object.entries(TOKENS).map(([k, v]) => [k, css.getPropertyValue(v).trim()]),
    ) as Palette;
  }
  return palette;
}
const noop = () => () => {};
const usePalette = () => useSyncExternalStore(noop, readPalette, () => null);

function alpha(hex: string, a: number): string {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

// ───────────────────────── trend (line) card ─────────────────────────

export type TrendSeries = {
  label: string;
  color: SeriesColor;
  /** Area under the line: a fading gradient from `alpha`, or a flat wash at `alpha`. */
  fill: { type: "gradient" | "flat"; alpha: number };
};

const RANGE_LABEL: Record<Range, string> = { year: "This Year", month: "This Month", week: "This Week" };

/** Card with title, This Year/Month/Week tabs, centered legend and a 300px area chart. */
export function TrendCard({
  title,
  icon,
  series,
  data,
  compactHeader = false,
}: {
  title: string;
  icon: ReactNode;
  series: TrendSeries[];
  data: TrendData;
  /** Admin variant: tighter header, legend with vertical margin. */
  compactHeader?: boolean;
}) {
  const [range, setRange] = useState<Range>("year");
  return (
    <section className="rounded-xl border border-line-soft bg-surface px-6.5 py-6 shadow-xs">
      <div className={`flex flex-wrap items-center justify-between gap-3 ${compactHeader ? "mb-2" : "mb-4.5"}`}>
        <div className="flex items-center gap-2.5">
          <span className="flex size-7.5 items-center justify-center rounded-sm bg-iris-50 text-iris-500">{icon}</span>
          <h2 className="font-display text-price font-bold leading-none text-ink">{title}</h2>
        </div>
        <div role="tablist" aria-label={`${title} range`} className="flex gap-1 rounded-md bg-line-soft p-1">
          {RANGES.map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={range === r}
              onClick={() => setRange(r)}
              className={`h-8 cursor-pointer rounded-sm px-3.5 font-sans text-meta leading-none transition-colors ${
                range === r ? "bg-iris-500 font-semibold text-white" : "font-medium text-muted hover:text-ink"
              }`}
            >
              {RANGE_LABEL[r]}
            </button>
          ))}
        </div>
      </div>
      <Legend items={series.map((s) => ({ label: s.label, color: s.color }))} className={compactHeader ? "my-3.5" : "mb-3"} />
      <div className="relative h-75">
        <TrendChart series={series} labels={data[range].labels} values={data[range].values} />
      </div>
    </section>
  );
}

const DOT: Record<SeriesColor, string> = {
  iris: "bg-iris-500",
  success: "bg-success-solid",
  warning: "bg-warning-solid",
  info: "bg-info-solid",
  deep: "bg-iris-900",
};

function Legend({ items, className }: { items: Array<{ label: string; color: SeriesColor }>; className: string }) {
  return (
    <div className={`flex items-center justify-center gap-6 ${className}`}>
      {items.map((i) => (
        <div key={i.label} className="flex items-center gap-2 font-sans text-small font-medium leading-none text-ink-soft">
          <span className={`size-2.75 rounded-full ${DOT[i.color]}`} />
          {i.label}
        </div>
      ))}
    </div>
  );
}

function TrendChart({ series, labels, values }: { series: TrendSeries[]; labels: string[]; values: number[][] }) {
  const p = usePalette();
  if (!p) return null;

  const datasets = series.map((s, i) => {
    const color = p[s.color];
    return {
      label: s.label,
      data: values[i] ?? [],
      borderColor: color,
      borderWidth: 2.5,
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointHoverBackgroundColor: color,
      backgroundColor:
        s.fill.type === "flat"
          ? alpha(color, s.fill.alpha)
          : (ctx: ScriptableContext<"line">) => {
              const { ctx: c, chartArea } = ctx.chart;
              if (!chartArea) return alpha(color, 0);
              const g = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
              g.addColorStop(0, alpha(color, s.fill.alpha));
              g.addColorStop(1, alpha(color, 0));
              return g;
            },
    };
  });

  const font = { family: p.font };
  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: p.ink,
        titleFont: font,
        bodyFont: font,
        padding: 10,
        cornerRadius: 8,
        callbacks: { label: (c) => ` ${c.dataset.label}: $${c.formattedValue}` },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { callback: (v) => `$${v}`, font, color: p.tick },
        grid: { color: p.grid },
        border: { display: false, dash: [4, 4] },
      },
      x: { ticks: { font, color: p.tick }, grid: { display: false }, border: { display: false } },
    },
  };

  return <Line data={{ labels, datasets }} options={options} aria-label="Trend chart" role="img" />;
}

// ───────────────────────── user overview (donut) ─────────────────────────

export function UserOverviewCard({ segments }: { segments: Array<{ label: string; value: number; color: SeriesColor }> }) {
  return (
    <section className="rounded-xl border border-line-soft bg-surface px-6.5 py-6 shadow-xs">
      <h2 className="mb-5 font-display text-price font-bold leading-none text-ink">User Overview</h2>
      <div className="relative mb-5 h-57.5">
        <Donut segments={segments} />
      </div>
      <ul className="flex flex-col gap-3">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-2.5 font-sans text-ui font-medium leading-none text-ink-soft">
            <span className={`size-2.5 rounded-full ${DOT[s.color]}`} />
            {s.label} ({s.value})
          </li>
        ))}
      </ul>
    </section>
  );
}

function Donut({ segments }: { segments: Array<{ label: string; value: number; color: SeriesColor }> }) {
  const p = usePalette();
  if (!p) return null;
  const font = { family: p.font };
  return (
    <Doughnut
      role="img"
      aria-label="Users by type"
      data={{
        labels: segments.map((s) => s.label),
        datasets: [{ data: segments.map((s) => s.value), backgroundColor: segments.map((s) => p[s.color]), borderWidth: 0, hoverOffset: 6 }],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        cutout: "68%",
        plugins: { legend: { display: false }, tooltip: { backgroundColor: p.ink, titleFont: font, bodyFont: font, padding: 10, cornerRadius: 8 } },
      }}
    />
  );
}
