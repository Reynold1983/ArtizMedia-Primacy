import { SEOHead } from "@/components/seo-head";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/language-context";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Shield, Eye, Lock, UserCheck, FileText, Phone } from "lucide-react";
import { PHONE_NUMBER, EMAIL } from "@/lib/constants";

export default function Privacy() {
  const { t } = useLanguage();

  const sections = [
    {
      icon: FileText,
      titleKey: "privacy.collect.title",
      contentKey: "privacy.collect.content",
    },
    {
      icon: Eye,
      titleKey: "privacy.use.title",
      contentKey: "privacy.use.content",
    },
    {
      icon: Lock,
      titleKey: "privacy.protect.title",
      contentKey: "privacy.protect.content",
    },
    {
      icon: UserCheck,
      titleKey: "privacy.sharing.title",
      contentKey: "privacy.sharing.content",
    },
    {
      icon: Shield,
      titleKey: "privacy.rights.title",
      contentKey: "privacy.rights.content",
    },
    {
      icon: Phone,
      titleKey: "privacy.contact.title",
      contentKey: "privacy.contact.content",
    },
  ];

  return (
    <>
      <SEOHead
        title={t("privacy.seo.title")}
        description={t("privacy.seo.desc")}
        canonicalPath="/privacy"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4" data-testid="badge-privacy">
                {t("privacy.badge")}
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-privacy-title">
                {t("privacy.title")}
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-privacy-subtitle">
                {t("privacy.subtitle")}
              </p>
              <p className="text-sm text-muted-foreground mt-4">
                {t("privacy.last.updated")}
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {sections.map((section, index) => (
              <ScrollReveal key={index}>
                <Card data-testid={`card-privacy-section-${index}`}>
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
                {t("privacy.questions")}{" "}
                <a href={`mailto:${EMAIL}`} className="text-primary hover:underline" data-testid="link-privacy-email">
                  {EMAIL}
                </a>{" "}
                {t("privacy.or.call")}{" "}
                <a href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} className="text-primary hover:underline" data-testid="link-privacy-phone">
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
