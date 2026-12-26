"use client";

import { LogOut } from "lucide-react";
import { useFormStatus } from "react-dom";
import { signOutAction } from "@/lib/auth/actions";

function Inner({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-11 cursor-pointer items-center gap-2 rounded-md border border-line bg-surface px-5 font-display text-ui font-bold leading-none text-ink-soft transition-colors hover:bg-field disabled:cursor-not-allowed disabled:text-muted-soft"
    >
      <LogOut size={16} aria-hidden />
      {pending ? "Signing out…" : label}
    </button>
  );
}

/** Clears the session and returns to the login page for the user's role. */
export function SignOutButton({ label = "Sign out" }: { label?: string }) {
  return (
    <form action={signOutAction}>
      <Inner label={label} />
    </form>
  );
}
