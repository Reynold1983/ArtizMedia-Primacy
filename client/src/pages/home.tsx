import { SEOHead } from "@/components/seo-head";
import { StructuredData } from "@/components/structured-data";
import { HeroSection } from "@/components/hero-section";
import { TrustBadges } from "@/components/trust-badges";
import { ServicesSection } from "@/components/services-section";
import { TeamSection } from "@/components/team-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { NRISection } from "@/components/nri-section";
import { CTASection } from "@/components/cta-section";
import { PartnershipSection } from "@/components/partnership-section";
import { TwoStreamsSection } from "@/components/two-streams-section";

export default function Home() {
  return (
    <>
      <SEOHead
        canonicalPath="/"
        description="Primacy In-Home Care India | Australian Standard Healthcare in Kerala | Partnered with Primacy Care Australia & Recovery Plus Support. 15+ years NDIS experience."
        keywords="home care Kerala, in-home nursing Kottayam, elderly care Ernakulam, palliative care India, Australian standard healthcare, NRI family care, NDIS, Primacy Care Australia"
      />
      <StructuredData type="organization" />
      <StructuredData type="localBusiness" />
      <main>
        <HeroSection />
        <TrustBadges />
        <PartnershipSection />
        <TwoStreamsSection />
        <ServicesSection />
        <NRISection />
        <TeamSection />
        <TestimonialsSection />
        <CTASection />
      </main>
    </>
  );
}
