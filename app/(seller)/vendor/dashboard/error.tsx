"use client";

import { DashboardError } from "@/components/dashboard/states";
import { DashboardBody } from "@/components/dashboard/widgets";

export default function VendorDashboardError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <DashboardBody>
      <DashboardError
        title="Couldn't load your dashboard"
        message="Something went wrong while loading your analytics. Please try again."
        onRetry={retry}
      />
    </DashboardBody>
  );
}
