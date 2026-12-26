import Image from "next/image";

type Props = {
  title: string;
  imageUrl?: string | null;
  /** Show the product title in the placeholder (mockup image slots). */
  label?: boolean;
  className?: string;
  sizes?: string;
};

/** Unsplash asks to be hotlinked from its CDN (already resized via URL params), not proxied. */
const isUnsplash = (url: string) => url.startsWith("https://images.unsplash.com/");

/** Product image, or the mockup's striped placeholder until real imagery is uploaded. */
export function ProductImage({ title, imageUrl, label = true, className = "", sizes = "260px" }: Props) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-field ${className}`}>
      {imageUrl ? (
        <Image src={imageUrl} alt={title} fill sizes={sizes} unoptimized={isUnsplash(imageUrl)} className="object-cover" />
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0 bg-[repeating-linear-gradient(45deg,color-mix(in_srgb,var(--ink)_2.2%,transparent)_0_10px,transparent_10px_20px)]"
          />
          {label && (
            <span aria-hidden className="relative px-4.5 text-center font-mono text-micro leading-normal tracking-[.02em] text-muted-soft">
              {title}
            </span>
          )}
        </>
      )}
    </div>
  );
}
