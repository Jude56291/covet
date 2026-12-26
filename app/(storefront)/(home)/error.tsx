"use client";

import { ErrorState } from "@/components/error-state";

export default function StorefrontError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return <ErrorState reset={retry} message="We couldn't load the marketplace right now." />;
}
