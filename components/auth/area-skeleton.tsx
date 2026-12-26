/** Loading state for protected areas while the session is verified on the server. */
export function AreaSkeleton() {
  const bar =
    "rounded-md bg-[linear-gradient(90deg,var(--line)_25%,var(--bg-subtle)_50%,var(--line)_75%)] bg-size-[400px_100%] animate-[shimmer_1.4s_infinite_linear]";
  return (
    <div aria-busy className="min-h-screen bg-bg-dash p-cpad">
      <span className="sr-only">Loading…</span>
      <div className="mx-auto flex max-w-page flex-col gap-5">
        <div className={`${bar} h-8 w-64`} />
        <div className={`${bar} h-40 w-full rounded-xl`} />
        <div className={`${bar} h-40 w-full rounded-xl`} />
      </div>
    </div>
  );
}
