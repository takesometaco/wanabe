import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/HomePage";
import SearchTeachersPage from "@/pages/SearchTeachersPage";
import SearchInstitutionsPage from "@/pages/SearchInstitutionsPage";
import AddInstitutionPage from "@/pages/AddInstitutionPage";
import AddTeacherPage from "@/pages/AddTeacherPage";
import TeacherPage from "@/pages/TeacherPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/search/teachers" component={SearchTeachersPage} />
      <Route path="/search/institutions" component={SearchInstitutionsPage} />
      <Route path="/add/institution" component={AddInstitutionPage} />
      <Route path="/add/teacher" component={AddTeacherPage} />
      <Route path="/teacher/:id" component={TeacherPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
