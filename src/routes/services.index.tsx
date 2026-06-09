import { useEffect } from "react";
import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { SERVICES, AMENITIES } from "@/lib/services-data";
import { useLang } from "@/i18n/LanguageProvider";
import sharedSpacesImg from "@/assets/shared-spaces.jpg";
import smallMeetingImg from "@/assets/small-meeting-room.jpg";
import mediumTrainingImg from "@/assets/medium-training-room.jpg";
import shootingImg from "@/assets/shooting-space.jpg";
import privateRoomAsset from "@/assets/private-room.png.asset.json";

const SERVICE_IMAGES: Partial<Record<string, string>> = {};

const VARIANT_IMAGES: Partial<Record<string, string>> = {
  "Shared Workspace": sharedSpacesImg,
  "Private Room": privateRoomAsset.url,
  "Small Meeting Room": smallMeetingImg,
  "Medium Training Room": mediumTrainingImg,
  "Full Setup": shootingImg,
};

// Maps every English-source string on this page to an i18n key.
const I18N_KEYS: Record<string, string> = {
  // Hero
  "Our Spaces": "services.hero.eyebrow",
  "Spaces built": "services.hero.title.l1",
  "for every way you work": "services.hero.title.l2",
  "From a quiet desk to a full conference room or a lit studio — choose the setup that fits your day, your team, and your budget.":
    "services.hero.subtitle",
  // Generic
  "Best for:": "services.bestFor",
  "Book this space": "services.cta.book",
  "Membership Perks": "services.perks.eyebrow",
  "Everything you need to work better": "services.perks.title",
  // Coworking
  "Focused, flexible work in a community setting — pick the setup that fits your day.": "spaces.cowork.intro",
  "Open-plan • Private rooms • Premium suite": "spaces.cowork.tagline",
  "Fiber Wi-Fi": "spaces.cowork.tag.wifi",
  "Ergonomic seating": "spaces.cowork.tag.ergo",
  "Natural light": "spaces.cowork.tag.light",
  "Shared Workspace": "spaces.cowork.shared.name",
  "Focused, flexible work in a community setting": "spaces.cowork.shared.bestFor",
  "A calm open-plan area flooded with natural light and ergonomic seating. Ideal for those who thrive in a professional, social atmosphere.":
    "spaces.cowork.shared.desc",
  "Private Room": "spaces.cowork.private.name",
  "Deep focus and small consultations (up to 2 people)": "spaces.cowork.private.bestFor",
  "Your own all-in-one executive suite. Standing desk, storage, air conditioning, and a comfortable sofa for breaks.":
    "spaces.cowork.private.desc",
  "Premium Private Suite": "spaces.cowork.premium.name",
  "Content creators and small teams (up to 6 people)": "spaces.cowork.premium.bestFor",
  "An elevated, high-end private environment with extra services. Perfect for high-stakes meetings or collaborative team sprints.":
    "spaces.cowork.premium.desc",
  // Meeting
  "Meetings & Training Rooms": "services.meeting.section",
  "Three rooms scaling from intimate meetings to large seminars.": "services.meeting.intro",
  "10 to 50 people • HD screens • Pro layout": "services.meeting.tagline",
  "HD screen": "services.meeting.tag.screen",
  "High-speed Wi-Fi": "services.meeting.tag.wifi",
  "Flexible layout": "services.meeting.tag.layout",
  "Small Meeting Room": "services.meeting.small.name",
  "Up to 10 people": "services.meeting.small.capacity",
  "High-definition screen, high-speed Wi-Fi, and a professional layout for presentations.": "services.meeting.small.desc",
  "Presentation layout": "services.meeting.feat.presentation",
  "Medium Training Room": "services.meeting.medium.name",
  "Up to 25 people": "services.meeting.medium.capacity",
  "A versatile space with a flexible layout designed for workshops, seminars, and group training.":
    "services.meeting.medium.desc",
  "Workshops": "services.meeting.feat.workshops",
  "Seminars": "services.meeting.feat.seminars",
  "Large Conference Room": "services.meeting.large.name",
  "Up to 50 people": "services.meeting.large.capacity",
  "Our largest venue for seminars and large-scale gatherings. Fully customizable to your event needs.":
    "services.meeting.large.desc",
  "Fully customizable": "services.meeting.feat.customizable",
  "Large gatherings": "services.meeting.feat.gatherings",
  // Shooting
  "Photo & Video Shooting Space": "services.shooting.section",
  "A professional, well-lit studio designed for high-quality content creation. We provide curated decor and essential shooting materials.":
    "services.shooting.intro",
  "Studio • Pro lighting • Curated decor": "services.shooting.tagline",
  "Pro lighting": "services.shooting.tag.lighting",
  "Curated decor": "services.shooting.tag.decor",
  "Equipment available": "services.shooting.tag.equipment",
  "Basic": "services.shooting.basic.name",
  "Space only — bring your own gear.": "services.shooting.basic.desc",
  "Full Setup": "services.shooting.full.name",
  "Includes professional equipment, ready to shoot.": "services.shooting.full.desc",
  // Events
  "Event Organization & Hosting": "services.events.section",
  "More than just a room — end-to-end support to plan, organize, and execute your workshops or corporate events smoothly.":
    "services.events.intro",
  "Modular space • Turnkey organization": "services.events.tagline",
  "Turnkey": "services.events.tag.turnkey",
  "Custom quote": "services.events.tag.quote",
  "Get a Custom Quote": "services.events.cta",
  // Price labels
  Hourly: "spaces.price.hourly",
  Daily: "spaces.price.daily",
  Monthly: "spaces.price.monthly",
  "Half Day": "spaces.price.halfday",
  "Full Day": "spaces.price.fullday",
  Hour: "spaces.price.hour",
  Day: "spaces.price.day",
  // Amenities
  "High-Speed Internet": "services.amenity.internet.title",
  "Reliable fiber-optic connection.": "services.amenity.internet.desc",
  "Lounge & Kitchenette": "services.amenity.lounge.title",
  "Grab a coffee or network in our relaxation zones.": "services.amenity.lounge.desc",
  "Printing & Tools": "services.amenity.printing.title",
  "On-site printing and professional presentation equipment.": "services.amenity.printing.desc",
  "Secure Storage": "services.amenity.storage.title",
  "Dedicated lockers for your belongings.": "services.amenity.storage.desc",
  "On-site Parking": "services.amenity.parking.title",
  "Hassle-free arrival for you and your guests.": "services.amenity.parking.desc",
};

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services — Noon Coworking Space" },
      { name: "description", content: "Shared spaces, private rooms, meeting & training rooms, photo/video studio and event hosting at Noon Coworking Space." },
      { property: "og:title", content: "Services — Noon Coworking Space" },
      { property: "og:description", content: "All the spaces and services offered at Noon Coworking Space." },
      { property: "og:image", content: "/favicon.png" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const location = useLocation();
  const { t } = useLang();

  // Translate by English source label; fall back to the source if no key exists.
  const tx = (label?: string | null) => {
    if (!label) return label ?? "";
    const key = I18N_KEYS[label];
    if (!key) return label;
    const value = t(key);
    return value === key ? label : value;
  };

  useEffect(() => {
    const hash = location.hash?.replace(/^#/, "");
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    const id = window.setTimeout(() => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
    return () => window.clearTimeout(id);
  }, [location.hash]);

  const sections = SERVICES.filter((s) => !s.standalone);

  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6 lg:px-8 lg:pt-24">
        <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          {tx("Spaces built")} <br className="hidden sm:block" />
          {tx("for every way you work")}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {tx("From a quiet desk to a full conference room or a lit studio — choose the setup that fits your day, your team, and your budget.")}
        </p>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        {sections.map((s) => {
          const sectionImg = SERVICE_IMAGES[s.slug];
          const hasVariants = s.variants.length > 0;
          return (
            <section
              key={s.slug}
              id={s.slug}
              className="scroll-mt-24 border-t border-border/60 py-14 first:border-t-0 first:pt-6 md:py-20"
            >
              <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      {tx(s.tagline)}
                    </p>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                    {tx(s.sectionTitle)}
                  </h2>
                  {s.sectionIntro && (
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                      {tx(s.sectionIntro)}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground/80"
                    >
                      {tx(tag)}
                    </span>
                  ))}
                </div>
              </header>

              {sectionImg && (
                <div className="mt-10 aspect-[21/9] overflow-hidden rounded-3xl border border-border">
                  <img
                    src={sectionImg}
                    alt={tx(s.sectionTitle)}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}

              {hasVariants && (
                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-6">
                  {s.variants.map((v) => {
                    const vImg = VARIANT_IMAGES[v.name];
                    return (
                      <article
                        key={v.name}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                      >
                        {vImg ? (
                          <div className="aspect-[16/10] overflow-hidden">
                            <img
                              src={vImg}
                              alt={tx(v.name)}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              loading="lazy"
                            />
                          </div>
                        ) : (
                          <div className="relative h-2 w-full bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />
                        )}
                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-display text-xl font-semibold tracking-tight">
                              {tx(v.name)}
                            </h3>
                            {v.capacity && (
                              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                                {tx(v.capacity)}
                              </span>
                            )}
                          </div>
                          {v.bestFor && (
                            <p className="mt-1.5 text-sm font-medium text-foreground/70">
                              {tx("Best for:")} {tx(v.bestFor)}
                            </p>
                          )}
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {tx(v.description)}
                          </p>
                          {v.features && v.features.length > 0 && (
                            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-foreground/70">
                              {v.features.map((f) => (
                                <li key={f} className="before:mr-1.5 before:text-primary before:content-['•']">
                                  {tx(f)}
                                </li>
                              ))}
                            </ul>
                          )}
                          <dl className="mt-5 divide-y divide-border/70 border-t border-border/70">
                            {v.prices.map((row) => (
                              <div
                                key={row.label}
                                className="flex items-baseline justify-between py-2.5 text-sm"
                              >
                                <dt className="text-muted-foreground">{tx(row.label)}</dt>
                                <dd className="font-display text-lg font-semibold text-foreground" dir="ltr">
                                  {row.price}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              <div className="mt-10">
                {s.ctaTo ? (
                  <Link
                    to={s.ctaTo}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:gap-3 hover:shadow-md"
                  >
                    {tx(s.ctaLabel ?? "Book this space")} →
                  </Link>
                ) : (
                  <a
                    href="https://web.whatsapp.com/send?phone=213770745178"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:gap-3 hover:shadow-md"
                  >
                    {tx(s.ctaLabel ?? "Book this space")} →
                  </a>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <section className="border-t border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            {tx("Membership Perks")}
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {tx("Everything you need to work better")}
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AMENITIES.map((a) => (
              <div
                key={a.title}
                className="flex gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <a.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold">{tx(a.title)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{tx(a.desc)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
