/** Shimmer skeleton block (design system §8). Size/shape come from className. */
export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`rounded-md bg-[linear-gradient(90deg,var(--line)_25%,var(--bg-subtle)_50%,var(--line)_75%)] bg-size-[400px_100%] animate-[shimmer_1.4s_infinite_linear] ${className}`}
    />
  );
}
