import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useLang } from "@/i18n/LanguageProvider";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Noon Coworking" },
      { name: "description", content: "Articles, news and stories from Noon Coworking Chlef." },
    ],
  }),
  component: BlogPage,
});

type Post = { title: string; excerpt: string; date: string; tag: string };

function BlogPage() {
  const { lang } = useLang();

  const content: Record<string, { title: string; subtitle: string; soon: string; posts: Post[] }> = {
    fr: {
      title: "Le Blog Noon",
      subtitle: "Idées, retours d'expérience et actualités de notre communauté à Chlef.",
      soon: "Bientôt en ligne",
      posts: [
        { title: "Pourquoi le coworking change la façon de travailler à Chlef", excerpt: "Productivité, networking et bien-être : ce que le coworking apporte aux indépendants et entreprises locales.", date: "À venir", tag: "Communauté" },
        { title: "5 conseils pour réussir vos réunions clients", excerpt: "De la préparation au suivi, nos meilleures pratiques pour des réunions efficaces dans nos salles dédiées.", date: "À venir", tag: "Productivité" },
        { title: "Domiciliation d'entreprise : tout ce qu'il faut savoir", excerpt: "Une adresse professionnelle à Chlef sans louer un bureau. Avantages, démarches et tarifs.", date: "À venir", tag: "Entreprise" },
      ],
    },
    en: {
      title: "The Noon Blog",
      subtitle: "Ideas, stories and updates from our community in Chlef.",
      soon: "Coming soon",
      posts: [
        { title: "Why coworking is changing the way we work in Chlef", excerpt: "Productivity, networking and wellbeing — what coworking brings to freelancers and local businesses.", date: "Coming soon", tag: "Community" },
        { title: "5 tips for successful client meetings", excerpt: "From preparation to follow-up, our best practices for effective meetings in our dedicated rooms.", date: "Coming soon", tag: "Productivity" },
        { title: "Business domiciliation: everything you need to know", excerpt: "A professional address in Chlef without renting an office. Benefits, process and pricing.", date: "Coming soon", tag: "Business" },
      ],
    },
    ar: {
      title: "مدونة نون",
      subtitle: "أفكار، قصص ومستجدات من مجتمعنا في الشلف.",
      soon: "قريبا",
      posts: [
        { title: "لماذا يغير العمل المشترك طريقة العمل في الشلف", excerpt: "الإنتاجية والتواصل والرفاهية — ما يقدمه فضاء العمل المشترك للمستقلين والشركات المحلية.", date: "قريبا", tag: "المجتمع" },
        { title: "٥ نصائح لاجتماعات ناجحة مع العملاء", excerpt: "من التحضير إلى المتابعة، أفضل ممارساتنا لاجتماعات فعالة في قاعاتنا المخصصة.", date: "قريبا", tag: "الإنتاجية" },
        { title: "توطين الشركات: كل ما تحتاج معرفته", excerpt: "عنوان مهني في الشلف دون استئجار مكتب. المزايا والإجراءات والأسعار.", date: "قريبا", tag: "الأعمال" },
      ],
    },
  };

  const c = content[lang] ?? content.fr;

  return (
    <SiteLayout>
      <section className="border-b border-border/60 bg-gradient-to-b from-secondary/40 to-background">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {c.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{c.subtitle}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.posts.map((post, i) => (
            <article
              key={i}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md"
            >
              <div className="aspect-[16/10] bg-gradient-to-br from-primary/15 via-secondary to-accent/20" />
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span className="rounded-full bg-secondary px-2.5 py-0.5">{post.tag}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>
                <h2 className="font-display text-xl font-semibold leading-snug text-foreground">
                  {post.title}
                </h2>
                <p className="text-sm text-muted-foreground">{post.excerpt}</p>
                <div className="mt-auto pt-3">
                  <span className="text-sm font-semibold text-primary">{c.soon} →</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
