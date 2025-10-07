import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Search, Plus, ArrowLeft } from "lucide-react";
import { Link, useLocation } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TeacherCard } from "@/components/TeacherCard";
import type { TeacherWithStats } from "@shared/schema";

export default function SearchTeachersPage() {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: teachers, isLoading } = useQuery<TeacherWithStats[]>({
    queryKey: ["/api/teachers", searchQuery],
  });

  const filteredTeachers = teachers?.filter(teacher =>
    teacher.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.institution.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const hasResults = filteredTeachers && filteredTeachers.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              data-testid="button-back"
              aria-label="Назад"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h2 className="text-xl font-semibold">Поиск учителей</h2>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Поиск по имени учителя, предмету или учебному заведению..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-teachers"
              />
            </div>
          </div>

          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="p-6 h-48 animate-pulse bg-muted" />
              ))}
            </div>
          )}

          {!isLoading && hasResults && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTeachers.map((teacher) => (
                <TeacherCard key={teacher.id} teacher={teacher} />
              ))}
            </div>
          )}

          {!isLoading && !hasResults && searchQuery && (
            <div className="flex flex-col items-center justify-center py-16 gap-6">
              <div className="text-center">
                <h3 className="text-2xl font-semibold mb-2">Учитель не найден</h3>
                <p className="text-muted-foreground mb-6">
                  По вашему запросу ничего не найдено. Добавьте учителя в базу!
                </p>
                <Link href="/add/teacher">
                  <Button size="lg" data-testid="button-add-teacher">
                    <Plus className="h-5 w-5 mr-2" />
                    Добавить учителя
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {!isLoading && !hasResults && !searchQuery && (
            <div className="flex flex-col items-center justify-center py-16 gap-6">
              <div className="text-center">
                <h3 className="text-2xl font-semibold mb-2">Начните поиск</h3>
                <p className="text-muted-foreground mb-6">
                  Введите имя учителя, предмет или название учебного заведения
                </p>
                <Link href="/add/teacher">
                  <Button variant="outline" data-testid="button-add-teacher-empty">
                    <Plus className="h-5 w-5 mr-2" />
                    Добавить учителя
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
