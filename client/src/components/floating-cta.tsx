import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-40 border-b bg-background/95 backdrop-blur-md shadow-sm"
      style={{
        transform: isVisible ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 300ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div className="container mx-auto px-4 py-2 flex items-center justify-between gap-4">
        <p className="text-sm font-medium hidden sm:block">
          Planning for your parents' care journey?
        </p>
        <p className="text-sm font-medium sm:hidden">
          65+ Care Planning
        </p>
        <Link href="/dignified-aging#assessment">
          <Button size="sm" className="gap-1.5 shrink-0" data-testid="button-floating-cta">
            Free 65+ Assessment
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
