import { useEffect } from "react";
import { Switch, Route } from "wouter";
import { HelmetProvider } from "react-helmet-async";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/lib/language-context";
import { SmartBanner } from "@/components/smart-banner";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { BackToTop } from "@/components/back-to-top";
import { initGA } from "@/lib/analytics";
import { useAnalytics } from "@/hooks/use-analytics";
import Home from "@/pages/home";
import Services from "@/pages/services";
import About from "@/pages/about";
import ImmediateCare from "@/pages/immediate-care";
import DignifiedAging from "@/pages/dignified-aging";
import Careers from "@/pages/careers";
import OverseasFamily from "@/pages/overseas-family";
import Contact from "@/pages/contact";
import Assessment from "@/pages/assessment";
import Franchise from "@/pages/franchise";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import NotFound from "@/pages/not-found";

function Router() {
  useAnalytics();
  
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/immediate-care" component={ImmediateCare} />
      <Route path="/about" component={About} />
      <Route path="/dignified-aging" component={DignifiedAging} />
      <Route path="/careers" component={Careers} />
      <Route path="/overseas-family" component={OverseasFamily} />
      <Route path="/contact" component={Contact} />
      <Route path="/assessment" component={Assessment} />
      <Route path="/franchise" component={Franchise} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    if (import.meta.env.VITE_GA_MEASUREMENT_ID) {
      initGA();
    }
  }, []);

  return (
    <HelmetProvider>
      <ThemeProvider defaultTheme="light" storageKey="primacy-theme">
        <LanguageProvider>
          <QueryClientProvider client={queryClient}>
            <TooltipProvider>
              <div className="flex min-h-screen flex-col overflow-x-hidden">
                <SmartBanner />
                <Header />
                <div className="flex-1">
                  <Router />
                </div>
                <Footer />
              </div>
              <FloatingWhatsApp />
              <BackToTop />
              <Toaster />
            </TooltipProvider>
          </QueryClientProvider>
        </LanguageProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
