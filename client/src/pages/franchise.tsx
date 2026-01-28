import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Loader2, TrendingUp, Users, Award, MapPin, Phone, Mail, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SEOHead } from "@/components/seo-head";
import { useToast } from "@/hooks/use-toast";
import { insertFranchiseSchema, type InsertFranchise } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { PHONE_NUMBER, EMAIL } from "@/lib/constants";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const benefits = [
  {
    icon: TrendingUp,
    title: "Growing Market",
    description: "Tap into India's rapidly expanding home healthcare market worth $6+ billion.",
  },
  {
    icon: Award,
    title: "Proven Model",
    description: "Leverage our 15+ years of Australian healthcare expertise and established processes.",
  },
  {
    icon: Users,
    title: "Complete Support",
    description: "Training, marketing, operations support, and technology platform included.",
  },
];

const territories = [
  "Thiruvananthapuram",
  "Kollam",
  "Palakkad",
  "Malappuram",
  "Kozhikode",
  "Kannur",
  "Kasaragod",
  "Other Kerala Districts",
  "Outside Kerala",
];

const investmentLevels = [
  "₹10-25 Lakhs",
  "₹25-50 Lakhs",
  "₹50 Lakhs - 1 Crore",
  "Above 1 Crore",
];

export default function Franchise() {
  const { toast } = useToast();

  const form = useForm<InsertFranchise>({
    resolver: zodResolver(insertFranchiseSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      preferredLocation: "",
      investmentCapacity: "",
      experience: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertFranchise) => {
      const response = await apiRequest("POST", "/api/franchise", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Submitted!",
        description: "Our franchise team will contact you within 48 hours.",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Failed",
        description: error.message || "Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertFranchise) => {
    mutation.mutate(data);
  };

  return (
    <>
      <SEOHead
        title="Franchise Opportunities"
        description="Partner with Primacy In-Home Care. Start a home healthcare franchise in Kerala. Proven business model, training, and support included. Exclusive territories available."
        keywords="home care franchise India, healthcare business opportunity Kerala, Primacy franchise, elderly care franchise"
        canonicalPath="/franchise"
      />
      <main>
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="outline" className="mb-4">Franchise Opportunity</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Partner with Primacy
              </h1>
              <p className="text-lg text-muted-foreground">
                Join India's fastest-growing home healthcare network. Bring Australian-standard 
                care to your region with our proven franchise model.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 md:grid-cols-3">
              {benefits.map((benefit, index) => (
                <Card key={index} className="text-center hover-elevate" data-testid={`franchise-benefit-${index}`}>
                  <CardContent className="pt-6">
                    <div className="flex justify-center mb-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                        <benefit.icon className="h-7 w-7 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 lg:grid-cols-2 items-start">
              <div>
                <h2 className="text-3xl font-bold mb-6">Why Partner With Us?</h2>
                
                <div className="space-y-4 mb-8">
                  {[
                    "Exclusive territory rights in your region",
                    "Comprehensive 2-week training program",
                    "Marketing and brand support",
                    "Proprietary technology platform",
                    "Ongoing operational guidance",
                    "Access to verified caregiver network",
                    "Revenue optimization strategies",
                    "Quality assurance protocols",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                        <Check className="h-3.5 w-3.5 text-primary" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-4">Available Territories</h3>
                    <div className="flex flex-wrap gap-2">
                      {territories.slice(0, -2).map((territory, index) => (
                        <Badge key={index} variant="secondary" className="gap-1">
                          <MapPin className="h-3 w-3" />
                          {territory}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      Select territories still available. Contact us for detailed information about your preferred location.
                    </p>
                  </CardContent>
                </Card>

                <div className="mt-8 space-y-3">
                  <a href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>{PHONE_NUMBER}</span>
                  </a>
                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                    <Mail className="h-4 w-4 text-primary" />
                    <span>{EMAIL}</span>
                  </a>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Franchise Inquiry</CardTitle>
                  <CardDescription>
                    Fill out this form and our franchise team will reach out within 48 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Your Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your full name" {...field} data-testid="input-franchise-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="your@email.com" {...field} data-testid="input-franchise-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="+91 XXXXX XXXXX" {...field} data-testid="input-franchise-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="preferredLocation"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preferred Territory</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-franchise-location">
                                  <SelectValue placeholder="Select a territory" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {territories.map((territory) => (
                                  <SelectItem key={territory} value={territory}>
                                    {territory}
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
                        name="investmentCapacity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Investment Capacity (Optional)</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
                              <FormControl>
                                <SelectTrigger data-testid="select-franchise-investment">
                                  <SelectValue placeholder="Select range" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {investmentLevels.map((level) => (
                                  <SelectItem key={level} value={level}>
                                    {level}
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
                        name="experience"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Relevant Experience (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="Healthcare, business, or entrepreneurial experience" {...field} value={field.value || ""} data-testid="input-franchise-experience" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Additional Information (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell us about your interest in this opportunity..."
                                className="resize-none"
                                {...field}
                                value={field.value || ""}
                                data-testid="textarea-franchise-message"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" disabled={mutation.isPending} className="w-full gap-2" data-testid="button-submit-franchise">
                        {mutation.isPending ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Inquiry
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
