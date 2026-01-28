import { Link } from "wouter";
import { ArrowRight, Briefcase, GraduationCap, Heart, Users, Clock, Shield, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SEOHead } from "@/components/seo-head";
import { CTASection } from "@/components/cta-section";

const benefits = [
  { icon: Briefcase, title: "Competitive Salary", description: "Above-market compensation with regular increments" },
  { icon: GraduationCap, title: "Training Programs", description: "Australian-standard training and certifications" },
  { icon: Clock, title: "Flexible Hours", description: "Work schedules that fit your lifestyle" },
  { icon: Shield, title: "Job Security", description: "Stable employment with growing organization" },
  { icon: Heart, title: "Insurance", description: "Health insurance for you and your family" },
  { icon: Users, title: "Supportive Team", description: "Collaborative work environment" },
];

const openings = [
  {
    title: "Registered Nurse",
    location: "Kottayam, Ernakulam",
    type: "Full-time",
    experience: "2+ years",
    description: "We're looking for experienced registered nurses to join our clinical care team.",
  },
  {
    title: "Care Attendant",
    location: "All Kerala locations",
    type: "Full-time / Part-time",
    experience: "1+ year",
    description: "Compassionate individuals to provide daily living support to our patients.",
  },
  {
    title: "Physiotherapist",
    location: "Ernakulam, Thrissur",
    type: "Full-time",
    experience: "3+ years",
    description: "BPT/MPT professionals for home-based rehabilitation services.",
  },
  {
    title: "Care Coordinator",
    location: "Kottayam (Head Office)",
    type: "Full-time",
    experience: "2+ years",
    description: "Manage patient care plans and coordinate between families and care teams.",
  },
];

export default function Careers() {
  return (
    <>
      <SEOHead
        title="Careers"
        description="Join Primacy In-Home Care team. We're hiring nurses, care attendants, physiotherapists in Kerala. Competitive salary, training, and growth opportunities."
        keywords="nursing jobs Kerala, healthcare careers India, care attendant jobs, physiotherapist vacancy, home care jobs"
        canonicalPath="/careers"
      />
      <main>
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="outline" className="mb-4">Careers</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Join Our Care Family
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Be part of a team that's bringing Australian-standard healthcare to Kerala. 
                We're looking for compassionate professionals who share our vision of 
                quality home care.
              </p>
              <Button size="lg" className="gap-2" data-testid="button-view-openings">
                <a href="#openings">View Open Positions</a>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Work With Us?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We invest in our team because we know that great care starts with great people.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit, index) => (
                <Card key={index} className="text-center hover-elevate" data-testid={`benefit-${index}`}>
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <benefit.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="openings" className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Current Openings</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Find your perfect role in our growing team. We're always looking for talented 
                individuals to join us.
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {openings.map((job, index) => (
                <Card key={index} className="hover-elevate" data-testid={`job-${index}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{job.title}</h3>
                        <div className="flex flex-wrap gap-2 mb-2">
                          <Badge variant="secondary" className="gap-1">
                            <MapPin className="h-3 w-3" />
                            {job.location}
                          </Badge>
                          <Badge variant="outline">{job.type}</Badge>
                          <Badge variant="outline">{job.experience}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{job.description}</p>
                      </div>
                      <Link href="/contact">
                        <Button className="shrink-0" data-testid={`button-apply-${index}`}>
                          Apply Now
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <p className="text-muted-foreground mb-4">
                Don't see a role that fits? We're always looking for talented individuals.
              </p>
              <Link href="/contact">
                <Button variant="outline" data-testid="button-general-application">
                  Submit General Application
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <CTASection
          title="Ready to Make a Difference?"
          subtitle="Join our team of healthcare professionals dedicated to providing the best care in Kerala."
          variant="compact"
        />
      </main>
    </>
  );
}
