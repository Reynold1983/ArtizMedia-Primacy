import { useEffect } from "react";
import { useLocation } from "wouter";
import { Home, Stethoscope, Heart, Activity, Globe, ArrowRight, Check } from "lucide-react";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SEOHead } from "@/components/seo-head";
import { StructuredData } from "@/components/structured-data";
import { SERVICES } from "@/lib/constants";
import { CTASection } from "@/components/cta-section";
import { useLanguage } from "@/lib/language-context";
import heroCareImage from "@/assets/images/hero-care.jpg";
import elderlyCareImage from "@/assets/images/elderly-care.jpg";
import rehabCareImage from "@/assets/images/rehab-care.jpg";
import palliativeCareImage from "@/assets/images/palliative-care.jpg";
import nriFamilyImage from "@/assets/images/nri-family.jpg";

const iconMap = {
  Home,
  Stethoscope,
  Heart,
  Activity,
  Globe,
};

const imageMap: Record<string, string> = {
  "in-home-care": heroCareImage,
  "nursing-care": elderlyCareImage,
  "palliative-care": palliativeCareImage,
  "rehabilitation": rehabCareImage,
  "overseas-family": nriFamilyImage,
};

export default function Services() {
  const [location] = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const element = document.getElementById(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location]);

  return (
    <>
      <SEOHead
        title="Our Services"
        description="Comprehensive in-home care services including nursing, palliative care, rehabilitation, and elderly care. Australian standard healthcare in Kerala starting from ₹8,000/month."
        keywords="home nursing Kerala, palliative care India, physiotherapy home visit, elderly care services, post-surgery care, stroke rehabilitation"
        canonicalPath="/services"
      />
      <StructuredData type="localBusiness" />
      <main>
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="outline" className="mb-4">{t("services.badge")}</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t("services.title")}
              </h1>
              <p className="text-lg text-muted-foreground">
                {t("services.subtitle")}
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="space-y-16">
              {SERVICES.map((service, index) => {
                const Icon = iconMap[service.icon as keyof typeof iconMap];
                const isEven = index % 2 === 0;

                return (
                  <div
                    key={service.id}
                    id={service.id}
                    className={`grid gap-8 lg:grid-cols-2 items-center ${
                      isEven ? "" : "lg:flex-row-reverse"
                    }`}
                    data-testid={`service-detail-${service.id}`}
                  >
                    <div className={isEven ? "lg:order-1" : "lg:order-2"}>
                      <div className="aspect-[4/3] rounded-lg overflow-hidden">
                        <img
                          src={imageMap[service.id]}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className={isEven ? "lg:order-2" : "lg:order-1"}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <Badge variant="secondary">{t("services.from")} ₹{service.startingPrice}{t("services.per.month")}</Badge>
                      </div>

                      <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                      <p className="text-muted-foreground mb-6">{service.description}</p>

                      <div className="grid gap-3 sm:grid-cols-2 mb-8">
                        {service.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-primary shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <Link href="/dignified-aging#assessment">
                        <Button className="gap-2" data-testid={`button-get-started-${service.id}`}>
                          {t("services.get.started")}
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <CTASection variant="compact" />
      </main>
    </>
  );
}
