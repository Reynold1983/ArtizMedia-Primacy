import { Link } from "wouter";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PHONE_NUMBER, WHATSAPP_NUMBER } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";
import heroCareImage from "@/assets/images/hero-care.jpg";

export function HeroSection() {
  const { t } = useLanguage();

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
  };

  const handleCall = () => {
    window.location.href = `tel:${PHONE_NUMBER.replace(/\s/g, "")}`;
  };

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroCareImage}
          alt="Professional healthcare at home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40 dark:from-background/98 dark:via-background/90 dark:to-background/60" />
      </div>

      <div className="container relative mx-auto px-4 py-20 md:py-28 lg:py-36">
        <div className="max-w-2xl">
          <Badge variant="secondary" className="mb-4" data-testid="badge-hero">
            {t("hero.tagline")}
          </Badge>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            {t("hero.title.main")}{" "}
            <span className="text-primary">{t("hero.title.highlight")}</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link href="/dignified-aging#assessment">
              <Button size="lg" className="w-full sm:w-auto gap-2" data-testid="button-hero-assessment">
                Free Golden Era Assessment
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              onClick={handleWhatsApp}
              className="gap-2"
              data-testid="button-hero-whatsapp"
            >
              <MessageCircle className="h-4 w-4" />
              {t("cta.whatsapp")}
            </Button>
          </div>

          <Link href="/immediate-care">
            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="button-hero-immediate-care">
              Need immediate care? Get urgent support now
              <ArrowRight className="h-3 w-3" />
            </button>
          </Link>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mt-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              <span>{t("support.247")}</span>
            </div>
            <button
              onClick={handleCall}
              className="flex items-center gap-2 hover:text-foreground transition-colors"
              data-testid="button-hero-call"
            >
              <Phone className="h-4 w-4" />
              <span>{PHONE_NUMBER}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
