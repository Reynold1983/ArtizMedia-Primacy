import { Link } from "wouter";
import { Globe, Video, Bell, Clock, Shield, Smartphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import nriFamilyImage from "@/assets/images/nri-family.jpg";
import { ScrollReveal } from "@/components/scroll-reveal";
import { useLanguage } from "@/lib/language-context";

export function NRISection() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Smartphone,
      title: t("nri.feature.1.title"),
      description: t("nri.feature.1.desc"),
    },
    {
      icon: Video,
      title: t("nri.feature.2.title"),
      description: t("nri.feature.2.desc"),
    },
    {
      icon: Bell,
      title: t("nri.feature.3.title"),
      description: t("nri.feature.3.desc"),
    },
    {
      icon: Clock,
      title: t("nri.feature.4.title"),
      description: t("nri.feature.4.desc"),
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden">
              <img
                src={nriFamilyImage}
                alt="Family staying connected through video call"
                className="w-full h-full object-cover"
              />
            </div>
            <Card className="absolute -bottom-6 -right-6 hidden md:block max-w-xs">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                    <Shield className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t("nri.peace")}</p>
                    <p className="text-xs text-muted-foreground">{t("nri.peace.subtitle")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <ScrollReveal variant="fade-up">
              <Badge variant="outline" className="mb-4">{t("nri.badge")}</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t("nri.title")}
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                {t("nri.subtitle")}
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={200}>
            <div className="grid gap-4 sm:grid-cols-2 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3" data-testid={`nri-feature-${index}`}>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm mb-1">{feature.title}</h3>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            </ScrollReveal>

            <div className="flex flex-wrap gap-4">
              <Link href="/overseas-family">
                <Button className="gap-2" data-testid="button-learn-nri">
                  {t("nri.learn.more")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dignified-aging#assessment">
                <Button variant="outline" data-testid="button-nri-assessment">
                  {t("nri.assessment")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
