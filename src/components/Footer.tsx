import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import logo from "@/assets/noon-logo.jpg";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-card ring-1 ring-border">
              <img src={logo} alt="Noon Coworking" className="h-full w-full object-cover" />
            </span>
            <span className="font-display text-xl font-semibold">Noon</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">{t("footer.tagline")}</p>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold">{t("footer.links")}</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/services" className="hover:text-foreground">{t("nav.services")}</Link></li>
            <li><Link to="/gallery" className="hover:text-foreground">{t("nav.gallery")}</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">{t("nav.blog")}</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">{t("nav.contact")}</Link></li>
            <li><a href="https://web.whatsapp.com/send?phone=213770745178" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">{t("nav.book")}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold">{t("footer.contact")}</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a href="https://maps.app.goo.gl/iN8D1qvGQUVMsexp7" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                Algiers, Chlef
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <a href="tel:+213770745178" className="hover:text-foreground">0770 74 51 78</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              <a href="mailto:nooncoworkingspace@gmail.com" className="hover:text-foreground">nooncoworkingspace@gmail.com</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold">{t("footer.follow")}</h4>
          <div className="mt-4 flex gap-3">
            <a
              href="https://www.facebook.com/profile.php?id=61561133504215"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-card ring-1 ring-border transition-colors hover:bg-primary hover:text-primary-foreground"
              aria-label="Facebook"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/nooncoworkingspace_/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-card ring-1 ring-border transition-colors hover:bg-primary hover:text-primary-foreground"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Noon Coworking Space — {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}
