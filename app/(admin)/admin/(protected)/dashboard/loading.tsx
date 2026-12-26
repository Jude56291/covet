import { DashboardSkeleton } from "@/components/dashboard/states";
import { DashboardBody } from "@/components/dashboard/widgets";
import { Skeleton } from "@/components/skeleton";

export default function Loading() {
  return (
    <DashboardBody wide>
      <Skeleton className="h-15 w-90 max-w-full" />
      <DashboardSkeleton tiles={4} tileClass="h-24" />
    </DashboardBody>
  );
}
