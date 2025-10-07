import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { insertTeacherSchema, type InsertTeacher, type Institution } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function AddTeacherPage() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: institutions, isLoading: institutionsLoading } = useQuery<Institution[]>({
    queryKey: ["/api/institutions"],
  });

  const form = useForm<InsertTeacher>({
    resolver: zodResolver(insertTeacherSchema),
    defaultValues: {
      fullName: "",
      subject: "",
      institutionId: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertTeacher) => {
      return await apiRequest("POST", "/api/teachers", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/teachers"] });
      toast({
        title: "Успешно!",
        description: "Учитель добавлен",
      });
      navigate("/search/teachers");
    },
    onError: () => {
      toast({
        title: "Ошибка",
        description: "Не удалось добавить учителя",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertTeacher) => {
    createMutation.mutate(data);
  };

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
            <h2 className="text-xl font-semibold">Добавить учителя</h2>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8">
            {institutionsLoading ? (
              <div className="text-center py-8 text-muted-foreground">Загрузка...</div>
            ) : !institutions || institutions.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">
                  Сначала нужно добавить учебное заведение
                </p>
                <Button onClick={() => navigate("/add/institution")} data-testid="button-add-institution">
                  Добавить учебное заведение
                </Button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="institutionId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Учебное заведение</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-institution">
                              <SelectValue placeholder="Выберите учебное заведение" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {institutions.map((institution) => (
                              <SelectItem key={institution.id} value={institution.id}>
                                {institution.name} ({institution.locationName})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Полное имя учителя</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Например: Иванов Иван Иванович"
                            {...field}
                            data-testid="input-teacher-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Предмет</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Например: Математика, Физика, История"
                            {...field}
                            data-testid="input-subject"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-4 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => navigate("/search/teachers")}
                      className="flex-1"
                      data-testid="button-cancel"
                    >
                      Отмена
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1"
                      disabled={createMutation.isPending}
                      data-testid="button-submit"
                    >
                      {createMutation.isPending ? "Добавление..." : "Добавить"}
                    </Button>
                  </div>
                </form>
              </Form>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
}
