import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useLang } from "@/i18n/LanguageProvider";
import { LANGS, type Lang } from "@/i18n/translations";
import { SERVICES } from "@/lib/services-data";
import logo from "@/assets/noon-logo.jpg";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", key: "nav.home" },
  { to: "/services", key: "nav.services", dropdown: true },
  { to: "/gallery", key: "nav.gallery" },
  { to: "/blog", key: "nav.blog" },
  { to: "/contact", key: "nav.contact" },
] as const;

export function Header() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-card shadow-sm ring-1 ring-border">
            <img src={logo} alt="Noon Coworking" className="h-full w-full object-cover" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            Noon
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) =>
            "dropdown" in item && item.dropdown ? (
              <div key={item.to} className="relative group">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {t(item.key)}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-0 top-full z-50 min-w-[280px] pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                  <div className="rounded-2xl border border-border bg-card p-2 shadow-lg ring-1 ring-black/5">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        {...(s.slug === "domiciliation"
                          ? { to: "/domiciliation" as const }
                          : s.slug === "incubation"
                            ? { to: "/incubation" as const }
                            : { to: "/services" as const, hash: s.slug })}
                        className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                      >
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <s.icon className="h-4 w-4" />
                        </span>
                        <span className="font-medium">{t(s.titleKey)}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full px-4 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground"
                activeProps={{ className: "bg-secondary text-foreground" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {t(item.key)}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-full border border-border bg-card p-1 sm:flex">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code as Lang)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-semibold transition-colors",
                  lang === l.code
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/60 hover:text-foreground"
                )}
                aria-label={l.label}
              >
                {l.native}
              </button>
            ))}
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <button
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground/80 sm:hidden"
                aria-label="Change language"
              >
                <Globe className="h-4 w-4" />
                {lang.toUpperCase()}
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-36 p-1">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code as Lang)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium",
                    lang === l.code
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground/80 hover:bg-secondary"
                  )}
                >
                  <span>{l.label}</span>
                  <span className="text-xs opacity-70">{l.code.toUpperCase()}</span>
                </button>
              ))}
            </PopoverContent>
          </Popover>

          <a
            href="https://web.whatsapp.com/send?phone=213770745178"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:shadow-md hover:brightness-105 sm:inline-flex"
          >
            {t("nav.book")}
          </a>

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {navItems.map((item) =>
              "dropdown" in item && item.dropdown ? (
                <div key={item.to}>
                  <button
                    onClick={() => setServicesOpen((v) => !v)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-secondary"
                  >
                    <span>{t(item.key)}</span>
                    <ChevronDown
                      className={cn("h-4 w-4 transition-transform", servicesOpen && "rotate-180")}
                    />
                  </button>
                  {servicesOpen && (
                    <div className="ml-2 mt-1 flex flex-col gap-1 border-l border-border pl-3">
                      {SERVICES.map((s) => (
                        <Link
                          key={s.slug}
                          {...(s.slug === "domiciliation"
                            ? { to: "/domiciliation" as const }
                            : s.slug === "incubation"
                              ? { to: "/incubation" as const }
                              : { to: "/services" as const, hash: s.slug })}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-secondary"
                        >
                          <s.icon className="h-4 w-4 text-primary" />
                          {t(s.titleKey)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-secondary"
                  activeProps={{ className: "bg-secondary text-foreground" }}
                  activeOptions={{ exact: item.to === "/" }}
                >
                  {t(item.key)}
                </Link>
              )
            )}
            <a
              href="https://web.whatsapp.com/send?phone=213770745178"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-primary px-3 py-2.5 text-center text-sm font-semibold text-primary-foreground"
            >
              {t("nav.book")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
