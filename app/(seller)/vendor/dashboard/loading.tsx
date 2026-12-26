import { DashboardSkeleton } from "@/components/dashboard/states";
import { DashboardBody } from "@/components/dashboard/widgets";
import { Skeleton } from "@/components/skeleton";

export default function Loading() {
  return (
    <DashboardBody>
      <Skeleton className="h-15 w-90 max-w-full" />
      <DashboardSkeleton tiles={8} tileClass="h-18.5" />
    </DashboardBody>
  );
}
