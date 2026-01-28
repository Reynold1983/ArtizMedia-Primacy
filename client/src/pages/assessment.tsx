import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SEOHead } from "@/components/seo-head";
import { AssessmentForm } from "@/components/assessment-form";
import { Phone, MessageCircle, Clock, Shield, Check } from "lucide-react";
import { PHONE_NUMBER, WHATSAPP_NUMBER } from "@/lib/constants";

const benefits = [
  "No obligation, completely free consultation",
  "Expert care coordinator assigned to your case",
  "Personalized care plan tailored to your needs",
  "Transparent pricing with no hidden fees",
  "24/7 support from day one",
];

export default function Assessment() {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
  };

  return (
    <>
      <SEOHead
        title="Book Free Assessment"
        description="Book a free home care assessment with Primacy. Our care coordinator will contact you within 24 hours to discuss your needs. No obligation."
        keywords="free home care assessment, care consultation Kerala, elderly care evaluation, home nursing assessment"
        canonicalPath="/assessment"
      />
      <main>
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <div className="grid gap-12 lg:grid-cols-2 items-start">
              <div>
                <Badge variant="outline" className="mb-4">Book Assessment</Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Start Your Care Journey Today
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Book a free, no-obligation assessment with our care coordinator. 
                  We'll discuss your loved one's needs and create a personalized care plan.
                </p>

                <div className="space-y-4 mb-8">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3" data-testid={`benefit-${index}`}>
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                        <Check className="h-3.5 w-3.5 text-primary" />
                      </div>
                      <span className="text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Card className="hover-elevate">
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Call Us</p>
                        <a href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} className="font-medium" data-testid="assessment-phone">
                          {PHONE_NUMBER}
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-elevate cursor-pointer" onClick={handleWhatsApp}>
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                        <MessageCircle className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">WhatsApp</p>
                        <span className="font-medium" data-testid="assessment-whatsapp">Chat with us</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Response within 24 hours, usually much faster</span>
                </div>
              </div>

              <div>
                <AssessmentForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
