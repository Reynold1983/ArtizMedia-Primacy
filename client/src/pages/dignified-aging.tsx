import { useState } from "react";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import {
  ArrowRight,
  Check,
  Heart,
  Shield,
  Users,
  Clock,
  Hospital,
  ClipboardCheck,
  FileText,
  UserCheck,
  RefreshCw,
  GraduationCap,
  Home,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SEOHead } from "@/components/seo-head";
import { StructuredData } from "@/components/structured-data";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const assessmentSchema = z.object({
  requesterName: z.string().min(2, "Name is required"),
  requesterEmail: z.string().email("Valid email required"),
  requesterPhone: z.string().min(10, "Valid phone required"),
  requesterLocation: z.string().min(2, "Location is required"),
  parentAge: z.string().min(1, "Parent's age is required"),
  livingArrangement: z.string().min(1, "Living arrangement is required"),
  parentLocation: z.string().min(2, "Parent's location is required"),
  currentConcerns: z.string().optional(),
});

type AssessmentFormData = z.infer<typeof assessmentSchema>;

const stage1Steps = [
  {
    icon: Hospital,
    title: "Hospital Transitioning",
    description: "Seamless coordination with hospital discharge teams to ensure continuity of care.",
  },
  {
    icon: ClipboardCheck,
    title: "Initial Assessment",
    description: "Comprehensive clinical and environmental safety audit of the home setting.",
  },
  {
    icon: FileText,
    title: "Care Planning",
    description: "Collaborative goal setting with family to create a personalized care roadmap.",
  },
  {
    icon: UserCheck,
    title: "Care Support",
    description: "Execution by verified, Australian-trained nursing and support staff at home.",
  },
  {
    icon: RefreshCw,
    title: "Re-Assessment",
    description: "Monthly audits to update care plans based on recovery or changing needs.",
  },
];

const faqs = [
  {
    question: "What is the Dignified Aging Plan?",
    answer: "The Dignified Aging Plan is a proactive care framework based on Australian Aged Care standards. Rather than waiting for a health crisis, it helps families create a comprehensive care roadmap for parents aged 65+, including health baseline assessments, home safety evaluations, and ongoing monitoring."
  },
  {
    question: "Who is this service designed for?",
    answer: "This service is designed for adult children who want to ensure their aging parents receive professional, dignified care. It's especially valuable for NRI families living abroad who need reliable care coordination for their parents in Kerala."
  },
  {
    question: "What does the free 65+ assessment include?",
    answer: "The free assessment includes a comprehensive health baseline evaluation, home safety audit, care needs projection, emergency preparedness review, and a personalized care recommendation. Our care coordinator will contact you within 24 hours of submission."
  },
  {
    question: "How is Primacy connected to Australian healthcare?",
    answer: "Primacy In-Home Care (India) is the direct operational partner of Primacy Care Australia, bringing over 15 years of NDIS-registered expertise. Our clinical governance, training protocols, and quality standards are all based on Australian healthcare frameworks."
  },
  {
    question: "What areas in Kerala do you serve?",
    answer: "We currently serve Kottayam, Ernakulam, Thrissur, Alappuzha, Idukki, and Pathanamthitta districts. We're expanding to cover more areas across Kerala."
  },
  {
    question: "How do NRI families stay updated on their parents' care?",
    answer: "We provide a digital health portal with real-time updates, scheduled video consultations, regular health reports, and 24/7 emergency support. NRI families can stay connected with every aspect of their parents' care from anywhere in the world."
  },
  {
    question: "What qualifications do your caregivers have?",
    answer: "All our caregivers undergo a rigorous 4-step verification process including identity verification, police clearance, medical fitness certification, and character reference checks. Our nursing staff are trained to AHPRA (Australian Health Practitioner Regulation Agency) standards."
  },
  {
    question: "What is the difference between Stage 1 and Stage 2?",
    answer: "Stage 1 (Transition Bridge) is for families dealing with an immediate need, such as hospital-to-home transition after surgery or illness. Stage 2 (Proactive Planning) is the recommended path for families who want to plan ahead for their parents' care needs before a crisis occurs."
  },
];

const livingOptions = [
  "Living alone",
  "With spouse only",
  "With family members",
  "In assisted living",
  "Currently in hospital",
];

const ageRanges = ["60-65", "65-70", "70-75", "75-80", "80-85", "85+"];

export default function DignifiedAging() {
  const [activeTab, setActiveTab] = useState("stage2");
  const { toast } = useToast();

  const form = useForm<AssessmentFormData>({
    resolver: zodResolver(assessmentSchema),
    defaultValues: {
      requesterName: "",
      requesterEmail: "",
      requesterPhone: "",
      requesterLocation: "",
      parentAge: "",
      livingArrangement: "",
      parentLocation: "",
      currentConcerns: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: AssessmentFormData) => {
      const response = await apiRequest("POST", "/api/assessment", {
        patientName: `Parent of ${data.requesterName}`,
        patientAge: parseInt(data.parentAge.split("-")[0]) || 65,
        contactName: data.requesterName,
        contactPhone: data.requesterPhone,
        contactEmail: data.requesterEmail,
        location: data.parentLocation,
        careNeeds: ["dignified-aging-assessment"],
        notes: `Requester Location: ${data.requesterLocation}\nLiving Arrangement: ${data.livingArrangement}\nConcerns: ${data.currentConcerns || "None specified"}`,
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Assessment Request Submitted!",
        description: "Our care coordinator will contact you within 24 hours.",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: AssessmentFormData) => {
    mutation.mutate(data);
  };

  return (
    <>
      <SEOHead
        title="Dignified Aging Plans"
        description="Primacy In-Home Care India | Dignified Aging Plans | Partnered with Primacy Care Australia & Recovery Plus Support. Free 65+ assessment for proactive care planning."
        keywords="dignified aging, 65+ care planning, elderly care plans, senior care India, proactive aging, Australian healthcare Kerala, NDIS, Primacy Care Australia, Recovery Plus Support"
        canonicalPath="/dignified-aging"
      />
      <StructuredData type="faqPage" faqs={faqs} />
      <main>
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center">
                <Badge variant="outline" className="mb-4">The Dignified Aging Journey</Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Plan Your Parents' Future with{" "}
                  <span className="text-primary">Dignity & Care</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  You planned your child's education. Now professionally plan your parents' 
                  later years with Australian-standard clinical governance and 15+ years 
                  of proven expertise.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#assessment">
                    <Button size="lg" className="gap-2" data-testid="button-hero-assessment">
                      Free 65+ Assessment
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </a>
                  <Button size="lg" variant="outline" onClick={() => setActiveTab("stage1")} data-testid="button-explore-stages">
                    Explore Care Stages
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <ScrollReveal variant="fade-right">
                <div>
                  <Badge variant="secondary" className="mb-4">The Philosophy</Badge>
                  <h2 className="text-3xl font-bold mb-6">
                    From Crisis Response to Life-Stage Planning
                  </h2>
                  <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3 mb-3">
                          <GraduationCap className="h-6 w-6 text-primary" />
                          <h3 className="font-semibold">Childhood Planning</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          You carefully planned schools, coaching, college, and career preparation 
                          for your children's future success.
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="border-primary">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3 mb-3">
                          <Heart className="h-6 w-6 text-primary" />
                          <h3 className="font-semibold">Senior Planning</h3>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Now it's time to professionally plan your parents' care, health 
                          monitoring, and quality of life for their golden years.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="fade-left" delay={200}>
              <div className="space-y-4">
                {[
                  { icon: Shield, text: "NDIS-registered expertise from Australia" },
                  { icon: Users, text: "15+ years of proven clinical governance" },
                  { icon: Clock, text: "Proactive planning, not crisis response" },
                  { icon: Home, text: "Care delivered in familiar home surroundings" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-background rounded-lg">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="text-center mb-12">
                <Badge variant="outline" className="mb-4">The Stages</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Two Pathways to Dignified Care
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Whether you're responding to an immediate need or planning proactively, 
                  we have the right pathway for your family.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={200}>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-4xl mx-auto">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="stage1" data-testid="tab-stage1">
                  Stage 1: Transition Bridge
                </TabsTrigger>
                <TabsTrigger value="stage2" data-testid="tab-stage2">
                  Stage 2: Proactive Planning
                </TabsTrigger>
              </TabsList>

              <TabsContent value="stage1" className="mt-0">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">Recovery Plus Support Protocol</Badge>
                    </div>
                    <CardTitle>The Transition Bridge</CardTitle>
                    <CardDescription>
                      Hospital to Home: Professional recovery coordination using Australian recovery protocols
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {stage1Steps.map((step, index) => (
                        <div 
                          key={index} 
                          className="flex flex-col sm:flex-row gap-4 items-start"
                          data-testid={`stage1-step-${index + 1}`}
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <step.icon className="h-4 w-4 text-primary" />
                              <h4 className="font-semibold">{step.title}</h4>
                            </div>
                            <p className="text-sm text-muted-foreground">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 pt-6 border-t">
                      <a href="#assessment">
                        <Button className="w-full gap-2" data-testid="button-stage1-cta">
                          Get Transition Support
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="stage2" className="mt-0">
                <Card className="border-primary">
                  <CardHeader>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>Recommended</Badge>
                      <Badge variant="secondary">Primacy Care Australia Standards</Badge>
                    </div>
                    <CardTitle className="mt-2">The Dignified Aging Plan</CardTitle>
                    <CardDescription>
                      Proactive Planning: Based on the Australian Aged Care model for parents 65+
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-lg p-6 mb-6">
                      <p className="text-lg font-medium text-center">
                        "You planned your child's future; now professionally plan your 
                        parents' later years."
                      </p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {[
                        "Health baseline assessment",
                        "Home safety evaluation",
                        "Care needs projection",
                        "Emergency preparedness",
                        "Family communication plan",
                        "Monthly health monitoring",
                        "Access to digital health portal",
                        "24/7 support hotline",
                      ].map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 pt-6 border-t">
                      <a href="#assessment">
                        <Button className="w-full gap-2" data-testid="button-stage2-cta">
                          Book Free 65+ Assessment
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <Badge variant="outline" className="mb-4">The Australian Edge</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Australian Standards, Kerala Care
                </h2>
                <p className="text-muted-foreground">
                  Primacy In-Home Care (India) is the direct operational partner of Primacy Care Australia, 
                  bringing over 15 years of NDIS-registered expertise and Australian clinical governance to Kerala.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={200}>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Clinical Governance",
                  description: "Australian healthcare protocols and quality assurance standards.",
                },
                {
                  title: "Verified Staff",
                  description: "100% background-checked and professionally trained caregivers.",
                },
                {
                  title: "Dignity & Autonomy",
                  description: "Care that respects independence and personal choices.",
                },
              ].map((item, index) => (
                <Card key={index} className="text-center hover-elevate">
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                        <Shield className="h-7 w-7 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="text-center mb-12">
                <Badge variant="outline" className="mb-4">Common Questions</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Frequently Asked Questions
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Everything you need to know about our Dignified Aging plans and services.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={150}>
              <div className="max-w-3xl mx-auto">
                <Accordion type="single" collapsible className="space-y-3">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`faq-${index}`} className="border rounded-md px-4" data-testid={`faq-item-${index}`}>
                      <AccordionTrigger className="text-left font-medium" data-testid={`faq-trigger-${index}`}>
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section id="assessment" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <ScrollReveal variant="fade-up">
                <div className="text-center mb-8">
                  <Badge variant="outline" className="mb-4">Free Assessment</Badge>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    65+ Dignified Aging Assessment
                  </h2>
                  <p className="text-muted-foreground">
                    Complete this form and our care coordinator will contact you within 
                    24 hours to schedule a comprehensive assessment.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="fade-up" delay={150}>
              <Card>
                <CardContent className="pt-6">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="font-semibold border-b pb-2">Your Information</h3>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="requesterName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Your Name</FormLabel>
                                <FormControl>
                                  <Input placeholder="Your full name" {...field} data-testid="input-requester-name" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="requesterLocation"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Your Location</FormLabel>
                                <FormControl>
                                  <Input placeholder="City, Country" {...field} data-testid="input-requester-location" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="requesterEmail"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder="your@email.com" {...field} data-testid="input-requester-email" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="requesterPhone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone (with country code)</FormLabel>
                                <FormControl>
                                  <Input type="tel" placeholder="+1 234 567 8900" {...field} data-testid="input-requester-phone" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-semibold border-b pb-2">Parent's Information</h3>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="parentAge"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Parent's Age Range</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger data-testid="select-parent-age">
                                      <SelectValue placeholder="Select age range" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {ageRanges.map((range) => (
                                      <SelectItem key={range} value={range}>
                                        {range} years
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="parentLocation"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Parent's Location in Kerala</FormLabel>
                                <FormControl>
                                  <Input placeholder="City/District" {...field} data-testid="input-parent-location" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <FormField
                          control={form.control}
                          name="livingArrangement"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Current Living Arrangement</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-living-arrangement">
                                    <SelectValue placeholder="Select arrangement" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {livingOptions.map((option) => (
                                    <SelectItem key={option} value={option}>
                                      {option}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="currentConcerns"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Current Concerns (Optional)</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Any specific health concerns or care needs you'd like us to know about..."
                                  className="resize-none"
                                  {...field}
                                  data-testid="textarea-concerns"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <Button 
                        type="submit" 
                        disabled={mutation.isPending} 
                        className="w-full gap-2"
                        data-testid="button-submit-assessment"
                      >
                        {mutation.isPending ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Request Free Assessment
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-center text-muted-foreground">
                        By submitting, you agree to be contacted by our care team. 
                        This is a free, no-obligation assessment.
                      </p>
                    </form>
                  </Form>
                </CardContent>
              </Card>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
