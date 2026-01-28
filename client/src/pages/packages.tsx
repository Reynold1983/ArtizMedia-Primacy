import { Link } from "wouter";
import { Check, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SEOHead } from "@/components/seo-head";
import { CTASection } from "@/components/cta-section";

const packages = [
  {
    name: "Essential Care",
    description: "Basic daily support for independent seniors",
    price: "8,000",
    period: "month",
    features: [
      "4 hours daily assistance",
      "Personal hygiene support",
      "Medication reminders",
      "Light housekeeping",
      "Companionship visits",
      "Weekly health check",
    ],
    popular: false,
  },
  {
    name: "Complete Care",
    description: "Comprehensive care for those needing more support",
    price: "15,000",
    period: "month",
    features: [
      "8 hours daily assistance",
      "All Essential Care features",
      "Nursing visits (2x/week)",
      "Physiotherapy (1x/week)",
      "24/7 emergency support",
      "Family updates via portal",
      "Monthly doctor consultation",
    ],
    popular: true,
  },
  {
    name: "Premium Care",
    description: "Round-the-clock professional care",
    price: "25,000",
    period: "month",
    features: [
      "24-hour care coverage",
      "All Complete Care features",
      "Dedicated care manager",
      "Daily nursing visits",
      "Unlimited physio sessions",
      "Real-time health monitoring",
      "Video calls with family",
      "Priority emergency response",
    ],
    popular: false,
  },
];

const addOns = [
  { name: "Night Care Attendant", price: "5,000", period: "month" },
  { name: "Additional Nursing Visit", price: "800", period: "visit" },
  { name: "Physiotherapy Session", price: "600", period: "session" },
  { name: "Weekend Companion Care", price: "1,500", period: "day" },
  { name: "Medical Equipment Rental", price: "Varies", period: "" },
];

export default function Packages() {
  return (
    <>
      <SEOHead
        title="Packages & Pricing"
        description="Transparent pricing for in-home care services starting from ₹8,000/month. Compare Essential, Complete, and Premium care packages. No hidden fees."
        keywords="home care pricing Kerala, elderly care cost India, nursing care packages, affordable home healthcare, care package comparison"
        canonicalPath="/packages"
      />
      <main>
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="outline" className="mb-4">Packages & Pricing</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Transparent, Affordable Care
              </h1>
              <p className="text-lg text-muted-foreground">
                Choose a care package that fits your needs. All prices are transparent with 
                no hidden fees. Every package includes our Australian-standard service quality.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {packages.map((pkg, index) => (
                <Card
                  key={index}
                  className={`relative ${pkg.popular ? "border-primary shadow-lg" : ""}`}
                  data-testid={`package-${pkg.name.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="gap-1">
                        <Star className="h-3 w-3 fill-current" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader className="text-center pt-8">
                    <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                    <CardDescription>{pkg.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">₹{pkg.price}</span>
                      <span className="text-muted-foreground">/{pkg.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href="/assessment">
                      <Button
                        className="w-full gap-2"
                        variant={pkg.popular ? "default" : "outline"}
                        data-testid={`button-get-${pkg.name.toLowerCase().replace(/\s/g, "-")}`}
                      >
                        Get Started
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Add-On Services</h2>
                <p className="text-muted-foreground">
                  Customize your care package with additional services as needed.
                </p>
              </div>

              <Card>
                <CardContent className="p-0">
                  <div className="divide-y">
                    {addOns.map((addOn, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4"
                        data-testid={`addon-${index}`}
                      >
                        <span className="font-medium">{addOn.name}</span>
                        <Badge variant="secondary">
                          ₹{addOn.price}{addOn.period && `/${addOn.period}`}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="mt-8 text-center">
                <p className="text-sm text-muted-foreground mb-4">
                  Need a custom care plan? Our care coordinators can create a personalized 
                  package based on your specific requirements.
                </p>
                <Link href="/contact">
                  <Button variant="outline" data-testid="button-custom-plan">
                    Contact for Custom Plan
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
                Frequently Asked Questions
              </h2>
              
              <div className="space-y-4">
                {[
                  {
                    q: "Are there any hidden charges?",
                    a: "No, our pricing is completely transparent. The package price includes all listed services. Any additional services will be discussed and agreed upon before charges apply."
                  },
                  {
                    q: "Can I switch between packages?",
                    a: "Yes, you can upgrade or downgrade your package at any time with just 7 days notice. We'll help you transition smoothly."
                  },
                  {
                    q: "Is there a minimum commitment period?",
                    a: "We offer flexible terms starting from one month. Longer commitments come with additional discounts."
                  },
                  {
                    q: "What payment methods do you accept?",
                    a: "We accept bank transfers, UPI, credit/debit cards, and international wire transfers for NRI families."
                  },
                ].map((faq, index) => (
                  <Card key={index} data-testid={`faq-${index}`}>
                    <CardContent className="pt-6">
                      <h3 className="font-semibold mb-2">{faq.q}</h3>
                      <p className="text-sm text-muted-foreground">{faq.a}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTASection variant="compact" />
      </main>
    </>
  );
}
