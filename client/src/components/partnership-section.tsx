import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Shield, Heart } from "lucide-react";
import { PARTNER_LINKS } from "@/lib/constants";
import { ScrollReveal, StaggerChildren } from "@/components/scroll-reveal";

const partners = [
  {
    name: "Primacy In-Home Care",
    subtitle: "India",
    role: "Local Expertise",
    description: "Delivering Australian-standard healthcare directly to families across Kerala with trained, verified caregivers.",
    icon: MapPin,
    highlight: true,
  },
  {
    name: "Primacy Care Australia",
    subtitle: "",
    role: "Clinical Governance",
    description: "15+ years of NDIS-registered experience providing clinical oversight and quality assurance standards.",
    icon: Shield,
    link: PARTNER_LINKS.primacyCareAustralia,
  },
  {
    name: "Recovery Plus Support",
    subtitle: "",
    role: "Specialist Recovery Partner",
    description: "Expert coordination for specialized recovery and disability support services.",
    icon: Heart,
    link: PARTNER_LINKS.recoveryPlusSupport,
  },
];

export function PartnershipSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <ScrollReveal variant="fade-up">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full mb-4">
              Global Network
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Triple-Partnership Ecosystem
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Bringing the combined expertise of Australia's leading NDIS and Recovery specialists to India.
            </p>
          </div>
        </ScrollReveal>

        <StaggerChildren staggerDelay={150} className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {partners.map((partner) => {
            const Icon = partner.icon;
            const content = (
              <Card 
                className={`h-full text-center hover-elevate ${partner.highlight ? 'border-primary/50 bg-primary/5' : ''}`}
                data-testid={`card-partner-${partner.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <CardContent className="pt-8 pb-6 px-6">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${partner.highlight ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">
                    {partner.name}
                    {partner.subtitle && (
                      <span className="text-primary"> {partner.subtitle}</span>
                    )}
                  </h3>
                  <p className="text-sm font-medium text-primary mb-3">{partner.role}</p>
                  <p className="text-sm text-muted-foreground">{partner.description}</p>
                  {partner.link && (
                    <p className="text-xs text-muted-foreground mt-3">
                      Visit website →
                    </p>
                  )}
                </CardContent>
              </Card>
            );

            if (partner.link) {
              return (
                <a 
                  key={partner.name} 
                  href={partner.link} 
                  target="_blank" 
                  rel="noopener nofollow"
                  className="block"
                  data-testid={`link-partner-${partner.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {content}
                </a>
              );
            }

            return <div key={partner.name}>{content}</div>;
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}

export function PartnershipRibbon() {
  return (
    <div className="bg-muted/50 border-t border-b py-4">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
          <span className="text-sm font-medium">Partnering With:</span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a 
              href={PARTNER_LINKS.primacyCareAustralia}
              target="_blank"
              rel="noopener nofollow"
              className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
              data-testid="link-primacy-australia-footer"
            >
              <Shield className="h-4 w-4" />
              Primacy Care Australia
            </a>
            <span className="text-muted-foreground hidden sm:inline">•</span>
            <a 
              href={PARTNER_LINKS.recoveryPlusSupport}
              target="_blank"
              rel="noopener nofollow"
              className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
              data-testid="link-recovery-plus-footer"
            >
              <Heart className="h-4 w-4" />
              Recovery Plus Support
            </a>
          </div>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-2">
          Bringing the combined expertise of Australia's leading NDIS and Recovery specialists to India.
        </p>
      </div>
    </div>
  );
}
