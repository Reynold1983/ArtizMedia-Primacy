import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TEAM_MEMBERS, VERIFICATION_STEPS } from "@/lib/constants";
import { BadgeCheck, Shield } from "lucide-react";
import { ScrollReveal, StaggerChildren } from "@/components/scroll-reveal";
import doctorImage from "@/assets/images/doctor-1.jpg";
import nurse1Image from "@/assets/images/nurse-1.jpg";
import nurse2Image from "@/assets/images/nurse-2.jpg";

const imageMap: Record<string, string> = {
  "doctor-1": doctorImage,
  "nurse-1": nurse1Image,
  "nurse-2": nurse2Image,
};

export function TeamSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <ScrollReveal variant="fade-up">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Our Team</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Your Care Experts
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our team of qualified professionals brings Australian healthcare standards to Kerala, ensuring your loved ones receive the best possible care.
            </p>
          </div>
        </ScrollReveal>

        <StaggerChildren staggerDelay={150} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {TEAM_MEMBERS.map((member, index) => (
            <Card key={index} className="overflow-hidden hover-elevate" data-testid={`team-member-${index}`}>
              <div className="aspect-[4/3] relative">
                <img
                  src={imageMap[member.image]}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="h-5 w-5 text-primary" />
                    <span className="text-xs font-medium">Verified Professional</span>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </StaggerChildren>

        <div className="bg-card rounded-lg p-8 border">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Shield className="h-12 w-12 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-2">100% Verified Staff</h3>
            <p className="text-muted-foreground">
              Every caregiver undergoes our rigorous 4-step "Fit-to-Work" verification process
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFICATION_STEPS.map((step, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-md bg-muted/50"
                data-testid={`verification-step-${step.step}`}
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold text-sm">
                  {step.step}
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">{step.title}</h4>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
