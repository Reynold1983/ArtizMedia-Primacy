import { Link } from "wouter";
import { ArrowRight, Award, Shield, Users, Globe, Heart, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SEOHead } from "@/components/seo-head";
import { TeamSection } from "@/components/team-section";
import { CTASection } from "@/components/cta-section";
import { PartnershipSection } from "@/components/partnership-section";
import { ScrollReveal, StaggerChildren } from "@/components/scroll-reveal";
import { AnimatedCounter } from "@/components/animated-counter";
import teamImage from "@/assets/images/team.jpg";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "We treat every patient with the same care and respect we would give our own family.",
  },
  {
    icon: Shield,
    title: "Excellence",
    description: "Australian healthcare standards guide every aspect of our service delivery.",
  },
  {
    icon: Users,
    title: "Trust",
    description: "100% verified staff and transparent practices build lasting relationships.",
  },
  {
    icon: Target,
    title: "Innovation",
    description: "Digital health solutions keep families connected and informed, always.",
  },
];

const achievements = [
  { metric: "15+", label: "Years of Excellence", description: "Proven Australian healthcare experience" },
  { metric: "NDIS", label: "Registered Provider", description: "AHPRA registration and Australian certification" },
  { metric: "500+", label: "Families Served", description: "Trusted by families across Kerala" },
];

export default function About() {
  return (
    <>
      <SEOHead
        title="About Us"
        description="Primacy In-Home Care India | Partnered with Primacy Care Australia & Recovery Plus Support. 15+ years of NDIS-registered expertise now serving Kerala."
        keywords="about Primacy, home care company Kerala, Australian healthcare India, elderly care provider, healthcare team Kerala, NDIS, Primacy Care Australia, Recovery Plus Support"
        canonicalPath="/about"
      />
      <main>
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <ScrollReveal variant="fade-right">
              <div>
                <Badge variant="outline" className="mb-4">About Us</Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Australian Standards, Kerala Roots
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  Primacy In-Home Care brings 15+ years of Australian healthcare expertise 
                  to Kerala, delivering quality in-home care that meets international standards 
                  while understanding local needs.
                </p>
                <p className="text-muted-foreground mb-8">
                  Primacy In-Home Care (India) is the direct operational partner of Primacy Care Australia, 
                  bringing over 15 years of NDIS-registered expertise and Australian clinical governance to Kerala. 
                  We're committed to delivering dignified care for families, especially those with loved ones abroad.
                </p>
                <Link href="/dignified-aging#assessment">
                  <Button className="gap-2" data-testid="button-about-assessment">
                    Free Golden Era Assessment
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
              </ScrollReveal>

              <ScrollReveal variant="fade-left" delay={200}>
              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden">
                  <img
                    src={teamImage}
                    alt="Our healthcare team"
                    className="w-full h-full object-cover"
                  />
                </div>
                <Card className="absolute -bottom-6 -left-6 hidden md:block">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <Award className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold"><AnimatedCounter end={15} suffix="+" /></p>
                        <p className="text-sm text-muted-foreground">Years Experience</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">Our Values</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What Guides Us</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our core values shape every interaction, every care plan, and every decision we make.
              </p>
            </div>
            </ScrollReveal>

            <StaggerChildren staggerDelay={120} className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => (
                <Card key={index} className="text-center hover-elevate" data-testid={`value-card-${index}`}>
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                        <value.icon className="h-7 w-7 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </StaggerChildren>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">Our Journey</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">From Australia to Kerala</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                What started as a mission to provide quality care in Australia has grown into 
                a cross-continental commitment to excellence, now serving families in Kerala 
                with the same Australian standards.
              </p>
            </div>
            </ScrollReveal>

            <StaggerChildren staggerDelay={120} className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {achievements.map((achievement, index) => (
                <Card key={index} className="text-center hover-elevate" data-testid={`achievement-${index}`}>
                  <CardContent className="pt-6">
                    <p className="text-3xl font-bold text-primary mb-1">{achievement.metric}</p>
                    <p className="font-semibold mb-2">{achievement.label}</p>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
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
