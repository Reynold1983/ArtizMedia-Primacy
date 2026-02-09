import { createContext, useContext, useState, useCallback } from "react";

type Language = "en" | "ml";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.packages": "Packages",
    "nav.immediate.care": "Immediate Care & SIL",
    "nav.dignified.aging": "Dignified Aging",
    "nav.dignified.aging.planning": "Dignified Aging & Care Planning",
    "nav.careers": "Careers",
    "nav.overseas": "Overseas Family",
    "nav.contact": "Contact",
    "nav.assessment": "Assessment",
    "nav.franchise": "Franchise",
    "hero.tagline": "Australian Standard Healthcare in Kerala",
    "hero.title.main": "Quality Care,",
    "hero.title.highlight": "Right at Home",
    "hero.subtitle": "Experience 15+ years of Australian healthcare expertise, now available in Kerala. Government licensed, professional care for your loved ones.",
    "cta.assessment": "Book Free Assessment",
    "cta.whatsapp": "WhatsApp Us",
    "cta.call": "Call Now",
    "cta.get.started": "Begin Their Golden Era Today",
    "cta.subtitle": "Book a free 65+ assessment and discover how we can help your parents age with dignity, comfort, and professional care at home.",
    "footer.copyright": "All rights reserved.",
    "footer.description": "Australian standard in-home healthcare services in Kerala. 15+ years of experience bringing quality care to your doorstep.",
    "footer.quick.links": "Quick Links",
    "footer.our.services": "Our Services",
    "footer.contact.us": "Contact Us",
    "footer.serving": "Serving:",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
    "language.toggle": "മലയാളം",
    "support.247": "24/7 Support Available",
    "trust.licensed": "Government Licensed",
    "trust.licensed.desc": "Govt. Approved",
    "trust.australian": "Australian Standards",
    "trust.australian.desc": "Clinical Governance",
    "trust.years": "15+ Years",
    "trust.years.desc": "Experience",
    "trust.families": "500+ Families",
    "trust.families.desc": "Trusted Care",
    "service.inhome": "In-Home Care",
    "service.nursing": "Nursing Care",
    "service.palliative": "Palliative Care",
    "service.rehab": "Rehabilitation",
    "service.overseas": "Overseas Family Care",
  },
  ml: {
    "nav.home": "ഹോം",
    "nav.services": "സേവനങ്ങൾ",
    "nav.about": "ഞങ്ങളെക്കുറിച്ച്",
    "nav.packages": "പാക്കേജുകൾ",
    "nav.immediate.care": "അടിയന്തര പരിചരണം & SIL",
    "nav.dignified.aging": "അന്തസ്സുള്ള വാർദ്ധക്യം",
    "nav.dignified.aging.planning": "അന്തസ്സുള്ള വാർദ്ധക്യം & കെയർ പ്ലാനിംഗ്",
    "nav.careers": "കരിയർ",
    "nav.overseas": "വിദേശ കുടുംബം",
    "nav.contact": "ബന്ധപ്പെടുക",
    "nav.assessment": "വിലയിരുത്തൽ",
    "nav.franchise": "ഫ്രാഞ്ചൈസി",
    "hero.tagline": "കേരളത്തിൽ ഓസ്‌ട്രേലിയൻ നിലവാരമുള്ള ആരോഗ്യ സേവനം",
    "hero.title.main": "ഗുണനിലവാരമുള്ള പരിചരണം,",
    "hero.title.highlight": "നിങ്ങളുടെ വീട്ടിൽ",
    "hero.subtitle": "15+ വർഷത്തെ ഓസ്‌ട്രേലിയൻ ആരോഗ്യ പരിചയം, ഇപ്പോൾ കേരളത്തിൽ ലഭ്യമാണ്. നിങ്ങളുടെ പ്രിയപ്പെട്ടവർക്ക് സർക്കാർ ലൈസൻസ്, പ്രൊഫഷണൽ പരിചരണം.",
    "cta.assessment": "സൗജന്യ വിലയിരുത്തൽ ബുക്ക് ചെയ്യുക",
    "cta.whatsapp": "വാട്സ്ആപ്പ്",
    "cta.call": "ഇപ്പോൾ വിളിക്കുക",
    "cta.get.started": "ഇന്ന് അവരുടെ സുവർണ്ണ കാലം ആരംഭിക്കുക",
    "cta.subtitle": "സൗജന്യ 65+ വിലയിരുത്തൽ ബുക്ക് ചെയ്യുക, നിങ്ങളുടെ മാതാപിതാക്കളെ അന്തസ്സോടെ പരിചരിക്കാൻ ഞങ്ങൾ എങ്ങനെ സഹായിക്കുമെന്ന് അറിയുക.",
    "footer.copyright": "എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.",
    "footer.description": "കേരളത്തിൽ ഓസ്‌ട്രേലിയൻ നിലവാരമുള്ള ഇൻ-ഹോം ആരോഗ്യ സേവനങ്ങൾ. 15+ വർഷത്തെ അനുഭവപരിചയം.",
    "footer.quick.links": "ദ്രുത ലിങ്കുകൾ",
    "footer.our.services": "ഞങ്ങളുടെ സേവനങ്ങൾ",
    "footer.contact.us": "ഞങ്ങളെ ബന്ധപ്പെടുക",
    "footer.serving": "സേവന മേഖല:",
    "footer.privacy": "സ്വകാര്യതാ നയം",
    "footer.terms": "സേവന നിബന്ധനകൾ",
    "language.toggle": "English",
    "support.247": "24/7 പിന്തുണ ലഭ്യമാണ്",
    "trust.licensed": "സർക്കാർ ലൈസൻസ്",
    "trust.licensed.desc": "സർക്കാർ അംഗീകൃതം",
    "trust.australian": "ഓസ്‌ട്രേലിയൻ മാനദണ്ഡം",
    "trust.australian.desc": "ക്ലിനിക്കൽ ഗവേണൻസ്",
    "trust.years": "15+ വർഷം",
    "trust.years.desc": "അനുഭവപരിചയം",
    "trust.families": "500+ കുടുംബങ്ങൾ",
    "trust.families.desc": "വിശ്വസ്ത പരിചരണം",
    "service.inhome": "ഇൻ-ഹോം കെയർ",
    "service.nursing": "നഴ്സിംഗ് കെയർ",
    "service.palliative": "പാലിയേറ്റീവ് കെയർ",
    "service.rehab": "പുനരധിവാസം",
    "service.overseas": "വിദേശ കുടുംബ കെയർ",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("primacy-language") as Language) || "en";
    }
    return "en";
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("primacy-language", lang);
    }
  }, []);

  const t = useCallback(
    (key: string): string => {
      return translations[language][key] || translations.en[key] || key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
