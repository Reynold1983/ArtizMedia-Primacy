import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { PHONE_NUMBER, WHATSAPP_NUMBER, SERVICES } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", labelKey: "nav.home" },
  { href: "/about", labelKey: "nav.about" },
  { href: "/immediate-care", labelKey: "nav.immediate.care" },
  { href: "/dignified-aging", labelKey: "nav.dignified.aging.planning" },
  { href: "/overseas-family", labelKey: "nav.overseas" },
  { href: "/contact", labelKey: "nav.contact" },
];

const SERVICE_KEYS: Record<string, string> = {
  "in-home-care": "service.inhome",
  "nursing-care": "service.nursing",
  "palliative-care": "service.palliative",
  "rehabilitation": "service.rehab",
  "overseas-family": "service.overseas",
};

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const { t, language } = useLanguage();

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
  };

  const handleCall = () => {
    window.location.href = `tel:${PHONE_NUMBER.replace(/\s/g, "")}`;
  };

  const handleNavigation = (href: string) => {
    setLocation(href);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary">
              <span className="text-xl font-bold text-primary-foreground">P</span>
            </div>
            <div className="hidden sm:block">
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-bold text-foreground">Primacy</span>
                <span className="text-xs text-muted-foreground">Group</span>
              </div>
              <p className="text-xs text-muted-foreground -mt-1">Australia | India</p>
            </div>
          </Link>

          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <button
                  onClick={() => handleNavigation("/")}
                  className={cn(
                    "group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover-elevate focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                    location === "/" && "bg-accent text-accent-foreground"
                  )}
                  data-testid="nav-home"
                >
                  {t("nav.home")}
                </button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger data-testid="nav-services-trigger">{t("nav.services")}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[500px] gap-2 p-4 md:grid-cols-2">
                    {SERVICES.map((service) => (
                      <li key={service.id}>
                        <button
                          onClick={() => handleNavigation(`/services#${service.id}`)}
                          className="block w-full text-left select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover-elevate"
                          data-testid={`nav-service-${service.id}`}
                        >
                          <div className="text-sm font-medium leading-none">
                            {t(SERVICE_KEYS[service.id] || service.title)}
                          </div>
                          <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                            {service.shortDesc}
                          </p>
                        </button>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {NAV_ITEMS.filter(l => l.href !== "/").map((link) => (
                <NavigationMenuItem key={link.href}>
                  <button
                    onClick={() => handleNavigation(link.href)}
                    className={cn(
                      "group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover-elevate focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                      location === link.href && "bg-accent text-accent-foreground"
                    )}
                    data-testid={`nav-${link.labelKey.split(".")[1]}`}
                  >
                    {t(link.labelKey)}
                  </button>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-2">
            <Link href="/dignified-aging#assessment" className="hidden md:block">
              <Button size="sm" className="gap-1" data-testid="button-free-assessment">
                {t("services.get.started")}
                <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
            
            <LanguageToggle />
            
            <div className="hidden xl:flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCall}
                className="gap-2"
                data-testid="button-call"
              >
                <Phone className="h-4 w-4" />
                <span>{PHONE_NUMBER}</span>
              </Button>
            </div>

            <ThemeToggle />

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-background">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            <button
              onClick={() => handleNavigation("/")}
              className={cn(
                "block w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors hover-elevate",
                location === "/" && "bg-accent text-accent-foreground"
              )}
              data-testid="mobile-nav-home"
            >
              {t("nav.home")}
            </button>
            <button
              onClick={() => handleNavigation("/services")}
              className={cn(
                "block w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors hover-elevate",
                location === "/services" && "bg-accent text-accent-foreground"
              )}
              data-testid="mobile-nav-services"
            >
              {t("nav.services")}
            </button>
            {NAV_ITEMS.filter(l => l.href !== "/").map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavigation(link.href)}
                className={cn(
                  "block w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors hover-elevate",
                  location === link.href && "bg-accent text-accent-foreground"
                )}
                data-testid={`mobile-nav-${link.labelKey.split(".")[1]}`}
              >
                {t(link.labelKey)}
              </button>
            ))}
            <div className="mt-4 pt-4 border-t space-y-3">
              <div className="flex items-center justify-between px-4 py-2">
                <span className="text-sm font-medium text-muted-foreground">{language === "en" ? "Language" : "ഭാഷ"}</span>
                <LanguageToggle />
              </div>
              <Link href="/dignified-aging#assessment">
                <Button className="w-full gap-2 mb-3" data-testid="mobile-free-assessment">
                  {t("cta.assessment")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleCall} className="flex-1 gap-2">
                  <Phone className="h-4 w-4" />
                  {t("cta.call")}
                </Button>
                <Button variant="default" size="sm" onClick={handleWhatsApp} className="flex-1 gap-2">
                  <MessageCircle className="h-4 w-4" />
                  {t("cta.whatsapp")}
                </Button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
