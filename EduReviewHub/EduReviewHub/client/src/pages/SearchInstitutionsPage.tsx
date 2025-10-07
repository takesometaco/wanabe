import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Search, Plus, ArrowLeft, School } from "lucide-react";
import { Link, useLocation } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Institution } from "@shared/schema";

export default function SearchInstitutionsPage() {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: institutions, isLoading } = useQuery<Institution[]>({
    queryKey: ["/api/institutions", searchQuery],
  });

  const filteredInstitutions = institutions?.filter(inst =>
    inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inst.locationName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const hasResults = filteredInstitutions && filteredInstitutions.length > 0;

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
            <h2 className="text-xl font-semibold">Поиск учебных заведений</h2>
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
                placeholder="Поиск по названию учебного заведения или населенному пункту..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-institutions"
              />
            </div>
          </div>

          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="p-6 h-40 animate-pulse bg-muted" />
              ))}
            </div>
          )}

          {!isLoading && hasResults && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredInstitutions.map((institution) => (
                <Card
                  key={institution.id}
                  className="p-6 hover-elevate active-elevate-2 transition-all hover:shadow-lg"
                  data-testid={`card-institution-${institution.id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <School className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-semibold mb-2 truncate" data-testid={`text-institution-name-${institution.id}`}>
                        {institution.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {institution.locationName}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {institution.type === "school" ? "Школа" : "ВУЗ"}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {!isLoading && !hasResults && searchQuery && (
            <div className="flex flex-col items-center justify-center py-16 gap-6">
              <div className="text-center">
                <h3 className="text-2xl font-semibold mb-2">Учебное заведение не найдено</h3>
                <p className="text-muted-foreground mb-6">
                  По вашему запросу ничего не найдено. Добавьте учебное заведение в базу!
                </p>
                <Link href="/add/institution">
                  <Button size="lg" data-testid="button-add-institution">
                    <Plus className="h-5 w-5 mr-2" />
                    Добавить учебное заведение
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
                  Введите название учебного заведения или населенного пункта
                </p>
                <Link href="/add/institution">
                  <Button variant="outline" data-testid="button-add-institution-empty">
                    <Plus className="h-5 w-5 mr-2" />
                    Добавить учебное заведение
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
