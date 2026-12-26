"use client";

import { TriangleAlert } from "lucide-react";

/** Error state (design system §10): error-tone icon, message, retry. */
export function ErrorState({ reset, message = "We couldn't load this page." }: { reset: () => void; message?: string }) {
  return (
    <div role="alert" className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-cpad text-center">
      <span className="flex size-14 items-center justify-center rounded-lg bg-error-bg text-error">
        <TriangleAlert size={24} aria-hidden />
      </span>
      <div>
        <div className="font-display text-lead font-bold leading-tight text-ink">Something went wrong</div>
        <p className="mt-2 font-sans text-body leading-normal text-muted">{message}</p>
      </div>
      <button
        type="button"
        onClick={reset}
        className="h-11 cursor-pointer rounded-md bg-iris-500 px-6 font-display text-ui font-bold leading-none text-white transition-colors hover:bg-iris-600"
      >
        Try again
      </button>
    </div>
  );
}
