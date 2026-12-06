import { supabase } from "@/integrations/supabase/client";

export const PHOTO_MAX_MB = 8;
export const VIDEO_MAX_MB = 50;
export const AVATAR_MAX_MB = 2;
const IMAGE_TYPES = ["image/jpeg", "image/png"];

/** Returns a Portuguese error message, or null when the image is acceptable. */
export function validateImage(file: File, maxMb: number, label: string): string | null {
  if (!IMAGE_TYPES.includes(file.type)) return `${label}: use uma imagem JPG ou PNG`;
  if (file.size > maxMb * 1024 * 1024) return `${label} muito grande (máx. ${maxMb}MB)`;
  return null;
}

export function validateVideo(file: File): string | null {
  if (file.type !== "video/mp4") return "Vídeo: use um arquivo MP4";
  if (file.size > VIDEO_MAX_MB * 1024 * 1024) return `Vídeo muito grande (máx. ${VIDEO_MAX_MB}MB)`;
  return null;
}

/** Extracts the 11-char YouTube video id from common URL formats. */
export function youTubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  const m = url.trim().match(
    /^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/,
  );
  return m ? m[1] : null;
}

export function validateYouTube(url: string): string | null {
  if (!url.trim()) return null;
  return youTubeId(url) ? null : "Link do YouTube inválido";
}

export async function uploadRouteMedia(
  userId: string,
  folder: "photos" | "videos" | "avatars",
  name: string,
  file: File,
): Promise<string> {
  const ext = file.type === "image/png" ? "png" : file.type === "video/mp4" ? "mp4" : "jpg";
  const path = `${userId}/${folder}/${name}-${Date.now()}.${ext}`;
  const { error } = await supabase.storage
    .from("gpx-files")
    .upload(path, file, { contentType: file.type, upsert: true });
  if (error) throw error;
  return path;
}
