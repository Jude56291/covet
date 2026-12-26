import type { ReactNode } from "react";

/** White content card of the customer dashboard, with the iris-underlined title. */
export function AccountCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="min-h-160 min-w-0 rounded-xl border border-line-soft bg-surface px-5 pt-8 pb-10 shadow-xs sm:px-9">
      <div className="mb-2">
        <h1 className="m-0 font-display text-h2-sm font-bold leading-none tracking-heading text-ink">{title}</h1>
        <div className="mt-3 h-0.75 w-11 rounded-xs bg-iris-500" />
      </div>
      {children}
    </section>
  );
}
