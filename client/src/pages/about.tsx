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
import { PartnershipSection } from "@/components/partnership-section";
import { TeamSection } from "@/components/team-section";
import { CTASection } from "@/components/cta-section";
import { ScrollReveal, StaggerChildren } from "@/components/scroll-reveal";

const philosophyPillars = [
  {
    icon: HandHeart,
    title: "Care Is a Relationship",
    description:
      "We believe care is not just a service. It is a meaningful relationship built on trust, understanding, and genuine concern for wellbeing.",
  },
  {
    icon: Shield,
    title: "Independence & Respect",
    description:
      "Every individual deserves the right to live with independence, make their own choices, and be treated with dignity at every stage of life.",
  },
  {
    icon: Users,
    title: "Families as Partners",
    description:
      "Families are not observers in the care journey. They are active partners, and we work alongside them to ensure care reflects their values.",
  },
  {
    icon: Globe,
    title: "Cultural Sensitivity",
    description:
      "We honour personal values, cultural traditions, and individual preferences, delivering care that feels familiar and respectful.",
  },
];

const stream1Services = [
  "Supported Independent Living (SIL)",
  "Crisis intervention and rapid in-home support",
  "Hospital discharge and transition care",
  "In-home nursing and clinical care",
];

const stream1Audience = [
  "Individuals experiencing sudden health decline",
  "People transitioning from hospital to home",
  "Families facing urgent care needs",
  "Individuals requiring structured Supported Independent Living",
];

const stream2Services = [
  "Dignified aging assessments",
  "Personalised care planning services",
  "Ongoing care coordination",
  "Long-term support planning",
];

const stream2Audience = [
  "Families who want to plan care proactively",
  "Adult children coordinating care for aging parents",
  "NRI families managing care from abroad",
  "Individuals approaching retirement seeking guidance",
];

const valueProps = [
  {
    icon: Heart,
    title: "Family-Centred Approach",
    description:
      "Every care plan is built around the family, ensuring loved ones are informed, included, and empowered at every step.",
  },
  {
    icon: Award,
    title: "Professional & Clinical Standards",
    description:
      "Backed by 15+ years of Australian healthcare experience, NDIS registration, and AHPRA-aligned clinical governance.",
  },
  {
    icon: Globe,
    title: "Cultural Sensitivity",
    description:
      "We understand Kerala's cultural values and traditions, delivering care that respects language, customs, and family dynamics.",
  },
  {
    icon: Shield,
    title: "Respect for Independence",
    description:
      "Our care promotes autonomy and dignity, empowering individuals to live safely and independently in their own home.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "We are not a one-time service. We build lasting relationships with families, providing continuity and trust over time.",
  },
];

export default function About() {
  return (
    <>
      <SEOHead
        title="About Us - Primacy In-Home Care Kerala"
        description="Learn about Primacy In-Home Care Kerala, our philosophy of dignified aging, and our two-stream approach to immediate care, SIL, and proactive care planning."
        keywords="about Primacy, home care company Kerala, Australian healthcare India, elderly care provider, dignified aging, SIL, immediate care, care planning, NDIS, Primacy Care Australia"
        canonicalPath="/about"
      />
      <main>
        {/* SECTION 1: HERO / INTRODUCTION */}
        <section className="relative py-16 md:py-28 overflow-hidden" data-testid="section-hero">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/3 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center">
                <Badge variant="outline" className="mb-6" data-testid="badge-about-us">
                  About Primacy In-Home Care
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight" data-testid="heading-about">
                  Caring for Life's Golden Era{" "}
                  <span className="text-primary block mt-2">with Dignity and Professionalism</span>
                </h1>
                <div className="max-w-2xl mx-auto space-y-4 mb-10">
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                    Primacy In-Home Care &ndash; Kerala provides trusted, professional in-home care
                    services that support older adults and individuals with care needs to live safely,
                    independently, and with dignity. We work in partnership with families to deliver
                    care that respects personal values, cultural traditions, and individual choice.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    We recognise that care needs arise in two ways &mdash; sometimes suddenly, and
                    sometimes gradually. That is why our services are delivered through two clearly
                    defined care streams, designed to support families at every stage.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#two-streams">
                    <Button size="lg" className="gap-2" data-testid="button-explore-services">
                      Explore Our Care Services
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </a>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" data-testid="button-talk-team">
                      Talk to Our Care Team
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
                <Badge variant="outline" className="mb-4" data-testid="badge-philosophy">Our Philosophy</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="heading-philosophy">
                  Dignity at Every Stage of Care
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  At Primacy In-Home Care, we believe that every individual deserves care that
                  upholds their independence, honours their values, and includes their family
                  in every decision.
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
                <Badge variant="outline" className="mb-4" data-testid="badge-two-streams">Our Care Model</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="heading-two-streams">
                  Two Streams of Care
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Our services are organised into two distinct care streams, each designed to
                  meet families at their point of need &mdash; whether that need is immediate or
                  forward-looking.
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
                          <Badge variant="secondary" data-testid="badge-stream-1">Stream 1</Badge>
                          <AlertTriangle className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3" data-testid="heading-stream-1">
                          Supported Independent Living (SIL) & Immediate Care Services
                        </h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          This stream addresses urgent, high-need, or transition-based care situations.
                          It is the crisis response and clinical care arm of Primacy In-Home Care.
                        </p>
                        <div className="mb-6">
                          <h4 className="font-semibold mb-3">Services Included:</h4>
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
                          "When care is needed now, families can rely on professional, compassionate support."
                        </p>
                        <Link href="/immediate-care">
                          <Button className="gap-2" data-testid="button-stream-1-learn-more">
                            Learn More About Stream 1
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                      <div className="p-8 lg:p-10 bg-muted/30 border-t lg:border-t-0 lg:border-l">
                        <h4 className="font-semibold mb-4">Who This Is For:</h4>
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
                          <Badge data-testid="badge-stream-2">Stream 2</Badge>
                          <Badge variant="outline" className="text-xs">Recommended Path</Badge>
                          <CalendarClock className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3" data-testid="heading-stream-2">
                          Dignified Aging Assessment, Care Planning & Care Coordination
                        </h3>
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                          This stream focuses on proactive, future-focused care planning.
                          It is designed to help families plan ahead, preserve independence,
                          and avoid crisis-driven decisions.
                        </p>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          Parents once planned their children's lives with care. This stream allows
                          children and families to professionally plan their parents' Golden Era &mdash;
                          thoughtfully, respectfully, and with confidence.
                        </p>
                        <div className="mb-6">
                          <h4 className="font-semibold mb-3">Services Included:</h4>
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
                          "Aging well is not about reacting to crisis &mdash; it is about planning with intention."
                        </p>
                        <Link href="/dignified-aging">
                          <Button className="gap-2" data-testid="button-stream-2-learn-more">
                            Explore Golden Era Planning
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                      <div className="p-8 lg:p-10 bg-muted/30 border-t lg:border-t-0 lg:border-l">
                        <h4 className="font-semibold mb-4">Who This Is For:</h4>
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
                  Care That Moves With You
                </h2>
                <p className="text-lg md:text-xl leading-relaxed mb-4 opacity-90">
                  Our two streams are not separate silos. They are part of a single, coordinated
                  care system designed to support families through every stage of life.
                </p>
                <div className="max-w-2xl mx-auto space-y-4 mb-8 text-left">
                  <div className="flex items-start gap-3 p-4 bg-white/10 rounded-md" data-testid="connector-point-1">
                    <ArrowRight className="h-5 w-5 shrink-0 mt-0.5" />
                    <span>Clients may enter via Stream 1 (crisis) and later transition into Stream 2 (proactive planning)</span>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-white/10 rounded-md" data-testid="connector-point-2">
                    <ArrowRight className="h-5 w-5 shrink-0 mt-0.5" />
                    <span>Clients in Stream 2 may access Stream 1 services if needs escalate</span>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-white/10 rounded-md" data-testid="connector-point-3">
                    <ArrowRight className="h-5 w-5 shrink-0 mt-0.5" />
                    <span>Care is continuous and coordinated, not fragmented</span>
                  </div>
                </div>
                <p className="text-xl md:text-2xl font-medium leading-relaxed italic" data-testid="connector-quote">
                  "Whether care is needed urgently or planned thoughtfully, Primacy In-Home Care
                  provides continuity, dignity, and professional support at every stage."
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
                <Badge variant="outline" className="mb-4" data-testid="badge-why-primacy">Why Choose Us</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="heading-why-primacy">
                  Why Primacy In-Home Care
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Families choose Primacy because we combine clinical excellence with genuine
                  compassion, delivering care that is both professional and deeply personal.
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
