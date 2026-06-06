import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { parseRouteFile, pointsToGpx, pointsToKml } from "@/lib/gpx";

export type RouteFormat = "gpx" | "kml";

export function getStoredExt(path: string): RouteFormat {
  const ext = path.split(".").pop()?.toLowerCase();
  return ext === "kml" ? "kml" : "gpx";
}

function trigger(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export async function downloadRouteAs(
  storedPath: string,
  slug: string,
  desiredFormat: RouteFormat,
): Promise<void> {
  const { data, error } = await supabase.storage
    .from("gpx-files")
    .createSignedUrl(storedPath, 60);
  if (error || !data) {
    toast.error("Não foi possível gerar o link de download");
    return;
  }
  const sourceFormat = getStoredExt(storedPath);
  if (sourceFormat === desiredFormat) {
    trigger(data.signedUrl, `${slug}.${desiredFormat}`);
    return;
  }
  try {
    const res = await fetch(data.signedUrl);
    const text = await res.text();
    const parsed = parseRouteFile(text, sourceFormat);
    if (!parsed) {
      toast.error("Não foi possível converter o arquivo");
      return;
    }
    const out =
      desiredFormat === "gpx"
        ? pointsToGpx(parsed.points, slug)
        : pointsToKml(parsed.points, slug);
    const mime =
      desiredFormat === "gpx"
        ? "application/gpx+xml"
        : "application/vnd.google-earth.kml+xml";
    const blob = new Blob([out], { type: mime });
    const url = URL.createObjectURL(blob);
    trigger(url, `${slug}.${desiredFormat}`);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  } catch (e) {
    console.error(e);
    toast.error("Falha ao converter formato");
  }
}
