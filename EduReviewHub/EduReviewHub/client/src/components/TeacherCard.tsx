import { Card } from "@/components/ui/card";
import { StarRating } from "./StarRating";
import { getRatingColor, getRatingText } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { GraduationCap } from "lucide-react";
import { Link } from "wouter";
import type { TeacherWithStats } from "@shared/schema";

interface TeacherCardProps {
  teacher: TeacherWithStats;
}

export function TeacherCard({ teacher }: TeacherCardProps) {
  return (
    <Link href={`/teacher/${teacher.id}`}>
      <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all hover:shadow-lg" data-testid={`card-teacher-${teacher.id}`}>
        <div className="flex gap-6">
          <div className="flex flex-col items-center justify-center min-w-[100px]">
            <div className={cn("text-5xl font-bold font-mono", getRatingColor(teacher.averageRating))}>
              {teacher.averageRating.toFixed(1)}
            </div>
            <StarRating rating={teacher.averageRating} size="sm" />
            <div className="text-xs text-muted-foreground mt-1">
              {getRatingText(teacher.averageRating)}
            </div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-2xl font-semibold mb-2 truncate" data-testid={`text-teacher-name-${teacher.id}`}>
              {teacher.fullName}
            </h3>
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <GraduationCap className="h-4 w-4" />
              <span className="text-sm truncate">{teacher.institution.name}</span>
            </div>
            <div className="text-sm text-muted-foreground mb-3">
              {teacher.subject}
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="text-muted-foreground">
                Сложность: <span className="font-medium text-foreground">{teacher.averageDifficulty.toFixed(1)}/5</span>
              </div>
              <div className="text-muted-foreground">
                {teacher.totalReviews} {teacher.totalReviews === 1 ? 'отзыв' : teacher.totalReviews < 5 ? 'отзыва' : 'отзывов'}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
