import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-20 left-4 sm:bottom-6 sm:left-6 z-50 flex items-center justify-center h-10 w-10 rounded-full bg-muted/80 backdrop-blur-sm border text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(16px)",
        pointerEvents: isVisible ? "auto" : "none",
      }}
      aria-label="Back to top"
      data-testid="button-back-to-top"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
