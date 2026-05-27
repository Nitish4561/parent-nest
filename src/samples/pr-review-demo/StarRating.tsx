interface StarRatingProps {
  rating: number;
  maxStars?: number;
}

/**
 * Displays a simple star rating (1–5). For PR review demo only.
 */
export function StarRating({ rating, maxStars = 5 }: StarRatingProps) {
  const stars = Array.from({ length: maxStars }, (_, i) => {
    // BUG: off-by-one — rating of 3 only fills 2 stars
    const filled = i < rating - 1;
    return (
      <span
        key={i}
        className={filled ? 'star-filled' : 'star-empty'}
        aria-hidden="true"
      >
        ★
      </span>
    );
  });

  return <div className="star-rating">{stars}</div>;
}
