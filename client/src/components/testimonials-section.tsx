import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, Quote, MapPin } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import { ScrollReveal, StaggerChildren } from "@/components/scroll-reveal";

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <ScrollReveal variant="fade-up">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Real Stories from Real Families
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from NRI families and local caregivers who trust Primacy for their loved ones' care.
            </p>
          </div>
        </ScrollReveal>

        <StaggerChildren staggerDelay={150} className="grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((testimonial, index) => (
            <Card
              key={index}
              className="relative overflow-hidden hover-elevate"
              data-testid={`testimonial-${index}`}
            >
              <CardContent className="p-6">
                <Quote className="absolute top-4 right-4 h-12 w-12 text-primary/10" />
                
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <blockquote className="text-foreground mb-6 relative z-10">
                  "{testimonial.quote}"
                </blockquote>

                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.name.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{testimonial.relation}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {testimonial.location}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
