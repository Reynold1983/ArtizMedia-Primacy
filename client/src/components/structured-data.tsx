import { Helmet } from "react-helmet-async";
import { PHONE_NUMBER, EMAIL, SERVICE_AREAS } from "@/lib/constants";

interface StructuredDataProps {
  type?: "organization" | "localBusiness" | "faqPage";
  faqs?: Array<{ question: string; answer: string }>;
}

export function StructuredData({ type = "organization", faqs }: StructuredDataProps) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: "Primacy In-Home Care",
    url: "https://primacyinhomecare.co.in",
    logo: "https://primacyinhomecare.co.in/favicon.png",
    description: "Dignified Aging and Golden Era care planning for 65+ parents. Australian standard in-home healthcare in Kerala, India. Partnered with Primacy Care Australia and Recovery Plus Support.",
    telephone: PHONE_NUMBER,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    areaServed: SERVICE_AREAS.map((area) => ({
      "@type": "City",
      name: area,
      containedInPlace: {
        "@type": "State",
        name: "Kerala",
      },
    })),
    sameAs: [
      "https://www.primacycare.com.au",
      "https://recoveryplussupport.com.au",
    ],
    memberOf: {
      "@type": "Organization",
      name: "Primacy Care Australia",
      url: "https://www.primacycare.com.au",
    },
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeHealthCareService",
    name: "Primacy In-Home Care",
    url: "https://primacyinhomecare.co.in",
    telephone: PHONE_NUMBER,
    email: EMAIL,
    priceRange: "₹₹-₹₹₹",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "9.5916",
      longitude: "76.5222",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "500",
      bestRating: "5",
    },
  };

  const faqSchema = faqs
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  const getSchema = () => {
    switch (type) {
      case "localBusiness":
        return localBusinessSchema;
      case "faqPage":
        return faqSchema;
      case "organization":
      default:
        return organizationSchema;
    }
  };

  const schema = getSchema();
  if (!schema) return null;

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
