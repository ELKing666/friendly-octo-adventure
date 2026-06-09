import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { SiteLayout } from "@/components/SiteLayout";
import { useLang } from "@/i18n/LanguageProvider";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Réservation — Noon Coworking Space" },
      { name: "description", content: "Réservez votre place chez Noon Coworking Space — réponse sous 24h." },
      { property: "og:title", content: "Réservation — Noon Coworking Space" },
      { property: "og:description", content: "Formulaire de réservation pour visiter ou réserver un espace." },
      { property: "og:image", content: "/favicon.png" },
    ],
  }),
  component: BookingPage,
});

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  service: z.string().min(1).max(60),
  preferred_date: z.string().max(20).optional().or(z.literal("")),
  group_size: z.coerce.number().int().min(1).max(50).optional().or(z.nan()),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  event_type: z.string().trim().max(120).optional().or(z.literal("")),
  duration: z.coerce.number().min(1).max(72).optional().or(z.nan()),
});

function BookingPage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [service, setService] = useState("coworking");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? t("booking.error"));
      return;
    }
    setLoading(true);
    const v = parsed.data;

    // Append service-specific details into the message field
    const extras: string[] = [];
    if (v.service === "domiciliation" && v.company) {
      extras.push(`${t("booking.company")}: ${v.company}`);
    }
    if (v.service === "events") {
      if (v.event_type) extras.push(`${t("booking.eventType")}: ${v.event_type}`);
      if (Number.isFinite(v.duration as number)) {
        extras.push(`${t("booking.duration")}: ${v.duration}`);
      }
    }
    const finalMessage = [v.message || "", ...extras].filter(Boolean).join("\n");

    const { error } = await supabase.from("bookings").insert({
      name: v.name,
      email: v.email || "noreply@noon.dz",
      phone: v.phone || null,
      service: v.service,
      preferred_date: v.preferred_date || null,
      group_size: Number.isFinite(v.group_size as number) ? (v.group_size as number) : null,
      message: finalMessage || null,
    });
    setLoading(false);
    if (error) {
      toast.error(t("booking.error"));
      return;
    }
    navigate({ to: "/booking/confirmation" });
  }

  const services = [
    { value: "coworking", label: t("services.coworking.title") },
    { value: "private", label: t("services.private.title") },
    { value: "domiciliation", label: t("services.domiciliation.title") },
    { value: "events", label: t("services.events.title") },
  ];

  const showGroupSize = service === "coworking" || service === "private" || service === "events";
  const showCompany = service === "domiciliation";
  const showEventFields = service === "events";

  return (
    <SiteLayout>
      <section className="mx-auto max-w-3xl px-4 pt-16 pb-12 text-center sm:px-6 lg:px-8 lg:pt-24">
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">{t("booking.title")}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{t("booking.subtitle")}</p>
      </section>

      <section className="mx-auto max-w-2xl px-4 pb-24 sm:px-6 lg:px-8">
        <form
          onSubmit={onSubmit}
          className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">{t("booking.name")} *</Label>
              <Input id="name" name="name" required maxLength={100} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">{t("booking.phone")}</Label>
              <Input id="phone" name="phone" type="tel" maxLength={40} />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="service">{t("booking.service")} *</Label>
              <select
                id="service"
                name="service"
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {services.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            {showCompany && (
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="company">{t("booking.company")} *</Label>
                <Input id="company" name="company" required maxLength={120} />
              </div>
            )}

            {showEventFields && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="event_type">{t("booking.eventType")} *</Label>
                  <Input
                    id="event_type"
                    name="event_type"
                    required
                    maxLength={120}
                    placeholder={t("booking.eventType.placeholder")}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">{t("booking.duration")} *</Label>
                  <Input id="duration" name="duration" type="number" min={1} max={72} required />
                </div>
              </>
            )}

            <div className="space-y-2">
              <Label htmlFor="preferred_date">{t("booking.date")}</Label>
              <Input id="preferred_date" name="preferred_date" type="date" />
            </div>
            {showGroupSize && (
              <div className="space-y-2">
                <Label htmlFor="group_size">{t("booking.size")}</Label>
                <Input id="group_size" name="group_size" type="number" min={1} max={50} />
              </div>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">{t("booking.message")}</Label>
            <Textarea id="message" name="message" maxLength={1000} rows={4} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">{t("booking.email")} (optional)</Label>
            <Input id="email" name="email" type="email" maxLength={255} />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:brightness-105 disabled:opacity-60"
          >
            {loading ? t("booking.sending") : t("booking.submit")}
          </button>
        </form>
      </section>
    </SiteLayout>
  );
}
