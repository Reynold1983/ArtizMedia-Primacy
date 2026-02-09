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
import { useLanguage } from "@/lib/language-context";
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

const ageRanges = ["60-65", "65-70", "70-75", "75-80", "80-85", "85+"];

export default function DignifiedAging() {
  const { toast } = useToast();
  const { t } = useLanguage();

  const faqs = [
    { question: t("da.faq.1.q"), answer: t("da.faq.1.a") },
    { question: t("da.faq.2.q"), answer: t("da.faq.2.a") },
    { question: t("da.faq.3.q"), answer: t("da.faq.3.a") },
    { question: t("da.faq.4.q"), answer: t("da.faq.4.a") },
    { question: t("da.faq.5.q"), answer: t("da.faq.5.a") },
    { question: t("da.faq.6.q"), answer: t("da.faq.6.a") },
    { question: t("da.faq.7.q"), answer: t("da.faq.7.a") },
    { question: t("da.faq.8.q"), answer: t("da.faq.8.a") },
  ];

  const livingOptions = [
    t("form.living.alone"),
    t("form.living.spouse"),
    t("form.living.family"),
    t("form.living.assisted"),
    t("form.living.hospital"),
  ];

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
        title: t("da.assessment.success.title"),
        description: t("da.assessment.success.desc"),
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: t("da.assessment.error.title"),
        description: error.message || t("da.assessment.error.desc"),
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
        keywords="dignified aging, golden era planning, 65+ care, elderly care plans, senior care India, proactive aging, Australian healthcare Kerala, Primacy Care Australia, Recovery Plus Support"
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
                  {t("da.badge")}
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                  {t("da.title.1")}{" "}
                  <span className="text-primary block mt-2">{t("da.title.2")}</span>
                </h1>
                <div className="max-w-2xl mx-auto space-y-4 mb-10">
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed italic">
                    {t("da.desc.1")}
                  </p>
                  <p className="text-lg md:text-xl font-medium">
                    {t("da.desc.2")}{" "}
                    <span className="text-primary">{t("da.desc.3")}</span>
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#assessment">
                    <Button size="lg" className="gap-2" data-testid="button-hero-assessment">
                      {t("da.btn.assessment")}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </a>
                  <Link href="/immediate-care">
                    <Button size="lg" variant="outline" data-testid="button-explore-streams">
                      {t("da.btn.explore")}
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
                  <Badge variant="secondary" className="mb-4">{t("da.belief.badge")}</Badge>
                  <h2 className="text-3xl font-bold mb-4">
                    {t("da.belief.title")}
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {t("da.belief.desc")}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {t("da.belief.desc.2")}
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal variant="fade-left" delay={200}>
              <div className="space-y-4">
                {[
                  { icon: Shield, text: t("da.belief.1") },
                  { icon: Users, text: t("da.belief.2") },
                  { icon: Heart, text: t("da.belief.3") },
                  { icon: Home, text: t("da.belief.4") },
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
                <Badge variant="outline" className="mb-4">{t("da.streams.badge")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {t("da.streams.title")}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {t("da.streams.subtitle")}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={200}>
              <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                <Card className="hover-elevate" data-testid="stream-overview-card-1">
                  <CardHeader>
                    <Badge variant="secondary" className="w-fit">{t("da.streams.stream1.badge")}</Badge>
                    <CardTitle className="mt-2">{t("da.streams.stream1.title")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {t("da.streams.stream1.desc")}
                    </p>
                    <p className="text-sm font-medium italic mb-6">
                      {t("da.streams.stream1.quote")}
                    </p>
                    <Link href="/immediate-care">
                      <Button variant="outline" className="gap-2 w-full" data-testid="button-stream1-learn-more">
                        {t("da.streams.stream1.btn")}
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>

                <Card className="border-primary hover-elevate" data-testid="stream-overview-card-2">
                  <CardHeader>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="w-fit">{t("da.streams.stream2.badge")}</Badge>
                      <Badge>{t("da.streams.stream2.here")}</Badge>
                    </div>
                    <CardTitle className="mt-2">{t("da.streams.stream2.title")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {t("da.streams.stream2.desc")}
                    </p>
                    <p className="text-sm font-medium italic mb-6">
                      {t("da.streams.stream2.quote")}
                    </p>
                    <a href="#assessment">
                      <Button className="gap-2 w-full" data-testid="button-stream2-cta">
                        {t("da.streams.stream2.btn")}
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
                  {t("da.streams.connector")}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="py-12 md:py-16" data-testid="subsection-assessment">
          <div className="container mx-auto px-4">
            <ScrollReveal variant="fade-up">
              <div className="max-w-3xl mx-auto text-center mb-10">
                <Badge className="mb-4">{t("da.step1.badge")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {t("da.step1.title")}
                </h2>
                <p className="text-lg text-muted-foreground">
                  {t("da.step1.subtitle")}
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={200}>
              <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                {[
                  { icon: Stethoscope, text: t("da.step1.1") },
                  { icon: Search, text: t("da.step1.2") },
                  { icon: Shield, text: t("da.step1.3") },
                  { icon: Users, text: t("da.step1.4") },
                ].map((item, index) => (
                  <Card key={index} className="hover-elevate">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <item.icon className="h-5 w-5 text-primary" />
                        </div>
                        <p className="text-sm leading-relaxed flex-1">{item.text}</p>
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
                <Badge className="mb-4">{t("da.step2.badge")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {t("da.step2.title")}
                </h2>
                <p className="text-lg text-muted-foreground">
                  {t("da.step2.subtitle")}
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={200}>
              <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                {[
                  { icon: FileText, text: t("da.step2.1") },
                  { icon: Clock, text: t("da.step2.2") },
                  { icon: RefreshCw, text: t("da.step2.3") },
                  { icon: Shield, text: t("da.step2.4") },
                ].map((item, index) => (
                  <Card key={index} className="hover-elevate">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <item.icon className="h-5 w-5 text-primary" />
                        </div>
                        <p className="text-sm leading-relaxed flex-1">{item.text}</p>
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
                <Badge className="mb-4">{t("da.step3.badge")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {t("da.step3.title")}
                </h2>
                <p className="text-lg text-muted-foreground">
                  {t("da.step3.subtitle")}
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={200}>
              <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                {[
                  { icon: Users, text: t("da.step3.1") },
                  { icon: RefreshCw, text: t("da.step3.2") },
                  { icon: UserCheck, text: t("da.step3.3") },
                  { icon: Activity, text: t("da.step3.4") },
                ].map((item, index) => (
                  <Card key={index} className="hover-elevate">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <item.icon className="h-5 w-5 text-primary" />
                        </div>
                        <p className="text-sm leading-relaxed flex-1">{item.text}</p>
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
                  {t("da.audience.title")}
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={200}>
              <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto">
                {[
                  t("da.audience.1"),
                  t("da.audience.2"),
                  t("da.audience.3"),
                  t("da.audience.4"),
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
                <Badge variant="outline" className="mb-4">{t("da.australian.badge")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {t("da.australian.title")}
                </h2>
                <p className="text-muted-foreground">
                  {t("da.australian.desc")}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={200}>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: t("da.australian.1.title"),
                  description: t("da.australian.1.desc"),
                },
                {
                  title: t("da.australian.2.title"),
                  description: t("da.australian.2.desc"),
                },
                {
                  title: t("da.australian.3.title"),
                  description: t("da.australian.3.desc"),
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
                  {t("da.gratitude.title")}
                </h2>
                <p className="text-lg md:text-xl text-primary-foreground/90 mb-4 leading-relaxed italic">
                  {t("da.gratitude.desc.3")}
                </p>
                <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
                  {t("da.gratitude.desc.4")}
                </p>
                <div className="bg-primary-foreground/10 rounded-md p-6 mb-8">
                  <p className="text-lg font-medium leading-relaxed">
                    {t("da.gratitude.desc.5")}{" "}
                    <span className="text-primary-foreground font-bold">
                      {t("da.gratitude.desc.6")}
                    </span>
                  </p>
                </div>
                <a href="#assessment">
                  <Button variant="secondary" size="lg" className="gap-2" data-testid="button-gratitude-cta">
                    {t("da.gratitude.btn.2")}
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
                <Badge variant="outline" className="mb-4">{t("da.faq.badge")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  {t("da.faq.title")}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  {t("da.faq.subtitle")}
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
                  <Badge variant="outline" className="mb-4">{t("da.assessment.badge")}</Badge>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    {t("da.assessment.title")}
                  </h2>
                  <p className="text-muted-foreground">
                    {t("da.assessment.subtitle")}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="fade-up" delay={150}>
              <Card>
                <CardContent className="pt-6">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="font-semibold border-b pb-2">{t("da.assessment.form.your.info")}</h3>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="requesterName"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{t("da.assessment.form.name")}</FormLabel>
                                <FormControl>
                                  <Input placeholder={t("da.assessment.form.name.placeholder")} {...field} data-testid="input-requester-name" />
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
                                <FormLabel>{t("da.assessment.form.location.label")}</FormLabel>
                                <FormControl>
                                  <Input placeholder={t("da.assessment.form.location.placeholder")} {...field} data-testid="input-requester-location" />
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
                                <FormLabel>{t("da.assessment.form.email.label")}</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder={t("da.assessment.form.email.placeholder")} {...field} data-testid="input-requester-email" />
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
                                <FormLabel>{t("da.assessment.form.phone.label")}</FormLabel>
                                <FormControl>
                                  <Input type="tel" placeholder={t("da.assessment.form.phone.placeholder")} {...field} data-testid="input-requester-phone" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-semibold border-b pb-2">{t("da.assessment.form.parent.info")}</h3>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="parentAge"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{t("da.assessment.form.age")}</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger data-testid="select-parent-age">
                                      <SelectValue placeholder={t("da.assessment.form.age.select")} />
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
                                <FormLabel>{t("da.assessment.form.parent.location")}</FormLabel>
                                <FormControl>
                                  <Input placeholder={t("da.assessment.form.parent.location.placeholder")} {...field} data-testid="input-parent-location" />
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
                              <FormLabel>{t("da.assessment.form.living.label")}</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-living-arrangement">
                                    <SelectValue placeholder={t("da.assessment.form.living.select")} />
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
                              <FormLabel>{t("da.assessment.form.concerns")}</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder={t("da.assessment.form.concerns.placeholder")}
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
                            {t("da.assessment.form.submitting")}
                          </>
                        ) : (
                          <>
                            {t("da.assessment.form.submit.2")}
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </Button>

                      <p className="text-xs text-center text-muted-foreground">
                        {t("da.assessment.form.disclaimer")}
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
