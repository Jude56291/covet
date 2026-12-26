import { Skeleton } from "@/components/skeleton";

/** Shown while the seller/admin session is verified: the shell's outline, no data. */
export function ShellSkeleton() {
  return (
    <div aria-busy className="flex min-h-screen bg-bg-dash">
      <span className="sr-only">Loading…</span>
      <div className="hidden w-rail flex-none bg-ink lg:block" />
      <div className="hidden w-sidebar flex-none flex-col gap-3 border-r border-line bg-surface px-4 py-5 lg:flex">
        <Skeleton className="h-8.5 w-32" />
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
        <Skeleton className="mt-3 h-20 w-full rounded-lg" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-topbar items-center gap-4 border-b border-line bg-surface px-6.5">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="ml-auto h-11 w-40 rounded-full" />
        </div>
        <div className="mx-auto flex w-full max-w-310 flex-col gap-5.5 p-6.5">
          <Skeleton className="h-8 w-80" />
          <Skeleton className="h-55 rounded-xl" />
          <Skeleton className="h-80 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
