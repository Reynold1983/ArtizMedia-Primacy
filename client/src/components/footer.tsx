import { Link } from "wouter";
import { Phone, Mail, MapPin, MessageCircle, Facebook, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICE_AREAS, PHONE_NUMBER, WHATSAPP_NUMBER, EMAIL, SERVICES } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";
import { PartnershipRibbon } from "@/components/partnership-section";

const NAV_ITEMS = [
  { href: "/", labelKey: "nav.home" },
  { href: "/services", labelKey: "nav.services" },
  { href: "/about", labelKey: "nav.about" },
  { href: "/immediate-care", labelKey: "nav.immediate.care" },
  { href: "/dignified-aging", labelKey: "nav.dignified.aging.planning" },
  { href: "/careers", labelKey: "nav.careers" },
  { href: "/overseas-family", labelKey: "nav.overseas" },
  { href: "/contact", labelKey: "nav.contact" },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-card border-t">
      <PartnershipRibbon />
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary">
                <span className="text-xl font-bold text-primary-foreground">P</span>
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold">Primacy</span>
                  <span className="text-xs text-muted-foreground">Group</span>
                </div>
                <p className="text-xs text-muted-foreground -mt-1">Australia | India</p>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              {t("footer.description")}
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" data-testid="link-facebook">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="link-linkedin">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="link-instagram">
                <Instagram className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footer.our.services")}</h3>
            <ul className="space-y-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`footer-service-${service.id}`}
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footer.quick.links")}</h3>
            <ul className="space-y-2">
              {NAV_ITEMS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-testid={`footer-${link.labelKey.split(".")[1]}`}
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/franchise"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-franchise"
                >
                  {t("nav.franchise")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t("footer.contact.us")}</h3>
            <div className="space-y-3">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="footer-phone"
              >
                <Phone className="h-4 w-4 text-primary" />
                {PHONE_NUMBER}
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="footer-whatsapp"
              >
                <MessageCircle className="h-4 w-4 text-primary" />
                {t("cta.whatsapp")}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="footer-email"
              >
                <Mail className="h-4 w-4 text-primary" />
                {EMAIL}
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>{t("footer.serving")} {SERVICE_AREAS.join(", ")}</span>
              </div>
            </div>

            <div className="mt-6">
              <Link href="/dignified-aging#assessment">
                <Button className="w-full" data-testid="footer-book-assessment">
                  {t("services.get.started")}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Primacy Group (Australia | India). {t("footer.copyright")}
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
