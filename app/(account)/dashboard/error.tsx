"use client";

import { AccountCard } from "@/components/account/account-card";
import { DashboardError } from "@/components/dashboard/states";

export default function AccountError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <AccountCard title="Profile Info">
      <div className="mt-4 [&>div]:border-none">
        <DashboardError
          title="Couldn't load your profile"
          message="Something went wrong while fetching your account details. Please try again."
          onRetry={retry}
        />
      </div>
    </AccountCard>
  );
}
