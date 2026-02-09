import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";
import { Globe } from "lucide-react";

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ml" : "en");
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="gap-1.5 font-medium"
      data-testid="button-language-toggle"
    >
      <Globe className="h-4 w-4" />
      <span>{language === "en" ? "മലയാളം" : "English"}</span>
    </Button>
  );
}
