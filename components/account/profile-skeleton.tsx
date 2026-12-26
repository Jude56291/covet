import { Skeleton } from "@/components/skeleton";
import { AccountCard } from "./account-card";

/** Loading state of "Profile Info" (userdashboard.dc.html "Loading" view). */
export function ProfileSkeleton() {
  return (
    <AccountCard title="Profile Info">
      <div aria-busy className="mt-5 mb-8.5 flex flex-col items-center">
        <span className="sr-only">Loading your profile…</span>
        <Skeleton className="size-30 rounded-full" />
        <Skeleton className="mt-4 h-4 w-30" />
      </div>
      <div className="mx-auto grid max-w-210 grid-cols-1 gap-x-6 gap-y-5.5 sm:grid-cols-2">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i}>
            <Skeleton className="mb-2.5 h-2.75 w-[38%]" />
            <Skeleton className="h-12" />
          </div>
        ))}
      </div>
    </AccountCard>
  );
}

/** Sidebar placeholder while the session is read. */
export function SidebarSkeleton() {
  return (
    <div aria-hidden className="flex flex-col gap-2 rounded-xl border border-line-soft bg-surface p-3.5 shadow-xs">
      <div className="mb-2 flex items-center gap-3 border-b border-line-soft px-3 pt-3 pb-4">
        <Skeleton className="size-11.5 rounded-lg" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-3 w-36" />
        </div>
      </div>
      {Array.from({ length: 12 }, (_, i) => (
        <Skeleton key={i} className="h-10" />
      ))}
    </div>
  );
}
