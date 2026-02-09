import { Link } from "wouter";
import { Home, Stethoscope, Heart, Activity, Globe, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SERVICES } from "@/lib/constants";
import { ScrollReveal, StaggerChildren } from "@/components/scroll-reveal";
import { useLanguage } from "@/lib/language-context";

const iconMap = {
  Home,
  Stethoscope,
  Heart,
  Activity,
  Globe,
};

interface ServicesSectionProps {
  showAll?: boolean;
  title?: string;
  subtitle?: string;
}

export function ServicesSection({ showAll = false, title, subtitle }: ServicesSectionProps) {
  const { t } = useLanguage();
  const displayServices = showAll ? SERVICES : SERVICES.slice(0, 4);

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <ScrollReveal variant="fade-up">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">{t("services.badge")}</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {title || t("services.title")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {subtitle || t("services.subtitle")}
            </p>
          </div>
        </ScrollReveal>

        <StaggerChildren staggerDelay={120} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayServices.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <Card
                key={service.id}
                id={service.id}
                className="group hover-elevate transition-all duration-300"
                data-testid={`service-card-${service.id}`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="shrink-0">
                      {t("services.from")} ₹{service.startingPrice}{t("services.per.month")}
                    </Badge>
                  </div>
                  <CardTitle className="mt-4">{service.title}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {service.shortDesc}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services#${service.id}`}>
                    <Button variant="outline" className="w-full gap-2" data-testid={`button-learn-more-${service.id}`}>
                      {t("services.learn.more")}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </StaggerChildren>

        {!showAll && (
          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="outline" size="lg" className="gap-2" data-testid="button-view-all-services">
                {t("services.view.all")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
