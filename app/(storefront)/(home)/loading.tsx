/** Home / storefront loading skeleton (hero + product rows). */
export default function Loading() {
  const bar =
    "rounded-md bg-[linear-gradient(90deg,var(--line)_25%,var(--bg-subtle)_50%,var(--line)_75%)] bg-size-[400px_100%] animate-[shimmer_1.4s_infinite_linear]";
  return (
    <div aria-busy className="mx-auto max-w-page px-cpad pt-8">
      <span className="sr-only">Loading…</span>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[250px_1fr]">
        <div className={`${bar} hidden h-95 rounded-xl lg:block`} />
        <div className={`${bar} h-95 rounded-2xl`} />
      </div>
      {[0, 1].map((row) => (
        <div key={row} className="pt-16">
          <div className={`${bar} mb-6 h-7 w-56`} />
          <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-5">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-line-soft bg-surface">
                <div className={`${bar} aspect-square rounded-none`} />
                <div className="flex flex-col gap-2.5 p-4">
                  <div className={`${bar} h-2.5 w-20`} />
                  <div className={`${bar} h-3.5 w-full`} />
                  <div className={`${bar} h-3.5 w-2/3`} />
                  <div className={`${bar} mt-2 h-10 w-full`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
