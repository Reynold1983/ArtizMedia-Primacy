import { Link } from "wouter";
import {
  ArrowRight,
  Check,
  Heart,
  Shield,
  Users,
  Home,
  AlertTriangle,
  Hospital,
  Stethoscope,
  Phone,
  MessageCircle,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollReveal, StaggerChildren } from "@/components/scroll-reveal";
import { SEOHead } from "@/components/seo-head";
import { StructuredData } from "@/components/structured-data";
import { PHONE_NUMBER, WHATSAPP_NUMBER, EMAIL } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";

export default function ImmediateCare() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Home,
      title: t("immediate.sil.title"),
      items: [
        t("immediate.sil.1"),
        t("immediate.sil.2"),
        t("immediate.sil.3"),
        t("immediate.sil.4"),
      ],
    },
    {
      icon: AlertTriangle,
      title: t("immediate.crisis.title"),
      items: [
        t("immediate.crisis.1"),
        t("immediate.crisis.2"),
        t("immediate.crisis.3"),
      ],
    },
    {
      icon: Hospital,
      title: t("immediate.hospital.title"),
      items: [
        t("immediate.hospital.1"),
        t("immediate.hospital.2"),
        t("immediate.hospital.3"),
        t("immediate.hospital.4"),
      ],
    },
    {
      icon: Stethoscope,
      title: t("immediate.nursing.title"),
      items: [
        t("immediate.nursing.1"),
        t("immediate.nursing.2"),
        t("immediate.nursing.3"),
        t("immediate.nursing.4"),
      ],
    },
  ];

  const audienceItems = [
    t("immediate.audience.1"),
    t("immediate.audience.2"),
    t("immediate.audience.3"),
    t("immediate.audience.4"),
    t("immediate.audience.5"),
  ];

  return (
    <>
      <SEOHead
        title="Immediate Care & SIL - When Care Cannot Wait"
        description="When care cannot wait, Primacy In-Home Care provides immediate support, Supported Independent Living (SIL), crisis intervention, hospital discharge coordination, and in-home nursing. Rapid, professional, dignified care when you need it most."
        keywords="immediate care, SIL, supported independent living, crisis care, hospital discharge support, in-home nursing, urgent care, Primacy Care"
        canonicalPath="/immediate-care"
      />
      <StructuredData type="localBusiness" />
      <main>
        <section className="relative py-16 md:py-28 overflow-hidden" data-testid="section-hero">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/3 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center">
                <Badge variant="outline" className="mb-6" data-testid="badge-immediate-safety">
                  <Shield className="h-3 w-3 mr-1" />
                  {t("immediate.badge")}
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                  {t("immediate.title.1")}{" "}
                  <span className="text-primary block mt-2">{t("immediate.title.2")}</span>
                </h1>
                <div className="max-w-2xl mx-auto space-y-4 mb-10">
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                    {t("immediate.desc")}
                  </p>
                  <p className="text-lg md:text-xl font-medium">
                    {t("immediate.emphasis")}{" "}
                    <span className="text-primary">{t("immediate.emphasis.2")}</span>
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#contact-form">
                    <Button size="lg" className="gap-2" data-testid="button-hero-immediate-support">
                      {t("immediate.btn.support")}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </a>
                  <a href="#services">
                    <Button size="lg" variant="outline" data-testid="button-hero-discharge-support">
                      {t("immediate.btn.hospital")}
                    </Button>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-muted/30" data-testid="section-purpose">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <ScrollReveal variant="fade-right">
                <div>
                  <Badge variant="secondary" className="mb-4" data-testid="badge-commitment">{t("immediate.purpose.badge")}</Badge>
                  <h2 className="text-3xl font-bold mb-4">
                    {t("immediate.purpose.title")}
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {t("immediate.purpose.desc.1")}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {t("immediate.purpose.desc.2")}
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="fade-left" delay={200}>
                <div className="space-y-4">
                  {[
                    { icon: Shield, text: t("immediate.purpose.feature.1") },
                    { icon: Users, text: t("immediate.purpose.feature.2") },
                    { icon: Heart, text: t("immediate.purpose.feature.3") },
                    { icon: Home, text: t("immediate.purpose.feature.4") },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-background rounded-md" data-testid={`purpose-feature-${index}`}>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section id="services" className="py-12 md:py-16" data-testid="section-services">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="text-center mb-12">
                <Badge variant="outline" className="mb-4" data-testid="badge-services">{t("immediate.services.badge")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {t("immediate.services.title")}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {t("immediate.services.subtitle")}
                </p>
              </div>
            </ScrollReveal>

            <StaggerChildren staggerDelay={150} className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
              {services.map((service, index) => (
                <Card key={index} className="hover-elevate" data-testid={`card-service-${index}`}>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                        <service.icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{service.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </StaggerChildren>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-muted/30" data-testid="section-audience">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {t("immediate.audience.title")}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {t("immediate.audience.subtitle")}
                </p>
              </div>
            </ScrollReveal>

            <StaggerChildren staggerDelay={100} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
              {audienceItems.map((item, index) => (
                <Card key={index} className="hover-elevate" data-testid={`card-audience-${index}`}>
                  <CardContent className="p-6 flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{item}</span>
                  </CardContent>
                </Card>
              ))}
            </StaggerChildren>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-primary text-primary-foreground" data-testid="section-connector">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center">
                <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8 italic">
                  {t("immediate.connector.quote")}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#contact-form">
                    <Button size="lg" variant="secondary" className="gap-2" data-testid="button-connector-support">
                      {t("immediate.connector.btn.support")}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </a>
                  <Link href="/dignified-aging">
                    <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground backdrop-blur-sm" data-testid="button-connector-golden-era">
                      {t("immediate.connector.btn.golden")}
                    </Button>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section id="contact-form" className="py-12 md:py-16" data-testid="section-contact">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {t("immediate.contact.title")}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {t("immediate.contact.subtitle")}
                </p>
              </div>
            </ScrollReveal>

            <StaggerChildren staggerDelay={150} className="grid gap-6 sm:grid-cols-3 max-w-4xl mx-auto mb-10">
              <Card className="hover-elevate" data-testid="card-contact-phone">
                <CardContent className="p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 mx-auto mb-4">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{t("immediate.contact.call")}</h3>
                  <a
                    href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                    className="text-primary font-medium"
                    data-testid="link-phone"
                  >
                    {PHONE_NUMBER}
                  </a>
                  <p className="text-sm text-muted-foreground mt-2">
                    {t("immediate.contact.call.desc")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate" data-testid="card-contact-whatsapp">
                <CardContent className="p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 mx-auto mb-4">
                    <MessageCircle className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{t("immediate.contact.whatsapp")}</h3>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-medium"
                    data-testid="link-whatsapp"
                  >
                    {t("immediate.contact.whatsapp.btn")}
                  </a>
                  <p className="text-sm text-muted-foreground mt-2">
                    {t("immediate.contact.whatsapp.desc")}
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate" data-testid="card-contact-email">
                <CardContent className="p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 mx-auto mb-4">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{t("immediate.contact.email")}</h3>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-primary font-medium"
                    data-testid="link-email"
                  >
                    {EMAIL}
                  </a>
                  <p className="text-sm text-muted-foreground mt-2">
                    {t("immediate.contact.email.desc")}
                  </p>
                </CardContent>
              </Card>
            </StaggerChildren>

            <ScrollReveal variant="fade-up" delay={300}>
              <div className="text-center">
                <Link href="/contact">
                  <Button variant="outline" className="gap-2" data-testid="button-sil-enquiries">
                    {t("immediate.contact.sil.enquiries")}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
    </>
  );
}
