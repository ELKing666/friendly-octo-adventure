import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useLang } from "@/i18n/LanguageProvider";
import { SERVICES } from "@/lib/services-data";

export const Route = createFileRoute("/incubation")({
  head: () => ({
    meta: [
      { title: "Incubation & Formation | Noon Coworking" },
      {
        name: "description",
        content:
          "Programmes d'incubation et formations professionnelles dans un espace dédié, équipé pour vos séminaires, ateliers et workshops.",
      },
      { property: "og:title", content: "Incubation & Formation — Noon Coworking" },
      {
        property: "og:description",
        content: "Espace et accompagnement pour vos formations, séminaires et programmes d'incubation.",
      },
    ],
  }),
  component: IncubationPage,
});

const PRICE_LABEL_KEYS: Record<string, string> = {
  "Demi-journée": "spaces.price.halfday",
  "Journée": "spaces.price.day",
};

const VARIANT_NAME_KEYS: Record<string, string> = {
  "Tarif semaine": "incubation.variant.weekday",
  "Tarif week-end": "incubation.variant.weekend",
};

function IncubationPage() {
  const { t } = useLang();
  const service = SERVICES.find((s) => s.slug === "incubation")!;
  const Icon = service.icon;

  const tx = (label: string, mapKey?: string) => {
    const key = mapKey ?? label;
    const v = t(key);
    return v === key ? label : v;
  };

  const pillars = [1, 2, 3].map((n) => ({
    n: `0${n}`,
    title: t(`incubation.pillar.${n}.title`),
    desc: t(`incubation.pillar.${n}.desc`),
  }));

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          {t("incubation.eyebrow")}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          {t("incubation.title.l1")} <br className="hidden sm:block" />
          {t("incubation.title.l2")}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t(service.descKey)}</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.n} className="rounded-3xl border border-border bg-card p-7">
              <p className="font-display text-3xl font-semibold text-primary">{p.n}</p>
              <h3 className="mt-4 font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 rounded-3xl border border-border bg-card p-8 md:grid-cols-2 md:gap-16 md:p-12">
          <div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-display text-3xl font-semibold sm:text-4xl">
              {t("incubation.pricing.title")}
            </h2>
            <p className="mt-3 text-sm font-semibold text-primary">
              {tx(service.tagline, "incubation.tagline")}
            </p>
            <a
              href="https://web.whatsapp.com/send?phone=213770745178"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:shadow-md hover:brightness-105"
            >
              {t("incubation.cta")} →
            </a>
          </div>
          <div className="space-y-5">
            {service.variants.map((group, gi) => (
              <div key={gi}>
                {group.name && (
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    {tx(group.name, VARIANT_NAME_KEYS[group.name])}
                  </p>
                )}
                <dl className="divide-y divide-border/70">
                  {group.prices.map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between py-2.5 text-sm">
                      <dt className="text-muted-foreground">
                        {tx(row.label, PRICE_LABEL_KEYS[row.label])}
                      </dt>
                      <dd className="font-display text-lg font-semibold text-foreground" dir="ltr">
                        {row.price}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
