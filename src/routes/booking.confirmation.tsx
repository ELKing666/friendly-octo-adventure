import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { useLang } from "@/i18n/LanguageProvider";

export const Route = createFileRoute("/booking/confirmation")({
  head: () => ({
    meta: [
      { title: "Demande envoyée — Noon Coworking Space" },
      { name: "description", content: "Votre demande a bien été reçue. Notre équipe vous recontacte sous 24h." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ConfirmationPage,
});

function ConfirmationPage() {
  const { t } = useLang();
  return (
    <SiteLayout>
      <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
        <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="h-12 w-12" />
        </span>
        <h1 className="mt-8 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {t("booking.confirm.title")}
        </h1>
        <p className="mt-4 max-w-md text-lg text-muted-foreground">
          {t("booking.confirm.body")}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:brightness-105"
          >
            {t("booking.confirm.home")}
          </Link>
          <Link
            to="/booking"
            className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-muted"
          >
            {t("booking.confirm.another")}
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
