import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalPath?: string;
  ogImage?: string;
}

const BASE_URL = "https://primacyinhomecare.co.in";
const BASE_TITLE = "Primacy In-Home Care";
const DEFAULT_DESCRIPTION = "Primacy In-Home Care brings 15+ years of Australian healthcare expertise to Kerala. Government licensed home nursing, palliative care, rehabilitation & elderly care services. 24/7 support for NRI families.";
const DEFAULT_KEYWORDS = "home care Kerala, in-home nursing Kottayam, elderly care Ernakulam, palliative care India, Australian standard healthcare, NRI family care, geriatric nursing Kerala, home nursing services";
const DEFAULT_OG_IMAGE = `${BASE_URL}/favicon.png`;

export function SEOHead({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  canonicalPath = "",
  ogImage = DEFAULT_OG_IMAGE,
}: SEOHeadProps) {
  const fullTitle = title ? `${title} | ${BASE_TITLE}` : `${BASE_TITLE} | Australian Standard Home Healthcare in Kerala`;
  const canonicalUrl = `${BASE_URL}${canonicalPath}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BASE_TITLE} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="en_IN" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
