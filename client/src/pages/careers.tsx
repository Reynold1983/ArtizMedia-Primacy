import { Link } from "wouter";
import { ArrowRight, Briefcase, GraduationCap, Heart, Users, Clock, Shield, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SEOHead } from "@/components/seo-head";
import { CTASection } from "@/components/cta-section";
import { useLanguage } from "@/lib/language-context";

export default function Careers() {
  const { t } = useLanguage();

  const benefits = [
    { icon: Briefcase, title: t("careers.benefit.1.title"), description: t("careers.benefit.1.desc") },
    { icon: GraduationCap, title: t("careers.benefit.2.title"), description: t("careers.benefit.2.desc") },
    { icon: Clock, title: t("careers.benefit.3.title"), description: t("careers.benefit.3.desc") },
    { icon: Shield, title: t("careers.benefit.4.title"), description: t("careers.benefit.4.desc") },
    { icon: Heart, title: t("careers.benefit.5.title"), description: t("careers.benefit.5.desc") },
    { icon: Users, title: t("careers.benefit.6.title"), description: t("careers.benefit.6.desc") },
  ];

  const openings = [
    {
      title: t("careers.job.1.title"),
      location: "Kottayam, Ernakulam",
      type: t("careers.job.1.type"),
      experience: t("careers.job.1.experience"),
      description: t("careers.job.1.desc"),
    },
    {
      title: t("careers.job.2.title"),
      location: "All Kerala locations",
      type: t("careers.job.2.type"),
      experience: t("careers.job.2.experience"),
      description: t("careers.job.2.desc"),
    },
    {
      title: t("careers.job.3.title"),
      location: "Ernakulam, Thrissur",
      type: t("careers.job.3.type"),
      experience: t("careers.job.3.experience"),
      description: t("careers.job.3.desc"),
    },
    {
      title: t("careers.job.4.title"),
      location: "Kottayam (Head Office)",
      type: t("careers.job.4.type"),
      experience: t("careers.job.4.experience"),
      description: t("careers.job.4.desc"),
    },
  ];

  return (
    <>
      <SEOHead
        title="Careers"
        description="Join Primacy In-Home Care team. We're hiring nurses, care attendants, physiotherapists in Kerala. Competitive salary, training, and growth opportunities."
        keywords="nursing jobs Kerala, healthcare careers India, care attendant jobs, physiotherapist vacancy, home care jobs"
        canonicalPath="/careers"
      />
      <main>
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="outline" className="mb-4">{t("careers.badge")}</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t("careers.title")}
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                {t("careers.subtitle")}
              </p>
              <Button size="lg" className="gap-2" data-testid="button-view-openings">
                <a href="#openings">{t("careers.view.openings")}</a>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">{t("careers.why.title")}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("careers.why.subtitle")}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit, index) => (
                <Card key={index} className="text-center hover-elevate" data-testid={`benefit-${index}`}>
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <benefit.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="openings" className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">{t("careers.openings.title")}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("careers.openings.subtitle")}
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {openings.map((job, index) => (
                <Card key={index} className="hover-elevate" data-testid={`job-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{job.title}</h3>
                        <div className="flex flex-wrap gap-2 mb-2">
                          <Badge variant="secondary" className="gap-1">
                            <MapPin className="h-3 w-3" />
                            {job.location}
                          </Badge>
                          <Badge variant="outline">{job.type}</Badge>
                          <Badge variant="outline">{job.experience}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{job.description}</p>
                      </div>
                      <Link href="/contact">
                        <Button className="shrink-0" data-testid={`button-apply-${index}`}>
                          {t("careers.apply")}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-muted-foreground mb-4">
                {t("careers.no.role")}
              </p>
              <Link href="/contact">
                <Button variant="outline" data-testid="button-general-application">
                  {t("careers.general.application")}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <CTASection
          title={t("careers.cta.title")}
          subtitle={t("careers.cta.subtitle")}
          variant="compact"
        />
      </main>
    </>
  );
}
