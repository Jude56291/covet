import type { DefaultSession } from "next-auth";
import type { Role, VendorStatus } from "@/lib/generated/prisma/enums";

declare module "next-auth" {
  interface User {
    role: Role;
    vendorId: string | null;
    vendorStatus: VendorStatus | null;
    remember?: boolean;
  }

  interface Session {
    user: {
      id: string;
      role: Role;
      vendorId: string | null;
      vendorStatus: VendorStatus | null;
    } & DefaultSession["user"];
  }
}
