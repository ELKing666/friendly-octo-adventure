import { supabase } from "@/integrations/supabase/client";

export async function adminVerifyCode(code: string) {
  const { data, error } = await supabase.rpc("admin_check_code", { _code: code });
  if (error) throw new Error(error.message);
  return !!data;
}

export async function adminListBookings(code: string) {
  const { data, error } = await supabase.rpc("admin_list_bookings", { _code: code });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function adminListMessages(code: string) {
  const { data, error } = await supabase.rpc("admin_list_messages", { _code: code });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function adminUpdateStatus(
  code: string,
  table: "bookings" | "contact_messages",
  id: string,
  status: "new" | "read" | "archived",
) {
  const { error } = await supabase.rpc("admin_update_status", {
    _code: code,
    _table: table,
    _id: id,
    _status: status,
  });
  if (error) throw new Error(error.message);
}

export async function adminDelete(
  code: string,
  table: "bookings" | "contact_messages",
  id: string,
) {
  const { error } = await supabase.rpc("admin_delete_row", {
    _code: code,
    _table: table,
    _id: id,
  });
  if (error) throw new Error(error.message);
}

export type GalleryItem = {
  id: string;
  type: "image" | "video";
  storage_path: string;
  sort_order: number;
  created_at: string;
};

export async function listGalleryItems(): Promise<GalleryItem[]> {
  const { data, error } = await supabase
    .from("gallery_items")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as GalleryItem[];
}

export function galleryPublicUrl(path: string) {
  const { data } = supabase.storage.from("gallery").getPublicUrl(path);
  return data.publicUrl;
}

export async function adminUploadGalleryFile(file: File): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "bin";
  const safeExt = ext.replace(/[^a-z0-9]/g, "");
  const path = `${crypto.randomUUID()}.${safeExt}`;
  const { error } = await supabase.storage.from("gallery").upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
    contentType: file.type || undefined,
  });
  if (error) throw new Error(error.message);
  return path;
}

export async function adminAddGalleryItem(
  code: string,
  type: "image" | "video",
  storagePath: string,
  sortOrder = 0,
) {
  const { data, error } = await supabase.rpc("admin_add_gallery_item", {
    _code: code,
    _type: type,
    _storage_path: storagePath,
    _sort_order: sortOrder,
  });
  if (error) throw new Error(error.message);
  return data as string;
}

export async function adminDeleteGalleryItem(code: string, id: string) {
  const { error } = await supabase.rpc("admin_delete_gallery_item", {
    _code: code,
    _id: id,
  });
  if (error) throw new Error(error.message);
}
