import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalPath?: string;
  ogImage?: string;
}

const BASE_TITLE = "Primacy In-Home Care";
const DEFAULT_DESCRIPTION = "Primacy In-Home Care brings 15+ years of Australian healthcare expertise to Kerala. Government licensed, ISO certified home nursing, palliative care, rehabilitation & elderly care services. 24/7 support for NRI families.";
const DEFAULT_KEYWORDS = "home care Kerala, in-home nursing Kottayam, elderly care Ernakulam, palliative care India, Australian standard healthcare, NRI family care, geriatric nursing Kerala, home nursing services";

export function SEOHead({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  canonicalPath = "",
  ogImage,
}: SEOHeadProps) {
  const fullTitle = title ? `${title} | ${BASE_TITLE}` : `${BASE_TITLE} | Australian Standard Home Healthcare in Kerala`;
  const canonicalUrl = `https://primacyinhomecare.com${canonicalPath}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonicalUrl} />
      
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
