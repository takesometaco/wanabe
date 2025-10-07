import { Card } from "@/components/ui/card";
import { StarRating } from "./StarRating";
import { Badge } from "@/components/ui/badge";
import { getRatingBgColor } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { ru } from "date-fns/locale";
import type { Review } from "@shared/schema";

interface ReviewCardProps {
  review: Review;
}

const gradeLabels = {
  2: "2 (неуд)",
  3: "3 (удовл)",
  4: "4 (хорошо)",
  5: "5 (отлично)",
};

export function ReviewCard({ review }: ReviewCardProps) {
  const timeAgo = formatDistanceToNow(new Date(review.createdAt), {
    addSuffix: true,
    locale: ru,
  });

  const getBorderColor = (rating: number): string => {
    if (rating >= 4.5) return "hsl(var(--chart-1))";
    if (rating >= 3.5) return "hsl(var(--chart-3))";
    if (rating >= 2.5) return "hsl(var(--chart-4))";
    return "hsl(var(--chart-5))";
  };

  return (
    <Card 
      className="p-6 border-l-4" 
      style={{ borderLeftColor: getBorderColor(review.rating) }}
      data-testid={`card-review-${review.id}`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <StarRating rating={review.rating} size="md" />
            <Badge variant="secondary" data-testid={`badge-difficulty-${review.id}`}>
              Сложность: {review.difficulty}/5
            </Badge>
            <Badge variant="outline" data-testid={`badge-grade-${review.id}`}>
              Оценка: {gradeLabels[review.gradeReceived as keyof typeof gradeLabels]}
            </Badge>
          </div>
          <div className="text-sm text-muted-foreground whitespace-nowrap">
            {timeAgo}
          </div>
        </div>
        
        <p className="text-base leading-relaxed" data-testid={`text-review-comment-${review.id}`}>
          {review.comment}
        </p>
      </div>
    </Card>
  );
}
