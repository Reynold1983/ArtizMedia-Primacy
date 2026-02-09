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
import { useLanguage } from "@/lib/language-context";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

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
  const { t } = useLanguage();

  const benefits = [
    {
      icon: TrendingUp,
      title: t("franchise.benefit.1.title"),
      description: t("franchise.benefit.1.desc"),
    },
    {
      icon: Award,
      title: t("franchise.benefit.2.title"),
      description: t("franchise.benefit.2.desc"),
    },
    {
      icon: Users,
      title: t("franchise.benefit.3.title"),
      description: t("franchise.benefit.3.desc"),
    },
  ];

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
        title: t("franchise.toast.success.title"),
        description: t("franchise.toast.success.desc"),
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: t("franchise.toast.error.title"),
        description: error.message || t("franchise.toast.error.desc"),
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
              <Badge variant="outline" className="mb-4">{t("franchise.badge")}</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t("franchise.title")}
              </h1>
              <p className="text-lg text-muted-foreground">
                {t("franchise.subtitle")}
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
                <h2 className="text-3xl font-bold mb-6">{t("franchise.why.title")}</h2>
                
                <div className="space-y-4 mb-8">
                  {[
                    t("franchise.partner.1"),
                    t("franchise.partner.2"),
                    t("franchise.partner.3"),
                    t("franchise.partner.4"),
                    t("franchise.partner.5"),
                    t("franchise.partner.6"),
                    t("franchise.partner.7"),
                    t("franchise.partner.8"),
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
                    <h3 className="font-semibold mb-4">{t("franchise.territories.title")}</h3>
                    <div className="flex flex-wrap gap-2">
                      {territories.slice(0, -2).map((territory, index) => (
                        <Badge key={index} variant="secondary" className="gap-1">
                          <MapPin className="h-3 w-3" />
                          {territory}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      {t("franchise.territories.note")}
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
                  <CardTitle>{t("franchise.form.title")}</CardTitle>
                  <CardDescription>
                    {t("franchise.form.desc")}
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
                            <FormLabel>{t("franchise.form.name")}</FormLabel>
                            <FormControl>
                              <Input placeholder={t("franchise.form.name.placeholder")} {...field} data-testid="input-franchise-name" />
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
                              <FormLabel>{t("franchise.form.email")}</FormLabel>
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
                              <FormLabel>{t("franchise.form.phone")}</FormLabel>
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
                            <FormLabel>{t("franchise.form.territory")}</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-franchise-location">
                                  <SelectValue placeholder={t("franchise.form.territory.placeholder")} />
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
                            <FormLabel>{t("franchise.form.investment")}</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value || ""}>
                              <FormControl>
                                <SelectTrigger data-testid="select-franchise-investment">
                                  <SelectValue placeholder={t("franchise.form.investment.placeholder")} />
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
                            <FormLabel>{t("franchise.form.experience")}</FormLabel>
                            <FormControl>
                              <Input placeholder={t("franchise.form.experience.placeholder")} {...field} value={field.value || ""} data-testid="input-franchise-experience" />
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
                            <FormLabel>{t("franchise.form.message")}</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder={t("franchise.form.message.placeholder")}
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
                            {t("franchise.form.submitting")}
                          </>
                        ) : (
                          <>
                            {t("franchise.form.submit")}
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
