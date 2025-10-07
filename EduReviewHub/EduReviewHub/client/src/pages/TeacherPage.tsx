import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ArrowLeft, GraduationCap, MessageSquarePlus } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { RatingDisplay } from "@/components/RatingDisplay";
import { RatingDistribution } from "@/components/RatingDistribution";
import { ReviewCard } from "@/components/ReviewCard";
import { StarRating } from "@/components/StarRating";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertReviewSchema, type InsertReview, type TeacherWithStats, type Review } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function TeacherPage() {
  const [, params] = useRoute("/teacher/:id");
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [selectedRating, setSelectedRating] = useState(5);
  const [selectedGrade, setSelectedGrade] = useState<2 | 3 | 4 | 5>(5);

  const { data: teacher, isLoading: teacherLoading } = useQuery<TeacherWithStats>({
    queryKey: ["/api/teachers", params?.id],
    enabled: !!params?.id,
  });

  const { data: reviews, isLoading: reviewsLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews", params?.id],
    enabled: !!params?.id,
  });

  const form = useForm<InsertReview>({
    resolver: zodResolver(insertReviewSchema),
    defaultValues: {
      teacherId: params?.id || "",
      rating: 5,
      difficulty: 3,
      gradeReceived: 5,
      comment: "",
    },
  });

  const createReviewMutation = useMutation({
    mutationFn: async (data: InsertReview) => {
      return await apiRequest("POST", "/api/reviews", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/teachers", params?.id] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews", params?.id] });
      toast({
        title: "Успешно!",
        description: "Ваш отзыв добавлен",
      });
      form.reset();
      setShowReviewForm(false);
      setSelectedRating(5);
      setSelectedGrade(5);
    },
    onError: () => {
      toast({
        title: "Ошибка",
        description: "Не удалось добавить отзыв",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertReview) => {
    createReviewMutation.mutate({
      ...data,
      rating: selectedRating,
      gradeReceived: selectedGrade,
    });
  };

  if (teacherLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="h-8 bg-muted rounded animate-pulse w-48" />
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-7xl mx-auto">
            <Card className="p-8 animate-pulse">
              <div className="h-12 bg-muted rounded mb-4" />
              <div className="h-6 bg-muted rounded w-64" />
            </Card>
          </div>
        </main>
      </div>
    );
  }

  if (!teacher) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Учитель не найден</h2>
          <Button onClick={() => navigate("/")}>На главную</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/search/teachers")}
              data-testid="button-back"
              aria-label="Назад"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h2 className="text-xl font-semibold truncate">{teacher.fullName}</h2>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <Card className="p-8" data-testid="card-teacher-info">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex items-center gap-4 md:flex-col md:items-center">
                <div className="p-4 rounded-full bg-primary/10">
                  <GraduationCap className="h-12 w-12 text-primary" />
                </div>
              </div>
              
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2" data-testid="text-teacher-name">
                  {teacher.fullName}
                </h1>
                <p className="text-lg text-muted-foreground mb-1">{teacher.institution.name}</p>
                <p className="text-muted-foreground">{teacher.subject}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {teacher.institution.locationName}
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8">
              <RatingDisplay
                rating={teacher.averageRating}
                totalReviews={teacher.totalReviews}
              />
              <div className="mt-6 pt-6 border-t">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground mb-2">Уровень сложности</div>
                  <div className="text-3xl font-bold font-mono">{teacher.averageDifficulty.toFixed(1)}/5</div>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <RatingDistribution distribution={teacher.ratingDistribution} />
            </Card>
          </div>

          <div className="flex justify-center">
            <Button
              size="lg"
              onClick={() => setShowReviewForm(!showReviewForm)}
              data-testid="button-toggle-review-form"
            >
              <MessageSquarePlus className="h-5 w-5 mr-2" />
              {showReviewForm ? "Скрыть форму" : "Оставить отзыв"}
            </Button>
          </div>

          {showReviewForm && (
            <Card className="p-8 max-w-4xl mx-auto">
              <h3 className="text-xl font-semibold mb-6">Написать отзыв</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="rating"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Общая оценка (1-5)</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-4">
                            <StarRating
                              rating={selectedRating}
                              interactive
                              onRatingChange={setSelectedRating}
                              size="lg"
                              testIdPrefix="review-rating"
                            />
                            <span className="text-2xl font-bold" data-testid="text-selected-rating">{selectedRating}</span>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="difficulty"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Уровень сложности (1-5)</FormLabel>
                        <FormControl>
                          <div className="space-y-4">
                            <Slider
                              min={1}
                              max={5}
                              step={1}
                              value={[field.value]}
                              onValueChange={(values) => field.onChange(values[0])}
                              data-testid="slider-difficulty"
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                              <span>Легко</span>
                              <span className="font-medium text-foreground">{field.value}</span>
                              <span>Сложно</span>
                            </div>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="gradeReceived"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Какую оценку вы получали? (2-5)</FormLabel>
                        <FormControl>
                          <div className="flex gap-2">
                            {[2, 3, 4, 5].map((grade) => (
                              <Button
                                key={grade}
                                type="button"
                                variant={selectedGrade === grade ? "default" : "outline"}
                                onClick={() => setSelectedGrade(grade as 2 | 3 | 4 | 5)}
                                className="flex-1"
                                data-testid={`button-grade-${grade}`}
                              >
                                {grade}
                              </Button>
                            ))}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="comment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ваш отзыв</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Поделитесь своим опытом обучения у этого преподавателя..."
                            className="min-h-[120px] resize-none"
                            {...field}
                            data-testid="textarea-comment"
                          />
                        </FormControl>
                        <div className="text-sm text-muted-foreground">
                          {field.value.length} / минимум 10 символов
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowReviewForm(false)}
                      className="flex-1"
                      data-testid="button-cancel-review"
                    >
                      Отмена
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1"
                      disabled={createReviewMutation.isPending}
                      data-testid="button-submit-review"
                    >
                      {createReviewMutation.isPending ? "Отправка..." : "Отправить отзыв"}
                    </Button>
                  </div>
                </form>
              </Form>
            </Card>
          )}

          <div className="max-w-4xl mx-auto space-y-6">
            <h3 className="text-2xl font-bold">
              Отзывы ({reviews?.length || 0})
            </h3>
            
            {reviewsLoading && (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <Card key={i} className="p-6 h-32 animate-pulse bg-muted" />
                ))}
              </div>
            )}

            {!reviewsLoading && reviews && reviews.length > 0 && (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}

            {!reviewsLoading && (!reviews || reviews.length === 0) && (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">
                  Пока нет отзывов. Будьте первым, кто оставит отзыв!
                </p>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
