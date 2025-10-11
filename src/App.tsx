import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import Index from "./pages/Index";
import AIAssistant from "./pages/AIAssistant";
import PlantGallery from "./pages/PlantGallery";
import BreathingExercises from "./pages/BreathingExercises";
import HealthLog from "./pages/HealthLog";
import CommunityReports from "./pages/CommunityReports";
import Trends from "./pages/Trends";
import Guides from "./pages/Guides";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
          <Route path="/plants" element={<PlantGallery />} />
          <Route path="/exercises" element={<BreathingExercises />} />
          <Route path="/health-log" element={<HealthLog />} />
          <Route path="/community" element={<CommunityReports />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/guides" element={<Guides />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
