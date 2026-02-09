import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Phone, Mail, MapPin, MessageCircle, Clock, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SEOHead } from "@/components/seo-head";
import { StructuredData } from "@/components/structured-data";
import { useToast } from "@/hooks/use-toast";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { PHONE_NUMBER, WHATSAPP_NUMBER, EMAIL, SERVICE_AREAS } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export default function Contact() {
  const { toast } = useToast();
  const { t } = useLanguage();

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: t("contact.form.success.title"),
        description: t("contact.form.success.desc"),
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: t("contact.form.error.title"),
        description: error.message || t("contact.form.error.desc"),
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    mutation.mutate(data);
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
  };

  return (
    <>
      <SEOHead
        title="Contact Us"
        description="Contact Primacy In-Home Care for inquiries about our home healthcare services in Kerala. Call +91 99954 44167 or WhatsApp us. 24/7 support available."
        keywords="contact Primacy, home care inquiry Kerala, healthcare helpline, home nursing contact"
        canonicalPath="/contact"
      />
      <StructuredData type="localBusiness" />
      <main>
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container mx-auto px-4 relative">
            <div className="text-center max-w-3xl mx-auto">
              <Badge variant="outline" className="mb-4">{t("contact.badge")}</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t("contact.title")}
              </h1>
              <p className="text-lg text-muted-foreground">
                {t("contact.subtitle")}
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>{t("contact.form.title")}</CardTitle>
                    <CardDescription>
                      {t("contact.form.subtitle")}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid gap-4 md:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{t("contact.form.name")}</FormLabel>
                                <FormControl>
                                  <Input placeholder={t("contact.form.name.placeholder")} {...field} data-testid="input-contact-name" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{t("contact.form.email")}</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder={t("contact.form.email.placeholder")} {...field} data-testid="input-contact-email" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{t("contact.form.phone")}</FormLabel>
                                <FormControl>
                                  <Input type="tel" placeholder={t("contact.form.phone.placeholder")} {...field} value={field.value || ""} data-testid="input-contact-phone" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="subject"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>{t("contact.form.subject")}</FormLabel>
                                <FormControl>
                                  <Input placeholder={t("contact.form.subject.placeholder")} {...field} data-testid="input-contact-subject" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("contact.form.message")}</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder={t("contact.form.message.placeholder")}
                                  className="min-h-32 resize-none"
                                  {...field}
                                  data-testid="textarea-contact-message"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button type="submit" disabled={mutation.isPending} className="w-full md:w-auto gap-2" data-testid="button-send-message">
                          {mutation.isPending ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              {t("contact.form.sending")}
                            </>
                          ) : (
                            <>
                              {t("contact.form.send")}
                              <ArrowRight className="h-4 w-4" />
                            </>
                          )}
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-4">{t("contact.info.title")}</h3>
                    <div className="space-y-4">
                      <a
                        href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                        className="flex items-start gap-3 transition-colors hover-elevate rounded-md p-2 -m-2"
                        data-testid="contact-phone"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <Phone className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{t("contact.info.phone")}</p>
                          <p className="text-sm text-muted-foreground">{PHONE_NUMBER}</p>
                        </div>
                      </a>

                      <button
                        onClick={handleWhatsApp}
                        className="flex items-start gap-3 transition-colors hover-elevate rounded-md p-2 -m-2 w-full text-left"
                        data-testid="contact-whatsapp"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <MessageCircle className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{t("contact.info.whatsapp")}</p>
                          <p className="text-sm text-muted-foreground">{t("contact.info.whatsapp.btn")}</p>
                        </div>
                      </button>

                      <a
                        href={`mailto:${EMAIL}`}
                        className="flex items-start gap-3 transition-colors hover-elevate rounded-md p-2 -m-2"
                        data-testid="contact-email"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
                          <Mail className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{t("contact.info.email")}</p>
                          <p className="text-sm text-muted-foreground">{EMAIL}</p>
                        </div>
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <h3 className="font-semibold mb-2">{t("contact.info.hours")}</h3>
                        <div className="text-sm text-muted-foreground space-y-1">
                          <p>{t("contact.info.hours.office")}</p>
                          <p className="text-primary font-medium">{t("contact.info.hours.value")}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <h3 className="font-semibold mb-2">{t("contact.areas.title")}</h3>
                        <p className="text-sm text-muted-foreground">
                          {SERVICE_AREAS.join(" • ")}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
