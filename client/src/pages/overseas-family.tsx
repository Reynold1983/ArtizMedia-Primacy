import { Link } from "wouter";
import {
  Globe,
  Smartphone,
  Video,
  Bell,
  Clock,
  Shield,
  MessageCircle,
  MapPin,
  ArrowRight,
  Check,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SEOHead } from "@/components/seo-head";
import { TestimonialsSection } from "@/components/testimonials-section";
import { PHONE_NUMBER, WHATSAPP_NUMBER } from "@/lib/constants";
import nriFamilyImage from "@/assets/images/nri-family.jpg";

const features = [
  {
    icon: Smartphone,
    title: "Digital Health Portal",
    description: "Access comprehensive health records, daily care notes, and vital readings anytime, anywhere through our secure online portal.",
    details: ["Daily health updates", "Medication tracking", "Care team notes", "Photo updates"],
  },
  {
    icon: Video,
    title: "Video Consultations",
    description: "Schedule video calls with our medical team or simply connect with your loved ones through our integrated video platform.",
    details: ["Doctor consultations", "Family video calls", "Virtual home tours", "Care plan reviews"],
  },
  {
    icon: Bell,
    title: "Real-Time Alerts",
    description: "Receive instant notifications for any health changes, appointment reminders, or emergency situations.",
    details: ["Emergency alerts", "Health changes", "Appointment reminders", "Care updates"],
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Our support team is available round-the-clock, regardless of your time zone, to address any concerns.",
    details: ["Timezone-aware support", "Emergency response", "WhatsApp access", "Email support"],
  },
];

const howItWorks = [
  {
    step: 1,
    title: "Initial Consultation",
    description: "We discuss your loved one's needs via video call, understanding their health status and care requirements.",
  },
  {
    step: 2,
    title: "Care Plan Development",
    description: "Our medical team creates a personalized care plan, which we review with you before implementation.",
  },
  {
    step: 3,
    title: "Portal Setup",
    description: "You get access to our digital health portal where you can monitor care in real-time.",
  },
  {
    step: 4,
    title: "Ongoing Care & Updates",
    description: "Regular updates, video consultations, and 24/7 access to your loved one's care team.",
  },
];

export default function OverseasFamily() {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
  };

  return (
    <>
      <SEOHead
        title="Overseas Family Care"
        description="Bridge care for NRI families. Stay connected with real-time health updates, video consultations, and 24/7 support for your parents in Kerala. Perfect for families in UK, USA, Australia, Canada."
        keywords="NRI parent care, overseas family care India, elderly care for NRI, remote health monitoring, video consultation Kerala"
        canonicalPath="/overseas-family"
      />
      <main>
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <Badge variant="outline" className="mb-4">For NRI Families</Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Bridge the Distance with Peace of Mind
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  Living abroad doesn't mean being disconnected from your parents' wellbeing. 
                  Our Bridge Care service keeps you involved in every aspect of their care, 
                  no matter where you are in the world.
                </p>
                <p className="text-muted-foreground mb-8">
                  With real-time health updates, video consultations, and 24/7 support, 
                  you'll always know that your loved ones are receiving the best care possible.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/dignified-aging#assessment">
                    <Button size="lg" className="gap-2" data-testid="button-overseas-assessment">
                      Free Golden Era Assessment
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button size="lg" variant="outline" onClick={handleWhatsApp} className="gap-2" data-testid="button-overseas-whatsapp">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-[4/3] rounded-lg overflow-hidden">
                  <img
                    src={nriFamilyImage}
                    alt="Family staying connected through technology"
                    className="w-full h-full object-cover"
                  />
                </div>
                <Card className="absolute -bottom-6 -right-6 hidden md:block">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Globe className="h-8 w-8 text-primary" />
                      <div>
                        <p className="font-semibold">Serving NRI families</p>
                        <p className="text-xs text-muted-foreground">UK, USA, Australia, Canada & more</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Stay Connected, Stay Informed
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our comprehensive digital solutions ensure you're always part of your loved one's care journey.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {features.map((feature, index) => (
                <Card key={index} className="hover-elevate" data-testid={`overseas-feature-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary/10">
                        <feature.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">{feature.description}</p>
                        <div className="grid grid-cols-2 gap-2">
                          {feature.details.map((detail, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm">
                              <Check className="h-3 w-3 text-primary" />
                              <span>{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Getting started is simple. Here's how we bring quality care to your loved ones.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid gap-6 md:grid-cols-2">
                {howItWorks.map((step, index) => (
                  <Card key={index} className="relative" data-testid={`how-it-works-${step.step}`}>
                    <CardContent className="p-6">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold mb-4">
                        {step.step}
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <TestimonialsSection />

        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <Card className="max-w-3xl mx-auto">
              <CardContent className="p-8 text-center">
                <Shield className="h-12 w-12 mx-auto text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
                <p className="text-muted-foreground mb-6">
                  Schedule a free video consultation with our care coordinator. We'll discuss 
                  your loved one's needs and create a personalized care plan.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="/dignified-aging#assessment">
                    <Button size="lg" className="gap-2 w-full sm:w-auto" data-testid="button-schedule-consultation">
                      Free Golden Era Assessment
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <a href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}>
                    <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto" data-testid="button-call-now">
                      <Phone className="h-4 w-4" />
                      Call Now
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </>
  );
}
