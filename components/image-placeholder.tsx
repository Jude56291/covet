/** Decorative striped placeholder used until real imagery is supplied (mockup image slots). */
export function ImagePlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`relative overflow-hidden border border-dashed border-placeholder-line bg-placeholder ${className}`}
    >
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,color-mix(in_srgb,var(--ink)_2%,transparent)_0_12px,transparent_12px_24px)]" />
    </div>
  );
}
