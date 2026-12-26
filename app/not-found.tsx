import Link from "next/link";
import { Compass } from "lucide-react";
import { Wordmark } from "@/components/wordmark";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <header className="border-b border-line-soft bg-surface">
        <div className="mx-auto flex h-18 max-w-page items-center px-cpad">
          <Wordmark href="/" size="text-h3" />
        </div>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-cpad py-20 text-center">
        <span className="flex size-15 items-center justify-center rounded-lg bg-iris-50 text-iris-400">
          <Compass size={28} strokeWidth={1.7} aria-hidden />
        </span>
        <div>
          <h1 className="font-display text-h1 font-extrabold leading-[1.1] tracking-heading text-ink">This page isn&apos;t here yet</h1>
          <p className="mx-auto mt-3 max-w-110 font-sans text-body leading-normal text-muted">
            The link may be broken, or this part of Covet is still being built.
          </p>
        </div>
        <Link
          href="/"
          className="flex h-11 items-center rounded-md bg-iris-500 px-6 font-display text-ui font-bold leading-none text-white transition-colors hover:bg-iris-600 hover:text-white"
        >
          Back to the marketplace
        </Link>
      </main>
    </div>
  );
}
