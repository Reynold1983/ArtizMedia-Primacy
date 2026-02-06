import { Link } from "wouter";
import { Globe, Video, Bell, Clock, Shield, Smartphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import nriFamilyImage from "@/assets/images/nri-family.jpg";
import { ScrollReveal } from "@/components/scroll-reveal";

const features = [
  {
    icon: Smartphone,
    title: "Real-Time Health Reports",
    description: "Access daily health updates, vital readings, and care notes through our digital health portal.",
  },
  {
    icon: Video,
    title: "Video Consultations",
    description: "Schedule video calls with our medical team and see your loved ones anytime.",
  },
  {
    icon: Bell,
    title: "Instant Alerts",
    description: "Receive immediate notifications for any health changes or emergencies.",
  },
  {
    icon: Clock,
    title: "24/7 Emergency Support",
    description: "Round-the-clock support for any urgent situations, no matter your time zone.",
  },
];

export function NRISection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden">
              <img
                src={nriFamilyImage}
                alt="Family staying connected through video call"
                className="w-full h-full object-cover"
              />
            </div>
            <Card className="absolute -bottom-6 -right-6 hidden md:block max-w-xs">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                    <Shield className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Peace of Mind</p>
                    <p className="text-xs text-muted-foreground">For families worldwide</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <ScrollReveal variant="fade-up">
              <Badge variant="outline" className="mb-4">For NRI Families</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Stay Connected, Stay Informed
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Living abroad shouldn't mean being disconnected from your parents' care. 
                Our Bridge Care service keeps you involved in every aspect of their wellbeing.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={200}>
            <div className="grid gap-4 sm:grid-cols-2 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3" data-testid={`nri-feature-${index}`}>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm mb-1">{feature.title}</h3>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            </ScrollReveal>

            <div className="flex flex-wrap gap-4">
              <Link href="/overseas-family">
                <Button className="gap-2" data-testid="button-learn-nri">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dignified-aging#assessment">
                <Button variant="outline" data-testid="button-nri-assessment">
                  Free Golden Era Assessment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
