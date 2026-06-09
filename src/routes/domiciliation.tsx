import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useLang } from "@/i18n/LanguageProvider";
import { SERVICES } from "@/lib/services-data";

export const Route = createFileRoute("/domiciliation")({
  head: () => ({
    meta: [
      { title: "Domiciliation — Adresse professionnelle | Noon Coworking" },
      {
        name: "description",
        content:
          "Obtenez une adresse professionnelle pour votre entreprise avec notre service de domiciliation. Accompagnement complet et démarches simplifiées.",
      },
      { property: "og:title", content: "Domiciliation — Noon Coworking" },
      {
        property: "og:description",
        content:
          "Une adresse professionnelle pour immatriculer votre entreprise, accompagnée par notre équipe.",
      },
    ],
  }),
  component: DomiciliationPage,
});

const PRICE_LABEL_KEYS: Record<string, string> = {
  "Contrat 6 mois": "domiciliation.price.6m",
  "Contrat 12 mois": "domiciliation.price.12m",
  "Frais de notaire": "domiciliation.price.notary",
};

function DomiciliationPage() {
  const { t } = useLang();
  const service = SERVICES.find((s) => s.slug === "domiciliation")!;
  const Icon = service.icon;

  const tx = (label: string, key?: string) => {
    if (!key) return label;
    const v = t(key);
    return v === key ? label : v;
  };

  const steps = [1, 2, 3, 4].map((i) => t(`domiciliation.step.${i}`));

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6 lg:px-8 lg:pt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          {t("domiciliation.eyebrow")}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          {t("domiciliation.title.l1")} <br className="hidden sm:block" />
          {t("domiciliation.title.l2")}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t(service.descKey)}</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              {t("domiciliation.how.title")}
            </h2>
            <p className="mt-3 text-muted-foreground">{t("domiciliation.how.subtitle")}</p>
            <ol className="mt-8 space-y-5">
              {steps.map((step, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-lg font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span className="pt-2 text-base text-foreground/85">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="font-display text-xl font-semibold">{t("domiciliation.formulas")}</h3>
            </div>
            <dl className="mt-6 divide-y divide-border/70">
              {service.variants[0].prices.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between py-3 text-sm">
                  <dt className="text-muted-foreground">
                    {tx(row.label, PRICE_LABEL_KEYS[row.label])}
                  </dt>
                  <dd className="font-display text-lg font-semibold text-foreground" dir="ltr">
                    {row.price}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              to="/contact"
              className="mt-6 inline-flex w-full items-center justify-center gap-1 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:shadow-md hover:brightness-105"
            >
              {t("domiciliation.cta")} →
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
