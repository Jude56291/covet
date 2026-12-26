import type { Metadata } from "next";
import { AccountCard } from "@/components/account/account-card";
import { ProfileForm } from "@/components/account/profile-form";
import { getMyProfile } from "@/lib/account/queries";

export const metadata: Metadata = { title: "My dashboard" };

/** Profile Info (userdashboard.dc.html). */
export default async function CustomerDashboardPage() {
  const me = await getMyProfile();
  const [firstName = "", ...rest] = me.name.trim().split(/\s+/);
  return (
    <AccountCard title="Profile Info">
      <ProfileForm
        name={me.name}
        firstName={firstName}
        lastName={rest.join(" ")}
        phone={me.phone?.replace(/^\+1\s*/, "") ?? ""}
        email={me.email}
      />
    </AccountCard>
  );
}
