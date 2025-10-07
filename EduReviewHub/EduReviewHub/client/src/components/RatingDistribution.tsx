import { getRatingBgColor } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface RatingDistributionProps {
  distribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

export function RatingDistribution({ distribution }: RatingDistributionProps) {
  const total = Object.values(distribution).reduce((sum, count) => sum + count, 0);
  
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold mb-4">Распределение оценок</h3>
      {[5, 4, 3, 2, 1].map((rating) => {
        const count = distribution[rating as keyof typeof distribution];
        const percentage = total > 0 ? (count / total) * 100 : 0;
        
        return (
          <div key={rating} className="flex items-center gap-3">
            <div className="w-8 text-sm font-medium text-muted-foreground">
              {rating}
            </div>
            <div className="flex-1 h-6 bg-muted rounded-md overflow-hidden">
              <div
                className={cn("h-full transition-all duration-300", getRatingBgColor(rating))}
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="w-12 text-sm font-medium text-muted-foreground text-right">
              {count}
            </div>
          </div>
        );
      })}
      {total > 0 && (
        <div className="text-sm text-muted-foreground text-center pt-2">
          Всего голосов: {total}
        </div>
      )}
    </div>
  );
}
