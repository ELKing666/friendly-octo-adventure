import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Play } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { useLang } from "@/i18n/LanguageProvider";
import { Lightbox, type LightboxItem } from "@/components/Lightbox";
import { listGalleryItems, galleryPublicUrl, type GalleryItem } from "@/lib/admin-api";

import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import g7 from "@/assets/gallery-7.jpg";
import g8 from "@/assets/gallery-8.jpg";
import g9 from "@/assets/gallery-9.jpg";
import g10 from "@/assets/gallery-10.jpg";
import g11 from "@/assets/gallery-11.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Galerie — Noon Coworking Space" },
      { name: "description", content: "Photos et vidéos de notre espace de coworking : bureaux, salles de réunion, lounge et coin café." },
      { property: "og:title", content: "Galerie — Noon Coworking Space" },
      { property: "og:description", content: "Découvrez Noon Coworking Space en images et en vidéos." },
      { property: "og:image", content: "/favicon.png" },
    ],
  }),
  component: GalleryPage,
});

const fallbackImages = [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11];
const fallbackVideos = [
  { src: "/videos/noon-coworking.mp4", poster: g1 },
  { src: "/videos/coffee-space.mp4", poster: g3 },
];

function GalleryPage() {
  const { t } = useLang();
  const [items, setItems] = useState<GalleryItem[] | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    listGalleryItems()
      .then((data) => {
        if (!cancelled) setItems(data);
      })
      .catch(() => {
        if (!cancelled) setItems([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Build the unified list of media used by the lightbox
  const { mediaItems, videoCells, imageCells } = useMemo(() => {
    const media: LightboxItem[] = [];
    type Cell = { lightboxIndex: number; thumb: string; type: "image" | "video"; src: string };
    const videos: Cell[] = [];
    const images: Cell[] = [];

    if (items && items.length > 0) {
      for (const it of items) {
        const url = galleryPublicUrl(it.storage_path);
        const idx = media.length;
        media.push({ type: it.type, src: url });
        if (it.type === "video") {
          videos.push({ lightboxIndex: idx, thumb: url, type: "video", src: url });
        } else {
          images.push({ lightboxIndex: idx, thumb: url, type: "image", src: url });
        }
      }
    } else {
      for (const v of fallbackVideos) {
        const idx = media.length;
        media.push({ type: "video", src: v.src });
        videos.push({ lightboxIndex: idx, thumb: v.poster, type: "video", src: v.src });
      }
      for (const src of fallbackImages) {
        const idx = media.length;
        media.push({ type: "image", src });
        images.push({ lightboxIndex: idx, thumb: src, type: "image", src });
      }
    }

    return { mediaItems: media, videoCells: videos, imageCells: images };
  }, [items]);

  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-4 pt-16 pb-12 text-center sm:px-6 lg:px-8 lg:pt-24">
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">{t("gallery.title")}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{t("gallery.subtitle")}</p>
      </section>

      {videoCells.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            {videoCells.map((c) => (
              <button
                key={c.lightboxIndex}
                type="button"
                onClick={() => setActiveIndex(c.lightboxIndex)}
                className="group relative block aspect-video w-full overflow-hidden rounded-2xl ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="Play video"
              >
                <video
                  src={c.src}
                  preload="metadata"
                  muted
                  playsInline
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/40">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-foreground shadow-lg transition group-hover:scale-110">
                    <Play className="ml-1 h-7 w-7" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {imageCells.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [column-fill:_balance]">
            {imageCells.map((c) => (
              <button
                key={c.lightboxIndex}
                type="button"
                onClick={() => setActiveIndex(c.lightboxIndex)}
                className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <img
                  src={c.thumb}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>
        </section>
      )}

      {items !== null && mediaItems.length === 0 && (
        <section className="mx-auto max-w-2xl px-4 pb-24 text-center text-muted-foreground sm:px-6">
          No items yet.
        </section>
      )}

      <Lightbox
        items={mediaItems}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </SiteLayout>
  );
}
