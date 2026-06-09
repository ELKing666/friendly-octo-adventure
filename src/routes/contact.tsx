import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { useLang } from "@/i18n/LanguageProvider";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Noon Coworking Space" },
      { name: "description", content: "Contactez Noon Coworking Space — adresse, téléphone, email et horaires." },
      { property: "og:title", content: "Contact — Noon Coworking Space" },
      { property: "og:description", content: "Toutes les informations pour nous contacter." },
      { property: "og:image", content: "/favicon.png" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useLang();

  const items = [
    { icon: MapPin, label: t("contact.address.label"), value: "Algiers, Chlef" },
    { icon: Phone, label: t("contact.phone.label"), value: "0770 74 51 78" },
    { icon: Mail, label: t("contact.email.label"), value: "nooncoworkingspace@gmail.com" },
    { icon: Clock, label: t("contact.hours.label"), value: t("contact.hours") },
  ];

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-4 pt-20 pb-16 text-center sm:px-6 lg:px-8 lg:pt-28">
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
          {t("contact.title")}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
          {t("contact.subtitle")}
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.label}
              className="group flex flex-col items-start gap-4 rounded-3xl border border-border bg-card p-6 transition-shadow hover:shadow-lg"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <it.icon className="h-5 w-5" />
              </span>
              <div className="w-full min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {it.label}
                </div>
                <div className="mt-1 break-words text-base font-medium text-foreground">{it.value}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="grid lg:grid-cols-5">
            <div className="relative col-span-1 h-80 lg:col-span-3 lg:h-[420px]">
              <iframe
                title="Noon Coworking Space — 587J+3R, Chlef"
                src="https://www.google.com/maps?q=587J%2B3R%20Chlef&output=embed"
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="col-span-1 flex flex-col justify-center gap-6 p-8 lg:col-span-2 lg:p-10">
              <h3 className="font-display text-2xl font-semibold tracking-tight">
                {t("contact.address.label")}
              </h3>
              <p className="text-muted-foreground">Algiers, Chlef</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=587J%2B3R+Chlef"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:brightness-105"
              >
                Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
