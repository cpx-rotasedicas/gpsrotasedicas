// Busca cidades e atrações próximas ao traçado usando Overpass (OpenStreetMap).
import type { GpxPoint } from "@/lib/gpx";

export type Poi = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  kind: "city" | "attraction";
};

function haversineKm(a: GpxPoint, b: GpxPoint): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

/** Amostra pontos ao longo do traçado a cada `everyKm` quilômetros. */
export function sampleAlongTrack(points: GpxPoint[], everyKm = 10): GpxPoint[] {
  if (points.length === 0) return [];
  const out: GpxPoint[] = [points[0]];
  let acc = 0;
  for (let i = 1; i < points.length; i++) {
    acc += haversineKm(points[i - 1], points[i]);
    if (acc >= everyKm) {
      out.push(points[i]);
      acc = 0;
    }
  }
  const last = points[points.length - 1];
  if (out[out.length - 1] !== last) out.push(last);
  return out;
}

const ENDPOINT = "https://overpass-api.de/api/interpreter";

/**
 * Consulta cidades (place=city/town) e atrações (tourism=attraction/viewpoint/museum)
 * num raio de `radiusKm` em torno dos pontos amostrados. Falha silenciosa.
 */
export async function fetchRoutePois(
  points: GpxPoint[],
  opts: { everyKm?: number; radiusKm?: number; maxSamples?: number } = {},
): Promise<Poi[]> {
  const { everyKm = 10, radiusKm = 15, maxSamples = 40 } = opts;
  let samples = sampleAlongTrack(points, everyKm);
  if (samples.length > maxSamples) {
    const step = (samples.length - 1) / (maxSamples - 1);
    samples = Array.from({ length: maxSamples }, (_, i) => samples[Math.round(i * step)]);
  }
  const r = Math.round(radiusKm * 1000);
  const around = samples.map((p) => `${p.lat.toFixed(4)},${p.lon.toFixed(4)}`).join(",");
  const query = `[out:json][timeout:60];
(
  node(around:${r},${around})["place"~"^(city|town)$"]["name"];
  node(around:${Math.round(r * 0.6)},${around})["tourism"~"^(attraction|viewpoint|museum|theme_park)$"]["name"];
);
out center 120;`;

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      body: new URLSearchParams({ data: query }),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      elements?: Array<{
        id: number;
        lat?: number;
        lon?: number;
        center?: { lat: number; lon: number };
        tags?: Record<string, string>;
      }>;
    };
    const seen = new Set<string>();
    const pois: Poi[] = [];
    for (const el of json.elements ?? []) {
      const lat = el.lat ?? el.center?.lat;
      const lon = el.lon ?? el.center?.lon;
      const name = el.tags?.name;
      if (lat == null || lon == null || !name) continue;
      const kind: Poi["kind"] = el.tags?.place ? "city" : "attraction";
      const key = `${kind}:${name}`;
      if (seen.has(key)) continue;
      seen.add(key);
      pois.push({ id: String(el.id), name, lat, lon, kind });
    }
    return pois;
  } catch {
    return [];
  }
}
