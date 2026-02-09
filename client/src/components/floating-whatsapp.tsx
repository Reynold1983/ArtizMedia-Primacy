import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/constants";

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isVisible && !dismissed) {
      const tooltipTimer = setTimeout(() => setShowTooltip(true), 4000);
      return () => clearTimeout(tooltipTimer);
    }
  }, [isVisible, dismissed]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {showTooltip && !dismissed && (
        <div
          className="relative bg-card border rounded-md p-3 pr-8 shadow-lg max-w-[220px] animate-in fade-in slide-in-from-bottom-2 duration-300 hidden sm:block"
          style={{ animationFillMode: "forwards" }}
        >
          <button
            onClick={() => setDismissed(true)}
            className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Dismiss tooltip"
            data-testid="button-dismiss-whatsapp-tooltip"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <p className="text-sm text-foreground font-medium">Need help?</p>
          <p className="text-xs text-muted-foreground mt-1">
            Chat with our care team on WhatsApp
          </p>
          <div className="absolute bottom-[-6px] right-6 w-3 h-3 bg-card border-b border-r rotate-45" />
        </div>
      )}

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Primacy%20In-Home%20Care%20services.`}
        target="_blank"
        rel="noopener"
        className="group flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
        aria-label="Chat on WhatsApp"
        data-testid="button-floating-whatsapp"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#25D366] animate-ping opacity-20" />
      </a>
    </div>
  );
}
