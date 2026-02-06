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
  Home,
  Loader2,
  Stethoscope,
  Activity,
  HandHeart,
  Sparkles,
  Sun,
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

const stream1Supports = [
  {
    icon: Hospital,
    title: "Crisis Intervention & Urgent In-Home Care",
    description: "Immediate professional response when families face sudden care needs overnight.",
  },
  {
    icon: ClipboardCheck,
    title: "Hospital Discharge & Safe Transition Home",
    description: "Seamless coordination with hospital teams to ensure continuity and safety.",
  },
  {
    icon: Activity,
    title: "Recovery After Surgery or Illness",
    description: "Structured recovery support using Australian clinical protocols at home.",
  },
  {
    icon: UserCheck,
    title: "Sudden Loss of Mobility or Independence",
    description: "Rapid assessment and care deployment for unexpected changes in ability.",
  },
  {
    icon: HandHeart,
    title: "Short-Term Intensive Family Support",
    description: "Professional care that lets families focus on being present, not overwhelmed.",
  },
];

const stream2Includes = [
  {
    icon: Stethoscope,
    title: "Comprehensive Dignified Aging Assessments",
    description: "Full health baseline and care needs evaluation by qualified professionals.",
  },
  {
    icon: Activity,
    title: "Lifestyle, Functional & Wellbeing Reviews",
    description: "Holistic assessment covering physical, emotional, and social wellbeing.",
  },
  {
    icon: Clock,
    title: "Early Identification of Future Care Needs",
    description: "Proactive detection of emerging needs before they become urgent.",
  },
  {
    icon: FileText,
    title: "Personalised Golden Era Care Roadmaps",
    description: "Custom care plans designed around your parent's preferences and goals.",
  },
  {
    icon: RefreshCw,
    title: "Ongoing Guidance as Needs Evolve",
    description: "Continuous support and plan adjustments as circumstances change over time.",
  },
];

const faqs = [
  {
    question: "What is the Dignified Aging approach?",
    answer: "Dignified Aging is our philosophy that the Golden Era of life deserves the same intentional planning we give to childhood and education. Rather than waiting for a health crisis, we help families create a professional care roadmap for parents aged 65+, including comprehensive assessments, personalised care plans, and ongoing guidance\u2014all built on Australian Aged Care standards."
  },
  {
    question: "Who is this service designed for?",
    answer: "This service is designed for adult children who want to honour their aging parents with professional, dignified care. It\u2019s especially valuable for NRI families living abroad who need reliable care coordination for their parents in Kerala\u2014giving them peace of mind that their parents are supported with the same standards they\u2019d expect anywhere in the world."
  },
  {
    question: "What does the free 65+ Golden Era Assessment include?",
    answer: "The free assessment includes a comprehensive health baseline evaluation, home safety audit, lifestyle and wellbeing review, future care needs projection, and a personalised Golden Era care recommendation. Our care coordinator will contact you within 24 hours of submission to schedule the assessment."
  },
  {
    question: "How is Primacy connected to Australian healthcare?",
    answer: "Primacy In-Home Care (India) is the direct operational partner of Primacy Care Australia, bringing over 15 years of NDIS-registered expertise. Our clinical governance, training protocols, and quality standards are all based on Australian healthcare frameworks, ensuring world-class care delivered locally."
  },
  {
    question: "What areas in Kerala do you serve?",
    answer: "We currently serve Kottayam, Ernakulam, Thrissur, Alappuzha, Idukki, and Pathanamthitta districts. We\u2019re expanding to cover more areas across Kerala to serve more families."
  },
  {
    question: "How do NRI families stay updated on their parents' care?",
    answer: "We provide a digital health portal with real-time updates, scheduled video consultations, regular health reports, and 24/7 emergency support. NRI families can stay connected with every aspect of their parents\u2019 care from anywhere in the world\u2014ensuring you\u2019re always part of your parent\u2019s Golden Era journey."
  },
  {
    question: "What qualifications do your caregivers have?",
    answer: "All our caregivers undergo a rigorous 4-step verification process including identity verification, police clearance, medical fitness certification, and character reference checks. Our nursing staff are trained to AHPRA (Australian Health Practitioner Regulation Agency) standards, ensuring the highest quality of care."
  },
  {
    question: "What is the difference between Stream 1 and Stream 2?",
    answer: "Stream 1 (Immediate Care) is for families facing an urgent situation\u2014such as a hospital discharge, sudden illness, or loss of mobility. Stream 2 (Golden Era Planning) is the recommended path for families who want to plan ahead thoughtfully, designing how their parents will be supported and age with dignity\u2014before a crisis occurs."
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
  const [activeTab, setActiveTab] = useState("stream2");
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
        careNeeds: ["golden-era-assessment"],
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
        title="Dignified Aging \u2013 Planning the Golden Era of Life"
        description="Our parents gave us everything. Now plan their Golden Era with dignity, comfort, and professional guidance. Free 65+ assessment. Primacy In-Home Care India, partnered with Primacy Care Australia."
        keywords="dignified aging, golden era planning, 65+ care, elderly care plans, senior care India, proactive aging, Australian healthcare Kerala, NDIS, Primacy Care Australia, Recovery Plus Support"
        canonicalPath="/dignified-aging"
      />
      <StructuredData type="faqPage" faqs={faqs} />
      <main>
        <section className="relative py-16 md:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/3 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center">
                <Badge variant="outline" className="mb-6" data-testid="badge-golden-era">
                  <Sun className="h-3 w-3 mr-1" />
                  Planning the Golden Era of Life
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                  Dignified Aging{" "}
                  <span className="text-primary block mt-2">The Golden Era of Life</span>
                </h1>
                <div className="max-w-2xl mx-auto space-y-4 mb-10">
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed italic">
                    Our parents gave us everything\u2014love, protection, guidance, and sacrifice.
                    They planned our childhood, our education, and our future with care.
                  </p>
                  <p className="text-lg md:text-xl font-medium">
                    Now, life offers us a rare opportunity:{" "}
                    <span className="text-primary">to thoughtfully and professionally plan their Golden Era.</span>
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#assessment">
                    <Button size="lg" className="gap-2" data-testid="button-hero-assessment">
                      Free 65+ Golden Era Assessment
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </a>
                  <Button size="lg" variant="outline" onClick={() => setActiveTab("stream1")} data-testid="button-explore-streams">
                    Explore Care Streams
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
                  <Badge variant="secondary" className="mb-4">Our Belief</Badge>
                  <h2 className="text-3xl font-bold mb-4">
                    Aging Should Be a Time of Dignity, Comfort & Confidence
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    At Primacy In-Home Care, we believe aging should never be defined by uncertainty or crisis.
                    Our Dignified Aging approach supports families to care for their parents with the same intention
                    and respect they once gave us.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    We do this through two carefully designed care streams, supporting both
                    urgent needs and future-focused planning.
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="fade-left" delay={200}>
              <div className="space-y-4">
                {[
                  { icon: Shield, text: "NDIS-registered expertise from Australia" },
                  { icon: Users, text: "15+ years of proven clinical governance" },
                  { icon: Heart, text: "Care that honours a lifetime of sacrifice" },
                  { icon: Home, text: "Delivered in familiar home surroundings" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-background rounded-md">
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
                <Badge variant="outline" className="mb-4">The Care Streams</Badge>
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
                <TabsTrigger value="stream1" data-testid="tab-stream1">
                  Stream 1: Immediate Care
                </TabsTrigger>
                <TabsTrigger value="stream2" data-testid="tab-stream2">
                  Stream 2: Golden Era Planning
                </TabsTrigger>
              </TabsList>

              <TabsContent value="stream1" className="mt-0">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">Crisis Support & Hospital Transition</Badge>
                    </div>
                    <CardTitle>Immediate Care \u2013 When Care Cannot Wait</CardTitle>
                    <CardDescription className="text-base mt-2 leading-relaxed">
                      Sometimes families are placed in the role of decision-makers overnight\u2014after
                      a hospital stay, illness, fall, or sudden decline. During these moments,
                      emotions run high and clarity is hard to find.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                      Our Immediate Care stream provides rapid, compassionate support to help
                      families navigate these critical transitions with confidence. We step in quickly,
                      coordinate professionally, and ensure your parent is cared for with respect\u2014so
                      families can focus on being present, not overwhelmed.
                    </p>
                    <h4 className="font-semibold mb-4">This stream supports:</h4>
                    <div className="space-y-4">
                      {stream1Supports.map((item, index) => (
                        <div
                          key={index}
                          className="flex flex-col sm:flex-row gap-4 items-start"
                          data-testid={`stream1-item-${index}`}
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                            <item.icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{item.title}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t">
                      <div className="bg-muted/50 rounded-md p-4 mb-6">
                        <h4 className="font-semibold mb-2">Purpose:</h4>
                        <ul className="space-y-2">
                          {[
                            "Protect dignity during vulnerable moments",
                            "Reduce stress for families",
                            "Restore stability and safety at home",
                          ].map((purpose, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm">
                              <Check className="h-4 w-4 text-primary shrink-0" />
                              <span>{purpose}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <a href="#assessment">
                        <Button className="w-full gap-2" data-testid="button-stream1-cta">
                          Get Immediate Care Support
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="stream2" className="mt-0">
                <Card className="border-primary">
                  <CardHeader>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>Recommended</Badge>
                      <Badge variant="secondary">Primacy Care Australia Standards</Badge>
                    </div>
                    <CardTitle className="mt-2">Golden Era Assessment & Future Care Planning</CardTitle>
                    <CardDescription className="text-base mt-2 leading-relaxed">
                      Because the Golden Era deserves intention, not reaction. This stream is designed
                      for families who want to plan ahead, not wait for a crisis.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-md p-6 mb-6">
                      <p className="text-lg font-medium text-center leading-relaxed italic">
                        "It offers children the opportunity to sit with their parents and
                        thoughtfully design how they want to live, be supported, and age\u2014with dignity."
                      </p>
                    </div>

                    <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                      Through professional assessments and personalised planning, we help families
                      prepare for the future while preserving independence today. This approach transforms
                      aging from something to fear into something planned, respected, and embraced\u2014giving
                      parents reassurance and children peace of mind.
                    </p>

                    <h4 className="font-semibold mb-4">This includes:</h4>
                    <div className="space-y-4">
                      {stream2Includes.map((item, index) => (
                        <div
                          key={index}
                          className="flex flex-col sm:flex-row gap-4 items-start"
                          data-testid={`stream2-item-${index}`}
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                            <item.icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{item.title}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-6 border-t">
                      <div className="bg-muted/50 rounded-md p-4 mb-6">
                        <h4 className="font-semibold mb-2">Purpose:</h4>
                        <ul className="space-y-2">
                          {[
                            "Honour parents through proactive planning",
                            "Maintain independence for longer",
                            "Avoid crisis-driven decisions later",
                          ].map((purpose, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm">
                              <Check className="h-4 w-4 text-primary shrink-0" />
                              <span>{purpose}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <a href="#assessment">
                        <Button className="w-full gap-2" data-testid="button-stream2-cta">
                          Book Free Golden Era Assessment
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

        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="scale">
              <div className="max-w-3xl mx-auto text-center">
                <Sparkles className="h-10 w-10 mx-auto mb-6 opacity-80" />
                <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="heading-gratitude">
                  One Moment of Gratitude. One Professional Plan.
                </h2>
                <p className="text-lg md:text-xl text-primary-foreground/90 mb-4 leading-relaxed italic">
                  Your parents once planned your life with love.
                </p>
                <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
                  Now, you can return that care\u2014by planning their Golden Era with
                  intention, dignity, and professional guidance.
                </p>
                <div className="bg-primary-foreground/10 rounded-md p-6 mb-8">
                  <p className="text-lg font-medium leading-relaxed">
                    At Primacy In-Home Care, we don't just provide services.{" "}
                    <span className="text-primary-foreground font-bold">
                      We help families honour a lifetime of care.
                    </span>
                  </p>
                </div>
                <a href="#assessment">
                  <Button variant="secondary" size="lg" className="gap-2" data-testid="button-gratitude-cta">
                    Begin Your Parents' Golden Era
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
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
                  Everything you need to know about our Dignified Aging approach and the Golden Era care streams.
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
                    65+ Golden Era Assessment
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
                            Request Free Golden Era Assessment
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
