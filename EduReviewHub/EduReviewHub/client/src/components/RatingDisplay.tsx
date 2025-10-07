import { StarRating } from "./StarRating";
import { getRatingColor } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface RatingDisplayProps {
  rating: number;
  totalReviews: number;
  showStars?: boolean;
}

export function RatingDisplay({ rating, totalReviews, showStars = true }: RatingDisplayProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={cn("text-6xl font-bold font-mono", getRatingColor(rating))}>
        {rating.toFixed(1)}
      </div>
      <div className="text-sm text-muted-foreground">из 5</div>
      {showStars && (
        <StarRating rating={rating} size="lg" />
      )}
      <div className="text-sm text-muted-foreground">
        {totalReviews} {totalReviews === 1 ? 'отзыв' : totalReviews < 5 ? 'отзыва' : 'отзывов'}
      </div>
    </div>
  );
}
