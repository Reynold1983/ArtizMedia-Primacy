import { SEOHead } from "@/components/seo-head";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/language-context";
import { ScrollReveal } from "@/components/scroll-reveal";
import { FileText, Handshake, AlertTriangle, Scale, ShieldCheck, Phone } from "lucide-react";
import { PHONE_NUMBER, EMAIL } from "@/lib/constants";

export default function Terms() {
  const { t } = useLanguage();

  const sections = [
    {
      icon: Handshake,
      titleKey: "terms.services.title",
      contentKey: "terms.services.content",
    },
    {
      icon: FileText,
      titleKey: "terms.booking.title",
      contentKey: "terms.booking.content",
    },
    {
      icon: ShieldCheck,
      titleKey: "terms.responsibilities.title",
      contentKey: "terms.responsibilities.content",
    },
    {
      icon: AlertTriangle,
      titleKey: "terms.liability.title",
      contentKey: "terms.liability.content",
    },
    {
      icon: Scale,
      titleKey: "terms.governing.title",
      contentKey: "terms.governing.content",
    },
    {
      icon: Phone,
      titleKey: "terms.contact.title",
      contentKey: "terms.contact.content",
    },
  ];

  return (
    <>
      <SEOHead
        title={t("terms.seo.title")}
        description={t("terms.seo.desc")}
        canonicalPath="/terms"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4" data-testid="badge-terms">
                {t("terms.badge")}
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-terms-title">
                {t("terms.title")}
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-terms-subtitle">
                {t("terms.subtitle")}
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                {t("terms.last.updated")}
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {sections.map((section, index) => (
              <ScrollReveal key={index}>
                <Card data-testid={`card-terms-section-${index}`}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="rounded-lg bg-primary/10 p-2.5 shrink-0">
                        <section.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold mb-3">
                          {t(section.titleKey)}
                        </h2>
                        <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                          {t(section.contentKey)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="mt-12 text-center text-sm text-muted-foreground">
              <p>
                {t("terms.questions")}{" "}
                <a href={`mailto:${EMAIL}`} className="text-primary hover:underline" data-testid="link-terms-email">
                  {EMAIL}
                </a>{" "}
                {t("terms.or.call")}{" "}
                <a href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} className="text-primary hover:underline" data-testid="link-terms-phone">
                  {PHONE_NUMBER}
                </a>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
