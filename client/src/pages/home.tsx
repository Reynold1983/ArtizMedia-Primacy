import { SEOHead } from "@/components/seo-head";
import { HeroSection } from "@/components/hero-section";
import { TrustBadges } from "@/components/trust-badges";
import { ServicesSection } from "@/components/services-section";
import { TeamSection } from "@/components/team-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { NRISection } from "@/components/nri-section";
import { CTASection } from "@/components/cta-section";

export default function Home() {
  return (
    <>
      <SEOHead
        canonicalPath="/"
        description="Primacy In-Home Care brings 15+ years of Australian healthcare expertise to Kerala. Government licensed, ISO certified home nursing, palliative care, rehabilitation & elderly care services. 24/7 support for NRI families."
        keywords="home care Kerala, in-home nursing Kottayam, elderly care Ernakulam, palliative care India, Australian standard healthcare, NRI family care"
      />
      <main>
        <HeroSection />
        <TrustBadges />
        <ServicesSection />
        <NRISection />
        <TeamSection />
        <TestimonialsSection />
        <CTASection />
      </main>
    </>
  );
}
