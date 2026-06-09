import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { useLang } from "@/i18n/LanguageProvider";
import { SERVICES } from "@/lib/services-data";

export const Route = createFileRoute("/services/$slug")({
  beforeLoad: ({ params }) => {
    if (!SERVICES.some((s) => s.slug === params.slug)) {
      throw notFound();
    }
  },
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug} — Noon Coworking Space` },
      { name: "description", content: `Détails du service à Noon Coworking Space.` },
    ],
  }),
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-semibold">Service introuvable</h1>
        <Link to="/services" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> Retour aux services
        </Link>
      </div>
    </SiteLayout>
  ),
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { t } = useLang();
  const { slug } = Route.useParams();
  const service = SERVICES.find((s) => s.slug === slug)!;
  const Icon = service.icon;

  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-4 pt-16 pb-8 sm:px-6 lg:px-8 lg:pt-24">
        <Link
          to="/services"
          className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> {t("nav.services")}
        </Link>
        <span className="mt-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Icon className="h-8 w-8" />
        </span>
        <h1 className="mt-5 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
          {t(service.titleKey)}
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">{t(service.descKey)}</p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="https://web.whatsapp.com/send?phone=213770745178"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:shadow-lg hover:brightness-105"
          >
            {t("nav.book")} <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
          >
            {t("nav.contact")}
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-semibold">{t("home.services.title")}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.filter((s) => s.slug !== slug).map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{t(s.titleKey)}</h3>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-all group-hover:gap-2">
                {t("home.services.learn")} <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
