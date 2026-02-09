import { Link } from "wouter";
import { Check, Shield, Sun, ArrowRight, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal, StaggerChildren } from "@/components/scroll-reveal";

export function TwoStreamsSection() {
  return (
    <section className="py-16 md:py-24" data-testid="two-streams-section">
      <div className="container mx-auto px-4">
        <ScrollReveal variant="fade-up">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Two Streams of Care</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              One Promise. Two Pathways.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dignity, continuity, and confidence at every stage of care.
            </p>
          </div>
        </ScrollReveal>

        <StaggerChildren staggerDelay={150} className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
          <Card
            className="hover-elevate overflow-visible relative"
            data-testid="stream1-card"
          >
            <div className="h-6 bg-amber-600 dark:bg-amber-500 rounded-t-md" />
            <CardHeader className="pt-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/40 mb-4">
                <Shield className="h-7 w-7 text-amber-600 dark:text-amber-500" />
              </div>
              <CardTitle className="text-xl">Immediate Care & SIL</CardTitle>
              <p className="text-sm font-medium text-muted-foreground">When care is needed now</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="italic text-muted-foreground text-sm">
                "When care is needed now, you are not alone."
              </p>

              <ul className="space-y-3">
                {[
                  "Supported Independent Living (SIL)",
                  "Crisis intervention & rapid response",
                  "Hospital discharge & transition support",
                  "In-home nursing & clinical care",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-amber-600 dark:text-amber-500 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Badge variant="secondary" className="no-default-active-elevate no-default-hover-elevate">
                Reassuring | Professional | Safety-Focused
              </Badge>

              <div className="space-y-3 pt-2">
                <Link href="/immediate-care">
                  <Button
                    variant="outline"
                    className="w-full gap-2"
                    data-testid="button-immediate-care"
                  >
                    Need Immediate Support
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <div className="text-center">
                  <Link
                    href="/immediate-care#contact-form"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                    data-testid="link-sil-enquiries"
                  >
                    SIL Enquiries
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card
            className="hover-elevate overflow-visible relative border-primary"
            data-testid="stream2-card"
          >
            <div className="h-6 bg-primary rounded-t-md" />
            <CardHeader className="pt-6">
              <Badge variant="default" className="w-fit mb-4">Recommended</Badge>
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-4">
                <Sun className="h-7 w-7 text-primary" />
              </div>
              <CardTitle className="text-xl">Dignified Aging & Care Planning</CardTitle>
              <p className="text-sm font-medium text-muted-foreground">Planning the Golden Era</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="italic text-muted-foreground text-sm">
                "Aging well is not about reacting to crisis. It's about planning with intention."
              </p>

              <ul className="space-y-3">
                {[
                  "Comprehensive aging assessments",
                  "Personalised care roadmaps",
                  "Care coordination services",
                  "Ongoing guidance as needs evolve",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Badge variant="secondary" className="no-default-active-elevate no-default-hover-elevate">
                Warm | Empowering | Family-Focused
              </Badge>

              <div className="space-y-3 pt-2">
                <Link href="/dignified-aging">
                  <Button
                    variant="default"
                    className="w-full gap-2"
                    data-testid="button-golden-era"
                  >
                    Plan the Golden Era
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <div className="text-center">
                  <Link
                    href="/dignified-aging#assessment"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                    data-testid="link-book-assessment"
                  >
                    Book an Assessment
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </StaggerChildren>

        <ScrollReveal variant="fade-up" delay={300}>
          <div
            className="mt-10 bg-muted/50 rounded-md py-6 px-4 text-center max-w-5xl mx-auto"
            data-testid="connector-line"
          >
            <p className="text-sm md:text-base text-muted-foreground flex flex-wrap items-center justify-center gap-1">
              <Heart className="h-4 w-4 text-primary shrink-0" />
              <span>Whether care is needed</span>
              <Link
                href="/immediate-care"
                className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
              >
                urgently
              </Link>
              <span>or</span>
              <Link
                href="/dignified-aging"
                className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
              >
                planned thoughtfully
              </Link>
              <span>, Primacy In-Home Care provides continuity, dignity, and professional support at every stage.</span>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
