import { Shield, Award, Clock, BadgeCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/lib/language-context";
import { StaggerChildren } from "@/components/scroll-reveal";

const iconMap = {
  Shield,
  Award,
  Clock,
  BadgeCheck,
};

const badges = [
  { icon: "Shield", titleKey: "trust.licensed", descKey: "trust.licensed.desc" },
  { icon: "Award", titleKey: "trust.australian", descKey: "trust.australian.desc" },
  { icon: "Clock", titleKey: "trust.years", descKey: "trust.years.desc" },
  { icon: "BadgeCheck", titleKey: "trust.families", descKey: "trust.families.desc" },
];

export function TrustBadges() {
  const { t } = useLanguage();

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <StaggerChildren staggerDelay={100} className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {badges.map((badge, index) => {
            const Icon = iconMap[badge.icon as keyof typeof iconMap];
            return (
              <Card
                key={index}
                className="p-4 md:p-6 text-center hover-elevate"
                data-testid={`trust-badge-${index}`}
              >
                <div className="flex justify-center mb-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold text-sm md:text-base mb-1">{t(badge.titleKey)}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">{t(badge.descKey)}</p>
              </Card>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
