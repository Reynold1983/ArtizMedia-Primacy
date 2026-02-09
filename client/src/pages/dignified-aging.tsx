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
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
    answer: "Stream 1 (Immediate Care & SIL) is for families facing an urgent situation\u2014such as a hospital discharge, sudden illness, or loss of mobility\u2014and includes Supported Independent Living for those with complex needs. Visit our dedicated Immediate Care page for more details. Stream 2 (Golden Era Planning) is the recommended path for families who want to plan ahead thoughtfully, designing how their parents will be supported and age with dignity\u2014before a crisis occurs."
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
                  <Link href="/immediate-care">
                    <Button size="lg" variant="outline" data-testid="button-explore-streams">
                      Explore Care Streams
                    </Button>
                  </Link>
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
              <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                <Card className="hover-elevate" data-testid="stream-overview-card-1">
                  <CardHeader>
                    <Badge variant="secondary" className="w-fit">Stream 1</Badge>
                    <CardTitle className="mt-2">Immediate Care & SIL</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      Rapid, compassionate support for families facing urgent care situations
                      including crisis intervention, hospital transitions, and Supported Independent Living.
                    </p>
                    <p className="text-sm font-medium italic mb-6">
                      When care is needed now, you are not alone.
                    </p>
                    <Link href="/immediate-care">
                      <Button variant="outline" className="gap-2 w-full" data-testid="button-stream1-learn-more">
                        Learn More
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                <Card className="border-primary hover-elevate" data-testid="stream-overview-card-2">
                  <CardHeader>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="w-fit">Stream 2</Badge>
                      <Badge>You Are Here</Badge>
                    </div>
                    <CardTitle className="mt-2">Dignified Aging & Care Planning</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      Proactive assessments, personalised care roadmaps, and ongoing coordination
                      designed to help families plan the Golden Era with intention and dignity.
                    </p>
                    <p className="text-sm font-medium italic mb-6">
                      Aging well is not about reacting to crisis. It's about planning with intention.
                    </p>
                    <a href="#assessment">
                      <Button className="gap-2 w-full" data-testid="button-stream2-cta">
                        Book Free Golden Era Assessment
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={300}>
              <div className="max-w-3xl mx-auto mt-10 text-center" data-testid="connector-message">
                <p className="text-muted-foreground leading-relaxed italic">
                  Whether care is needed urgently or planned thoughtfully, Primacy In-Home Care provides
                  continuity, dignity, and professional support at every stage.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-12 md:py-16" data-testid="subsection-assessment">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center mb-10">
                <Badge className="mb-4">Step 1</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Dignified Aging Assessment
                </h2>
                <p className="text-lg text-muted-foreground">
                  Holistic assessments covering health, mobility, lifestyle, and wellbeing
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={200}>
              <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                {[
                  { icon: Stethoscope, text: "Holistic assessments covering health, mobility, lifestyle, and wellbeing" },
                  { icon: Search, text: "Identification of current and future support needs" },
                  { icon: Shield, text: "Risk assessment and early intervention planning" },
                  { icon: Users, text: "Respectful, collaborative conversations with individuals and families" },
                ].map((item, index) => (
                  <Card key={index} className="hover-elevate">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <item.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-primary shrink-0 mt-1" />
                            <p className="text-sm leading-relaxed">{item.text}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-muted/30" data-testid="subsection-care-planning">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center mb-10">
                <Badge className="mb-4">Step 2</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Care Planning Services
                </h2>
                <p className="text-lg text-muted-foreground">
                  Personalised care roadmaps aligned with individual preferences
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={200}>
              <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                {[
                  { icon: FileText, text: "Personalised care roadmaps aligned with individual preferences" },
                  { icon: Clock, text: "Short-term and long-term care planning" },
                  { icon: RefreshCw, text: "Transition planning for changing needs" },
                  { icon: Shield, text: "Avoidance of crisis-driven decisions" },
                ].map((item, index) => (
                  <Card key={index} className="hover-elevate">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <item.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-primary shrink-0 mt-1" />
                            <p className="text-sm leading-relaxed">{item.text}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-12 md:py-16" data-testid="subsection-care-coordination">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center mb-10">
                <Badge className="mb-4">Step 3</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Care Coordination Services
                </h2>
                <p className="text-lg text-muted-foreground">
                  Coordination of formal and informal supports
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={200}>
              <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                {[
                  { icon: Users, text: "Coordination of formal and informal supports" },
                  { icon: RefreshCw, text: "Ongoing review and adjustment of care plans" },
                  { icon: UserCheck, text: "Liaison with families, providers, and clinicians" },
                  { icon: Activity, text: "Ensuring services remain aligned as needs evolve" },
                ].map((item, index) => (
                  <Card key={index} className="hover-elevate">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <item.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-primary shrink-0 mt-1" />
                            <p className="text-sm leading-relaxed">{item.text}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Who Is Stream 2 For?
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={200}>
              <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto">
                {[
                  "Older adults living independently",
                  "Families wanting to plan their parents' future care early",
                  "Individuals not in crisis but wanting clarity and structure",
                  "People seeking coordinated, long-term support rather than ad-hoc services",
                ].map((audience, index) => (
                  <Card key={index} className="hover-elevate" data-testid={`audience-card-${index}`}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <p className="font-medium">{audience}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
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
