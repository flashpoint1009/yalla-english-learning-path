import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Builder from "./pages/Builder";
import StudioGate from "@/components/StudioGate";
import { StudioProvider } from "@/lib/studioStore";
import { HelmetProvider } from "react-helmet-async";
import PageMetadata from "@/components/PageMetadata";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider><QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <StudioProvider><BrowserRouter>
        <PageMetadata />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/builder" element={<StudioGate><Builder /></StudioGate>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter></StudioProvider>
    </TooltipProvider>
  </QueryClientProvider></HelmetProvider>
);

export default App;
