import { useState } from "react";
import { Link } from "wouter";
import { X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SmartBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-primary text-primary-foreground py-2 px-4">
      <div className="container mx-auto flex items-center justify-center gap-2 text-center text-sm">
        <span className="hidden sm:inline">Planning for your parents' 65+ journey? Book a Free Dignified Aging Assessment Today.</span>
        <span className="sm:hidden">65+ Care Planning?</span>
        <Link href="/dignified-aging#assessment">
          <Button 
            variant="secondary" 
            size="sm" 
            className="gap-1 h-7 text-xs"
            data-testid="banner-cta"
          >
            Free 65+ Assessment
            <ArrowRight className="h-3 w-3" />
          </Button>
        </Link>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-primary-foreground/10 rounded transition-colors"
          aria-label="Close banner"
          data-testid="banner-close"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
