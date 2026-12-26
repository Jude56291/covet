// No "use client": DashboardEmpty takes an icon component from server pages.
// DashboardError needs a click handler, so render it from a client file (error.tsx).
import Link from "next/link";
import { RotateCcw, TriangleAlert, type LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/skeleton";

const panel = "flex flex-col items-center rounded-xl bg-surface px-8 py-18 text-center";
const button =
  "flex h-11.5 cursor-pointer items-center gap-2 rounded-md bg-iris-500 px-6 font-sans text-ui-lg font-semibold leading-none text-white transition-colors duration-200 hover:bg-iris-600 hover:text-white";

/** Dashboard empty state (mockups' "Empty" view): dashed panel, iris icon, message, action. */
export function DashboardEmpty({
  icon: Icon,
  title,
  message,
  action,
}: {
  icon: LucideIcon;
  title: string;
  message: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className={`${panel} border border-dashed border-line-strong`}>
      <span className="mb-5.5 flex size-19.5 items-center justify-center rounded-2xl bg-iris-50 text-iris-400">
        <Icon size={36} strokeWidth={1.6} aria-hidden />
      </span>
      <div className="font-display text-stat font-bold leading-[1.2] text-ink">{title}</div>
      <p className={`mt-3 max-w-90 font-sans text-body leading-normal text-muted ${action ? "mb-6" : ""}`}>{message}</p>
      {action && (
        <Link href={action.href} className={button}>
          {action.label}
        </Link>
      )}
    </div>
  );
}

/** Dashboard error state (mockups' "Error" view) with retry. */
export function DashboardError({ title, message, onRetry }: { title: string; message: string; onRetry: () => void }) {
  return (
    <div role="alert" className={`${panel} border border-error-solid/20`}>
      <span className="mb-5.5 flex size-19.5 items-center justify-center rounded-2xl bg-error-bg text-error-solid">
        <TriangleAlert size={36} strokeWidth={1.7} aria-hidden />
      </span>
      <div className="font-display text-stat font-bold leading-[1.2] text-ink">{title}</div>
      <p className="mt-3 mb-6 max-w-90 font-sans text-body leading-normal text-muted">{message}</p>
      <button type="button" onClick={onRetry} className={button}>
        <RotateCcw size={16} strokeWidth={2} aria-hidden />
        Try again
      </button>
    </div>
  );
}

/** Dashboard loading state (mockups' "Loading" view): stat row + two blocks. */
export function DashboardSkeleton({ tiles, tileClass }: { tiles: number; tileClass: string }) {
  return (
    <div aria-busy className="flex flex-col gap-5.5">
      <span className="sr-only">Loading dashboard…</span>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: tiles }, (_, i) => (
          <Skeleton key={i} className={`rounded-lg ${tileClass}`} />
        ))}
      </div>
      <Skeleton className="h-55 rounded-xl" />
      <Skeleton className="h-80 rounded-xl" />
    </div>
  );
}
