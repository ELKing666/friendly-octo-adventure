import { useEffect, useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, Video } from "lucide-react";
import { toast } from "sonner";
import {
  adminAddGalleryItem,
  adminDeleteGalleryItem,
  adminUploadGalleryFile,
  galleryPublicUrl,
  listGalleryItems,
  type GalleryItem,
} from "@/lib/admin-api";

const MAX_IMAGE_MB = 10;
const MAX_VIDEO_MB = 100;

export function GalleryAdmin({ code }: { code: string }) {
  const [items, setItems] = useState<GalleryItem[] | null>(null);
  const [uploading, setUploading] = useState(false);
  const imageInput = useRef<HTMLInputElement>(null);
  const videoInput = useRef<HTMLInputElement>(null);

  async function refresh() {
    try {
      const data = await listGalleryItems();
      setItems(data);
    } catch {
      toast.error("Failed to load gallery");
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleFiles(fileList: FileList | null, type: "image" | "video") {
    if (!fileList || fileList.length === 0) return;
    setUploading(true);
    const maxBytes = (type === "image" ? MAX_IMAGE_MB : MAX_VIDEO_MB) * 1024 * 1024;
    let success = 0;
    for (const file of Array.from(fileList)) {
      if (file.size > maxBytes) {
        toast.error(`${file.name} exceeds ${type === "image" ? MAX_IMAGE_MB : MAX_VIDEO_MB}MB`);
        continue;
      }
      const expectedPrefix = type === "image" ? "image/" : "video/";
      if (file.type && !file.type.startsWith(expectedPrefix)) {
        toast.error(`${file.name} is not a ${type}`);
        continue;
      }
      try {
        const path = await adminUploadGalleryFile(file);
        await adminAddGalleryItem(code, type, path, 0);
        success += 1;
      } catch (e) {
        toast.error(`Upload failed: ${file.name}`);
      }
    }
    setUploading(false);
    if (success > 0) {
      toast.success(`${success} item(s) uploaded`);
      await refresh();
    }
    if (imageInput.current) imageInput.current.value = "";
    if (videoInput.current) videoInput.current.value = "";
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    try {
      await adminDeleteGalleryItem(code, id);
      toast.success("Deleted");
      await refresh();
    } catch {
      toast.error("Delete failed");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <input
          ref={imageInput}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files, "image")}
        />
        <input
          ref={videoInput}
          type="file"
          accept="video/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files, "video")}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => imageInput.current?.click()}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-105 disabled:opacity-60"
        >
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
          Upload images
        </button>
        <button
          type="button"
          disabled={uploading}
          onClick={() => videoInput.current?.click()}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground shadow-sm transition hover:bg-muted disabled:opacity-60"
        >
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Video className="h-4 w-4" />}
          Upload videos
        </button>
        <p className="ml-1 self-center text-xs text-muted-foreground">
          Images up to {MAX_IMAGE_MB}MB · videos up to {MAX_VIDEO_MB}MB
        </p>
      </div>

      {items === null ? (
        <div className="py-12 text-center text-muted-foreground">Loading…</div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/50 py-16 text-center text-muted-foreground">
          No items yet. Upload your first photo or video above.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {items.map((it) => {
            const url = galleryPublicUrl(it.storage_path);
            return (
              <div
                key={it.id}
                className="group relative aspect-square overflow-hidden rounded-xl ring-1 ring-border"
              >
                {it.type === "image" ? (
                  <img
                    src={url}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <video src={url} preload="metadata" muted className="h-full w-full object-cover" />
                )}
                <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                  {it.type}
                </span>
                <button
                  type="button"
                  onClick={() => handleDelete(it.id)}
                  aria-label="Delete"
                  className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-destructive text-destructive-foreground opacity-0 shadow transition group-hover:opacity-100 focus:opacity-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
