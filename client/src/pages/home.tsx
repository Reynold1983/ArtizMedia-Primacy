import { SEOHead } from "@/components/seo-head";
import { HeroSection } from "@/components/hero-section";
import { TrustBadges } from "@/components/trust-badges";
import { ServicesSection } from "@/components/services-section";
import { TeamSection } from "@/components/team-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { NRISection } from "@/components/nri-section";
import { CTASection } from "@/components/cta-section";
import { PartnershipSection } from "@/components/partnership-section";

export default function Home() {
  return (
    <>
      <SEOHead
        canonicalPath="/"
        description="Primacy In-Home Care India | Australian Standard Healthcare in Kerala | Partnered with Primacy Care Australia & Recovery Plus Support. 15+ years NDIS experience."
        keywords="home care Kerala, in-home nursing Kottayam, elderly care Ernakulam, palliative care India, Australian standard healthcare, NRI family care, NDIS, Primacy Care Australia"
      />
      <main>
        <HeroSection />
        <TrustBadges />
        <PartnershipSection />
        <ServicesSection />
        <NRISection />
        <TeamSection />
        <TestimonialsSection />
        <CTASection />
      </main>
    </>
  );
}
