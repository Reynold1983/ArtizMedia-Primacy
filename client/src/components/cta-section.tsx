import { Link } from "wouter";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE_NUMBER, WHATSAPP_NUMBER } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";
import { ScrollReveal } from "@/components/scroll-reveal";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  variant?: "default" | "compact";
}

export function CTASection({ 
  title, 
  subtitle,
  variant = "default"
}: CTASectionProps) {
  const { t } = useLanguage();
  
  const displayTitle = title || t("cta.get.started");
  const displaySubtitle = subtitle || t("cta.subtitle");

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
  };

  const handleCall = () => {
    window.location.href = `tel:${PHONE_NUMBER.replace(/\s/g, "")}`;
  };

  if (variant === "compact") {
    return (
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold">{displayTitle}</h2>
              <p className="text-primary-foreground/80">{displaySubtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/dignified-aging#assessment">
                <Button variant="secondary" size="lg" className="gap-2" data-testid="cta-compact-assessment">
                  Free Golden Era Assessment
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button
                variant="secondary"
                size="lg"
                onClick={handleWhatsApp}
                className="gap-2"
                data-testid="cta-compact-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                {t("cta.whatsapp")}
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <ScrollReveal variant="scale">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{displayTitle}</h2>
            <p className="text-lg text-primary-foreground/80 mb-8">{displaySubtitle}</p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
              <Link href="/dignified-aging#assessment">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto gap-2" data-testid="cta-book-assessment">
                  Free Golden Era Assessment
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button
                variant="secondary"
                size="lg"
                onClick={handleWhatsApp}
                className="gap-2"
                data-testid="cta-whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                {t("cta.whatsapp")}
              </Button>
            </div>

            <Link href="/immediate-care">
              <button className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors" data-testid="cta-immediate-care">
                Need immediate care instead? Contact our crisis support team
              </button>
            </Link>

            <div className="flex flex-wrap justify-center items-center gap-6 text-sm mt-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                <span>{t("support.247")}</span>
              </div>
              <button
                onClick={handleCall}
                className="flex items-center gap-2 hover:underline"
                data-testid="cta-call"
              >
                <Phone className="h-4 w-4" />
                <span>{PHONE_NUMBER}</span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
