"use client";

import { DashboardError } from "@/components/dashboard/states";
import { DashboardBody } from "@/components/dashboard/widgets";

export default function AdminError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <DashboardBody wide>
      <DashboardError
        title="Couldn't load dashboard"
        message="Something went wrong while loading platform analytics. Please try again."
        onRetry={retry}
      />
    </DashboardBody>
  );
}
