import { toast } from "sonner";
import { parseRouteFile, pointsToGpx, pointsToKml } from "@/lib/gpx";
import { signRouteFile } from "@/lib/routeFiles.functions";


export type RouteFormat = "gpx" | "kml";

export type RouteFileMeta = {
  title: string;
  region?: string | null;
  distanceKm?: number | null;
  elevationM?: number | null;
  difficulty?: string | null;
  authorName?: string | null;
  companions?: string[];
  url?: string | null;
};

/** Texto de descrição embutido no arquivo exportado (destaque para participantes). */
export function buildRouteFileDescription(meta: RouteFileMeta): string {
  const lines: string[] = [];
  lines.push(meta.title);
  const names = (meta.companions ?? []).filter(Boolean);
  if (names.length > 0) {
    lines.push(`PARTICIPANTES: ${names.join(", ")}`);
  }
  if (meta.region) lines.push(`Região: ${meta.region}`);
  if (meta.distanceKm != null) lines.push(`Distância: ${meta.distanceKm} km`);
  if (meta.elevationM != null) lines.push(`Altimetria: ${meta.elevationM} m`);
  if (meta.difficulty) lines.push(`Nível: ${meta.difficulty}`);
  if (meta.authorName) lines.push(`Enviada por: ${meta.authorName}`);
  if (meta.url) lines.push(meta.url);
  lines.push("GPS Rotas & Dicas");
  return lines.join("\n");
}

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

async function signPath(storedPath: string, expiresIn = 120): Promise<string | null> {
  try {
    const res = await signRouteFile({ data: { path: storedPath, expiresIn } });
    return res.signedUrl;
  } catch (e) {
    console.error(e);
    return null;
  }
}

export async function downloadRouteAs(
  storedPath: string,
  slug: string,
  desiredFormat: RouteFormat,
  meta?: RouteFileMeta,
): Promise<void> {
  const signedUrl = await signPath(storedPath, 60);
  if (!signedUrl) {
    toast.error("Não foi possível gerar o link de download");
    return;
  }
  const data = { signedUrl };

  const sourceFormat = getStoredExt(storedPath);
  const desc = meta ? buildRouteFileDescription(meta) : undefined;
  if (sourceFormat === desiredFormat && !desc) {
    trigger(data.signedUrl, `${slug}.${desiredFormat}`);
    return;
  }
  try {
    const res = await fetch(data.signedUrl);
    const text = await res.text();
    const parsed = parseRouteFile(text, sourceFormat);
    if (!parsed) {
      // Sem parse possível: entrega o arquivo original.
      trigger(data.signedUrl, `${slug}.${sourceFormat}`);
      return;
    }
    const name = meta?.title || slug;
    const out =
      desiredFormat === "gpx"
        ? pointsToGpx(parsed.points, name, desc)
        : pointsToKml(parsed.points, name, desc);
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

/** Baixa e retorna o texto bruto do arquivo da rota armazenado. */
export async function fetchRouteFileText(
  storedPath: string,
): Promise<{ text: string; ext: RouteFormat } | null> {
  const { data, error } = await supabase.storage
    .from("gpx-files")
    .createSignedUrl(storedPath, 120);
  if (error || !data) return null;
  try {
    const res = await fetch(data.signedUrl);
    return { text: await res.text(), ext: getStoredExt(storedPath) };
  } catch {
    return null;
  }
}
