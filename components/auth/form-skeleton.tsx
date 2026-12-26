/** Shimmer placeholder for an auth form while client hooks resolve (design system §8 Skeleton). */
export function FormSkeleton({ fields = 2 }: { fields?: number }) {
  const bar =
    "rounded-md bg-[linear-gradient(90deg,var(--line)_25%,var(--bg-subtle)_50%,var(--line)_75%)] bg-size-[400px_100%] animate-[shimmer_1.4s_infinite_linear]";
  return (
    <div aria-hidden className="flex flex-col gap-5">
      {Array.from({ length: fields }, (_, i) => (
        <div key={i} className="flex flex-col gap-2.25">
          <div className={`${bar} h-3 w-20`} />
          <div className={`${bar} h-12.5 w-full`} />
        </div>
      ))}
      <div className={`${bar} mt-2 h-13 w-full`} />
    </div>
  );
}
