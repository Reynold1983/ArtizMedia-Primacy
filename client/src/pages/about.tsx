import { Link } from "wouter";
import {
  ArrowRight,
  Check,
  Heart,
  Shield,
  Users,
  Globe,
  Award,
  HandHeart,
  Handshake,
  AlertTriangle,
  CalendarClock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SEOHead } from "@/components/seo-head";
import { StructuredData } from "@/components/structured-data";
import { PartnershipSection } from "@/components/partnership-section";
import { TeamSection } from "@/components/team-section";
import { CTASection } from "@/components/cta-section";
import { ScrollReveal, StaggerChildren } from "@/components/scroll-reveal";
import { useLanguage } from "@/lib/language-context";

export default function About() {
  const { t } = useLanguage();

  const philosophyPillars = [
    {
      icon: HandHeart,
      title: t("about.philosophy.1.title"),
      description: t("about.philosophy.1.desc"),
    },
    {
      icon: Shield,
      title: t("about.philosophy.2.title"),
      description: t("about.philosophy.2.desc"),
    },
    {
      icon: Users,
      title: t("about.philosophy.3.title"),
      description: t("about.philosophy.3.desc"),
    },
    {
      icon: Globe,
      title: t("about.philosophy.4.title"),
      description: t("about.philosophy.4.desc"),
    },
  ];

  const stream1Services = [
    t("about.stream1.services.1"),
    t("about.stream1.services.2"),
    t("about.stream1.services.3"),
    t("about.stream1.services.4"),
  ];

  const stream1Audience = [
    t("about.stream1.audience.1"),
    t("about.stream1.audience.2"),
    t("about.stream1.audience.3"),
    t("about.stream1.audience.4"),
  ];

  const stream2Services = [
    t("about.stream2.services.1"),
    t("about.stream2.services.2"),
    t("about.stream2.services.3"),
    t("about.stream2.services.4"),
  ];

  const stream2Audience = [
    t("about.stream2.audience.1"),
    t("about.stream2.audience.2"),
    t("about.stream2.audience.3"),
    t("about.stream2.audience.4"),
  ];

  const valueProps = [
    {
      icon: Heart,
      title: t("about.why.1.title"),
      description: t("about.why.1.desc"),
    },
    {
      icon: Award,
      title: t("about.why.2.title"),
      description: t("about.why.2.desc"),
    },
    {
      icon: Globe,
      title: t("about.why.3.title"),
      description: t("about.why.3.desc"),
    },
    {
      icon: Shield,
      title: t("about.why.4.title"),
      description: t("about.why.4.desc"),
    },
    {
      icon: Handshake,
      title: t("about.why.5.title"),
      description: t("about.why.5.desc"),
    },
  ];

  return (
    <>
      <SEOHead
        title="About Us - Primacy In-Home Care Kerala"
        description="Learn about Primacy In-Home Care Kerala, our philosophy of dignified aging, and our two-stream approach to immediate care, SIL, and proactive care planning."
        keywords="about Primacy, home care company Kerala, Australian healthcare India, elderly care provider, dignified aging, SIL, immediate care, care planning, Primacy Care Australia"
        canonicalPath="/about"
      />
      <StructuredData type="organization" />
      <main>
        {/* SECTION 1: HERO / INTRODUCTION */}
        <section className="relative py-16 md:py-28 overflow-hidden" data-testid="section-hero">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/3 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center">
                <Badge variant="outline" className="mb-6" data-testid="badge-about-us">
                  {t("about.badge")}
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight" data-testid="heading-about">
                  {t("about.title.1")}{" "}
                  <span className="text-primary block mt-2">{t("about.title.2")}</span>
                </h1>
                <div className="max-w-2xl mx-auto space-y-4 mb-10">
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                    {t("about.desc.1")}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {t("about.desc.2")}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#two-streams">
                    <Button size="lg" className="gap-2" data-testid="button-explore-services">
                      {t("about.btn.explore")}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </a>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" data-testid="button-talk-team">
                      {t("about.btn.talk")}
                    </Button>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SECTION 2: OUR PHILOSOPHY */}
        <section className="py-16 md:py-24 bg-muted/30" data-testid="section-philosophy">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="text-center mb-12">
                <Badge variant="outline" className="mb-4" data-testid="badge-philosophy">{t("about.philosophy.badge")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="heading-philosophy">
                  {t("about.philosophy.title")}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {t("about.philosophy.subtitle")}
                </p>
              </div>
            </ScrollReveal>

            <StaggerChildren staggerDelay={120} className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
              {philosophyPillars.map((pillar, index) => (
                <Card key={index} className="text-center hover-elevate" data-testid={`card-philosophy-${index}`}>
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                        <pillar.icon className="h-7 w-7 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{pillar.title}</h3>
                    <p className="text-sm text-muted-foreground">{pillar.description}</p>
                  </CardContent>
                </Card>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* SECTION 3: OUR TWO STREAMS OF CARE (CORE SECTION) */}
        <section id="two-streams" className="py-16 md:py-24" data-testid="section-two-streams">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="text-center mb-16">
                <Badge variant="outline" className="mb-4" data-testid="badge-two-streams">{t("about.streams.badge")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="heading-two-streams">
                  {t("about.streams.title")}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {t("about.streams.subtitle")}
                </p>
              </div>
            </ScrollReveal>

            {/* STREAM 1 */}
            <ScrollReveal variant="fade-up">
              <div className="max-w-5xl mx-auto mb-16" data-testid="about-stream-1">
                <Card className="overflow-visible">
                  <CardContent className="p-0">
                    <div className="grid lg:grid-cols-2">
                      <div className="p-8 lg:p-10">
                        <div className="flex items-center gap-3 mb-6">
                          <Badge variant="secondary" data-testid="badge-stream-1">{t("about.stream1.badge")}</Badge>
                          <AlertTriangle className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3" data-testid="heading-stream-1">
                          {t("about.stream1.title")}
                        </h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {t("about.stream1.desc")}
                        </p>
                        <div className="mb-6">
                          <h4 className="font-semibold mb-3">{t("about.stream1.services.title")}</h4>
                          <ul className="space-y-2">
                            {stream1Services.map((service, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                <span>{service}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <p className="text-sm italic text-muted-foreground border-l-2 border-primary pl-4 mb-6">
                          "{t("about.stream1.quote")}"
                        </p>
                        <Link href="/immediate-care">
                          <Button className="gap-2" data-testid="button-stream-1-learn-more">
                            {t("about.stream1.btn")}
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                      <div className="p-8 lg:p-10 bg-muted/30 border-t lg:border-t-0 lg:border-l">
                        <h4 className="font-semibold mb-4">{t("about.stream1.audience.title")}</h4>
                        <div className="space-y-3">
                          {stream1Audience.map((item, index) => (
                            <div key={index} className="flex items-start gap-3 p-3 bg-background rounded-md" data-testid={`stream1-audience-${index}`}>
                              <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                              <span className="text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollReveal>

            {/* STREAM 2 */}
            <ScrollReveal variant="fade-up" delay={200}>
              <div className="max-w-5xl mx-auto" data-testid="about-stream-2">
                <Card className="overflow-visible border-primary/20">
                  <CardContent className="p-0">
                    <div className="grid lg:grid-cols-2">
                      <div className="p-8 lg:p-10">
                        <div className="flex items-center gap-3 mb-6">
                          <Badge data-testid="badge-stream-2">{t("about.stream2.badge")}</Badge>
                          <Badge variant="outline" className="text-xs">{t("about.stream2.recommended")}</Badge>
                          <CalendarClock className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3" data-testid="heading-stream-2">
                          {t("about.stream2.title")}
                        </h3>
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                          {t("about.stream2.desc.1")}
                        </p>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {t("about.stream2.desc.2")}
                        </p>
                        <div className="mb-6">
                          <h4 className="font-semibold mb-3">{t("about.stream2.services.title")}</h4>
                          <ul className="space-y-2">
                            {stream2Services.map((service, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                <span>{service}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <p className="text-sm italic text-muted-foreground border-l-2 border-primary pl-4 mb-6">
                          "{t("about.stream2.quote")}"
                        </p>
                        <Link href="/dignified-aging">
                          <Button className="gap-2" data-testid="button-stream-2-learn-more">
                            {t("about.stream2.btn")}
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                      <div className="p-8 lg:p-10 bg-muted/30 border-t lg:border-t-0 lg:border-l">
                        <h4 className="font-semibold mb-4">{t("about.stream2.audience.title")}</h4>
                        <div className="space-y-3">
                          {stream2Audience.map((item, index) => (
                            <div key={index} className="flex items-start gap-3 p-3 bg-background rounded-md" data-testid={`stream2-audience-${index}`}>
                              <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                              <span className="text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SECTION 4: CONNECTION BETWEEN STREAMS */}
        <section className="py-12 md:py-16 bg-primary text-primary-foreground" data-testid="section-stream-connector">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-6" data-testid="heading-connector">
                  {t("about.connector.title")}
                </h2>
                <p className="text-lg md:text-xl leading-relaxed mb-4 opacity-90">
                  {t("about.connector.desc")}
                </p>
                <div className="max-w-2xl mx-auto space-y-4 mb-8 text-left">
                  <div className="flex items-start gap-3 p-4 bg-white/10 rounded-md" data-testid="connector-point-1">
                    <ArrowRight className="h-5 w-5 shrink-0 mt-0.5" />
                    <span>{t("about.connector.1")}</span>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-white/10 rounded-md" data-testid="connector-point-2">
                    <ArrowRight className="h-5 w-5 shrink-0 mt-0.5" />
                    <span>{t("about.connector.2")}</span>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-white/10 rounded-md" data-testid="connector-point-3">
                    <ArrowRight className="h-5 w-5 shrink-0 mt-0.5" />
                    <span>{t("about.connector.3")}</span>
                  </div>
                </div>
                <p className="text-xl md:text-2xl font-medium leading-relaxed italic" data-testid="connector-quote">
                  "{t("about.connector.quote")}"
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SECTION 5: WHY PRIMACY IN-HOME CARE */}
        <section className="py-16 md:py-24 bg-muted/30" data-testid="section-why-primacy">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="text-center mb-12">
                <Badge variant="outline" className="mb-4" data-testid="badge-why-primacy">{t("about.why.badge")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="heading-why-primacy">
                  {t("about.why.title")}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {t("about.why.subtitle")}
                </p>
              </div>
            </ScrollReveal>

            <StaggerChildren staggerDelay={120} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
              {valueProps.map((prop, index) => (
                <Card key={index} className="hover-elevate" data-testid={`card-value-${index}`}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                        <prop.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{prop.title}</h3>
                        <p className="text-sm text-muted-foreground">{prop.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </StaggerChildren>
          </div>
        </section>

        <PartnershipSection />
        <TeamSection />
        <CTASection />
      </main>
    </>
  );
}
