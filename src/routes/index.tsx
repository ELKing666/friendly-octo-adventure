import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone, Quote, Sparkles, Star, Target, Users, X } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { useLang } from "@/i18n/LanguageProvider";
import { SERVICES } from "@/lib/services-data";

import heroImg from "@/assets/home-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Noon Coworking Space — Work better, here in Chlef" },
      {
        name: "description",
        content:
          "A flexible workspace in Chlef for students, freelancers and entrepreneurs. Coworking, private offices, meeting rooms, photo & video studio, business address and events.",
      },
      { property: "og:title", content: "Noon Coworking Space — Chlef" },
      {
        property: "og:description",
        content: "A calm, professional environment to focus, work and grow in the heart of Chlef.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/favicon.png" },
      { name: "twitter:image", content: "/favicon.png" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { t } = useLang();

  const services = SERVICES;

  const benefits = [
    { k: "b1", Icon: Target },
    { k: "b2", Icon: Users },
    { k: "b3", Icon: Sparkles },
  ] as const;
  const faqs = ["q1", "q2", "q3", "q4", "q5", "q6", "q7"] as const;
  const testimonials = ["t1", "t2", "t3", "t4", "t5", "t6"] as const;

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImg})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:py-32 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/30 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {t("home.hero.tag")}
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.7),0_1px_3px_rgba(0,0,0,0.6)] sm:text-6xl lg:text-7xl">
            {t("home.hero.title")}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.7)] sm:mt-6 sm:text-lg">{t("home.hero.subtitle")}</p>
          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="https://web.whatsapp.com/send?phone=213770745178"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:shadow-lg hover:brightness-105"
            >
              {t("home.hero.cta")} <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              {t("home.hero.secondary")}
            </Link>
          </div>

        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 sm:pb-12 sm:pt-16 lg:px-8">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {t("home.benefits.tag")}
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {t("home.benefits.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{t("home.benefits.subtitle")}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {benefits.map(({ k, Icon }, i) => (
            <div
              key={k}
              className="group rounded-2xl border border-border bg-card p-6 animate-fade-in transition-all hover:-translate-y-1 hover:shadow-lg"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{t(`home.benefits.${k}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`home.benefits.${k}.desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem -> Solution */}
      <section className="relative overflow-hidden bg-secondary/40 py-16 sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-stretch gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-8 lg:px-8">
          {/* Problem */}
          <div className="relative rounded-3xl border border-destructive/20 bg-background/70 p-6 shadow-sm backdrop-blur sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-destructive/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-destructive">
              <X className="h-3.5 w-3.5" />
              {t("home.problem.tag") !== "home.problem.tag" ? t("home.problem.tag") : "Before"}
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold tracking-tight sm:text-3xl">
              {t("home.problem.title")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">{t("home.problem.body")}</p>
          </div>

          {/* Arrow connector */}
          <div className="flex items-center justify-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-8 ring-secondary/40 lg:rotate-0 rotate-90">
              <ArrowRight className="h-5 w-5" />
            </span>
          </div>

          {/* Solution */}
          <div className="relative rounded-3xl border border-primary/30 bg-card p-6 shadow-md ring-1 ring-primary/10 sm:p-8">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "#7d824b", backgroundColor: "rgba(125, 130, 75, 0.12)" }}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t("home.solution.tag") !== "home.solution.tag" ? t("home.solution.tag") : "With Noon"}
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold tracking-tight sm:text-3xl">
              {t("home.solution.title")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">{t("home.solution.body")}</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                {t("home.services.title")}
              </h2>
              <p className="mt-3 text-muted-foreground">{t("home.services.subtitle")}</p>
            </div>
            <Link to="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              {t("home.services.cta")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.slug}
                className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">{t(s.titleKey)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(s.descKey)}</p>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-all hover:gap-2 hover:underline"
                >
                  {t("home.services.learn")} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Testimonials */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {t("home.testimonials.tag")}
              </span>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                {t("home.testimonials.title")}
              </h2>
              <p className="mt-3 text-muted-foreground">{t("home.testimonials.subtitle")}</p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Star className="h-6 w-6 fill-current" />
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-2xl font-semibold leading-none">4.9</span>
                  <span className="text-sm text-muted-foreground">/ 5</span>
                </div>
              </div>
            </div>
          </div>

          <div className="-mx-4 mt-10 overflow-x-auto pb-4 [scrollbar-width:thin] sm:mx-0">
            <div className="flex snap-x snap-mandatory gap-5 px-4 sm:px-0">
              {testimonials.map((tk) => {
                const name = t(`home.testimonials.${tk}.name`);
                const initial = name.trim().charAt(0);
                return (
                  <figure
                    key={tk}
                    className="group relative flex w-[85%] shrink-0 snap-start flex-col rounded-3xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg sm:w-[400px]"
                  >
                    <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/20" aria-hidden />
                    <div className="flex items-center gap-1 text-primary">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <blockquote className="mt-4 text-base leading-relaxed text-foreground/90">
                      “{t(`home.testimonials.${tk}.text`)}”
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 font-display text-lg font-semibold text-primary">
                        {initial}
                      </span>
                      <span className="flex flex-col">
                        <span className="font-display text-sm font-semibold">{name}</span>
                        <span className="text-xs text-muted-foreground">{t(`home.testimonials.${tk}.role`)}</span>
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary/40 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {t("home.faq.title")}
          </h2>
          <p className="mt-3 text-muted-foreground">{t("home.faq.subtitle")}</p>
          <div className="mt-10 space-y-3">
            {faqs.map((q) => (
              <details
                key={q}
                className="group rounded-2xl border border-border bg-card p-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-3 font-display text-base font-semibold">
                  <span>{t(`home.faq.${q}`)}</span>
                  <span className="ml-2 text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {t(`home.faq.${q.replace("q", "a")}`)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-8 text-primary-foreground sm:p-12 lg:p-16">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {t("home.cta.title")}
            </h2>
            <p className="mt-3 text-base opacity-90 sm:mt-4 sm:text-lg">{t("home.cta.body")}</p>
            <a
              href="https://web.whatsapp.com/send?phone=213770745178"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-card px-6 py-3.5 text-sm font-semibold text-foreground shadow-lg hover:brightness-105"
            >
              {t("home.cta.button")} <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Contact info */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary/30 via-background to-secondary/40 py-16 sm:py-24">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {t("contact.title")}
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {t("contact.subtitle")}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-5">
            {/* Map */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=587J%2B3R+Chlef"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition hover:shadow-xl lg:col-span-3"
            >
              <iframe
                title="Noon Coworking Space — 587J+3R, Chlef"
                src="https://maps.google.com/maps?q=587J%2B3R%20Chlef&z=16&output=embed"
                className="pointer-events-none h-full min-h-[280px] w-full sm:min-h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </a>

            {/* Info cards */}
            <div className="grid gap-4 lg:col-span-2">
              {[
                {
                  Icon: Phone,
                  label: t("contact.phone.label"),
                  value: "0770 74 51 78",
                  href: "tel:+213770745178",
                },
                {
                  Icon: Mail,
                  label: t("contact.email.label"),
                  value: "nooncoworkingspace@gmail.com",
                  href: "mailto:nooncoworkingspace@gmail.com",
                },
                {
                  Icon: Clock,
                  label: t("contact.hours.label"),
                  value: t("contact.hours"),
                  href: undefined,
                },
              ].map(({ Icon, label, value, href }) => {
                const Inner = (
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {label}
                      </p>
                      <p className="mt-1 break-words font-display text-base font-semibold text-foreground">
                        {value}
                      </p>
                    </div>
                  </div>
                );
                const className =
                  "group rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg";
                return href ? (
                  <a key={label} href={href} className={className}>
                    {Inner}
                  </a>
                ) : (
                  <div key={label} className={className}>
                    {Inner}
                  </div>
                );
              })}

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition hover:brightness-105"
              >
                {t("contact.send")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
