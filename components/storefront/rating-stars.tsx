import { Star } from "lucide-react";

/** Five stars, filled to the rounded rating (design: star token on track token). */
export function RatingStars({ rating, size = 13 }: { rating: number; size?: number }) {
  const filled = Math.round(rating);
  return (
    <span className="flex gap-0.5" role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={0}
          className={i < filled ? "fill-star" : "fill-track"}
          aria-hidden
        />
      ))}
    </span>
  );
}
