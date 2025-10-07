import { Card } from "@/components/ui/card";
import { GraduationCap, School } from "lucide-react";
import { Link } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Оцените учителя</h2>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-bold text-center mb-4" data-testid="text-page-title">
            Оцените учителя или учебное заведение
          </h1>
          <p className="text-center text-muted-foreground mb-12 text-lg">
            Делитесь своим опытом обучения в школах и вузах Алматинской области
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/search/teachers" data-testid="link-search-teachers">
              <Card className="p-8 hover-elevate active-elevate-2 cursor-pointer transition-all hover:shadow-lg" data-testid="card-option-teachers">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="p-4 rounded-full bg-primary/10">
                    <GraduationCap className="h-12 w-12 text-primary" />
                  </div>
                  <h2 className="text-2xl font-semibold">Учителя</h2>
                  <p className="text-muted-foreground">
                    Найдите и оцените преподавателей
                  </p>
                </div>
              </Card>
            </Link>

            <Link href="/search/institutions" data-testid="link-search-institutions">
              <Card className="p-8 hover-elevate active-elevate-2 cursor-pointer transition-all hover:shadow-lg" data-testid="card-option-institutions">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="p-4 rounded-full bg-primary/10">
                    <School className="h-12 w-12 text-primary" />
                  </div>
                  <h2 className="text-2xl font-semibold">Школы и ВУЗы</h2>
                  <p className="text-muted-foreground">
                    Найдите учебные заведения
                  </p>
                </div>
              </Card>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
