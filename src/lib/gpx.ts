// Client-side GPX/KML utilities: parse XML, compute distance/elevation,
// downsample points, encode Google polyline, and convert between formats.

export type GpxPoint = { lat: number; lon: number; ele?: number; time?: string };

export type GpxStats = {
  points: GpxPoint[];
  distance_km: number;
  elevation_m: number;
  elevation_loss_m: number;
  elevation_min_m: number | null;
  elevation_max_m: number | null;
  duration_s: number | null;
  bbox: { minLat: number; maxLat: number; minLon: number; maxLon: number };
};

/**
 * Faz o parse do XML tolerando arquivos com prefixos de namespace não
 * declarados (comum em GPX exportado por Garmin/Tread): se o parser estrito
 * falhar, reprocessa com o parser de HTML, que é tolerante.
 */
export function parseXmlTolerant(xml: string): Document | null {
  const strict = new DOMParser().parseFromString(xml, "application/xml");
  if (!strict.querySelector("parsererror")) return strict;
  const loose = new DOMParser().parseFromString(xml, "text/html");
  return loose.body ? loose : null;
}

/** Nome da tag sem prefixo de namespace (o parser HTML mantém "gpxx:rpt"). */
function tag(el: Element): string {
  const n = el.localName || el.nodeName;
  const i = n.indexOf(":");
  return (i >= 0 ? n.slice(i + 1) : n).toLowerCase();
}

export function parseGpx(xml: string): GpxStats | null {
  const doc = parseXmlTolerant(xml);
  if (!doc) return null;

  // Ordem do documento, incluindo os shape points de rotas Garmin
  // (<gpxx:rpt>), que carregam a geometria real quando o GPX tem poucos
  // <rtept> (apenas os via points).
  const all = Array.from(doc.getElementsByTagName("*"));
  const trkpts = all.filter((el) => tag(el) === "trkpt");
  const routeNodes = all.filter((el) => tag(el) === "rtept" || tag(el) === "rpt");
  const wpts = all.filter((el) => tag(el) === "wpt");
  const ptNodes = trkpts.length >= 2 ? trkpts : routeNodes.length >= 2 ? routeNodes : wpts;
  if (ptNodes.length < 2) return null;

  const points: GpxPoint[] = ptNodes
    .map((n) => {
      const lat = parseFloat(n.getAttribute("lat") || "");
      const lon = parseFloat(n.getAttribute("lon") || "");
      const eleNode = Array.from(n.children).find((c) => tag(c) === "ele");
      const ele = eleNode ? parseFloat(eleNode.textContent || "") : undefined;
      const timeNode = Array.from(n.children).find((c) => tag(c) === "time");
      const time = timeNode?.textContent?.trim() || undefined;
      return { lat, lon, ele: Number.isFinite(ele as number) ? ele : undefined, time };
    })
    .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lon));
  if (points.length < 2) return null;
  return buildStats(points);
}



export function parseKml(xml: string): GpxStats | null {
  const doc = parseXmlTolerant(xml);
  if (!doc) return null;
  const points: GpxPoint[] = [];
  // <coordinates>lon,lat[,alt] lon,lat[,alt] ...</coordinates>
  const coordNodes = Array.from(doc.getElementsByTagName("coordinates"));
  for (const node of coordNodes) {
    const text = (node.textContent || "").trim();
    if (!text) continue;
    const tokens = text.split(/\s+/);
    for (const t of tokens) {
      const parts = t.split(",");
      if (parts.length < 2) continue;
      const lon = parseFloat(parts[0]);
      const lat = parseFloat(parts[1]);
      const ele = parts[2] !== undefined ? parseFloat(parts[2]) : undefined;
      if (Number.isFinite(lat) && Number.isFinite(lon)) {
        points.push({ lat, lon, ele: Number.isFinite(ele as number) ? ele : undefined });
      }
    }
  }
  // <gx:Track><gx:coord>lon lat alt</gx:coord>...</gx:Track>
  const coordEls = Array.from(doc.getElementsByTagName("*")).filter(
    (el) => el.localName === "coord",
  );
  for (const el of coordEls) {
    const t = (el.textContent || "").trim();
    if (!t) continue;
    const parts = t.split(/\s+/);
    if (parts.length < 2) continue;
    const lon = parseFloat(parts[0]);
    const lat = parseFloat(parts[1]);
    const ele = parts[2] !== undefined ? parseFloat(parts[2]) : undefined;
    if (Number.isFinite(lat) && Number.isFinite(lon)) {
      points.push({ lat, lon, ele: Number.isFinite(ele as number) ? ele : undefined });
    }
  }
  if (points.length < 2) return null;
  return buildStats(points);
}

export function parseRouteFile(xml: string, ext: string): GpxStats | null {
  const e = ext.toLowerCase().replace(/^\./, "");
  if (e === "kml") return parseKml(xml);
  return parseGpx(xml);
}

function buildStats(points: GpxPoint[]): GpxStats {
  let distance_km = 0;
  let minLat = points[0].lat,
    maxLat = points[0].lat,
    minLon = points[0].lon,
    maxLon = points[0].lon;
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    minLat = Math.min(minLat, p.lat);
    maxLat = Math.max(maxLat, p.lat);
    minLon = Math.min(minLon, p.lon);
    maxLon = Math.max(maxLon, p.lon);
    if (i > 0) distance_km += haversineKm(points[i - 1], p);
  }
  const eles = points
    .map((p) => p.ele)
    .filter((e): e is number => e != null && Number.isFinite(e));
  const times = points
    .map((p) => (p.time ? Date.parse(p.time) : NaN))
    .filter((t) => Number.isFinite(t));
  const gainLoss = computeElevationGainLoss(points);
  return {
    points,
    distance_km: Math.round(distance_km * 10) / 10,
    elevation_m: gainLoss.gain,
    elevation_loss_m: gainLoss.loss,
    elevation_min_m: eles.length ? Math.round(Math.min(...eles)) : null,
    elevation_max_m: eles.length ? Math.round(Math.max(...eles)) : null,
    duration_s:
      times.length >= 2
        ? Math.max(0, Math.round((times[times.length - 1] - times[0]) / 1000))
        : null,
    bbox: { minLat, maxLat, minLon, maxLon },
  };
}

/** Formata segundos como "6h47min52s". */
export function formatDuration(seconds: number | null): string | null {
  if (seconds == null || !Number.isFinite(seconds) || seconds <= 0) return null;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return `${h > 0 ? `${h}h` : ""}${m}min${s}s`;
}

/**
 * Ganho/perda de elevação acumulados com suavização (média móvel) e limiar
 * mínimo, para descartar ruído do GPS/barômetro (abordagem Garmin/Strava):
 * 1) suaviza a série de elevações com janela móvel (5 pontos);
 * 2) só acumula após variação >= 3 m desde o último ponto significativo.
 */
function computeElevationGainLoss(points: GpxPoint[]): { gain: number; loss: number } {
  const eles: number[] = [];
  for (const p of points) {
    if (p.ele != null && Number.isFinite(p.ele)) eles.push(p.ele as number);
  }
  if (eles.length < 2) return { gain: 0, loss: 0 };

  const window = 5;
  const smoothed: number[] = [];
  for (let i = 0; i < eles.length; i++) {
    const a = Math.max(0, i - Math.floor(window / 2));
    const b = Math.min(eles.length, i + Math.ceil(window / 2));
    let sum = 0;
    for (let j = a; j < b; j++) sum += eles[j];
    smoothed.push(sum / (b - a));
  }

  const THRESHOLD = 3; // metros
  let gain = 0;
  let loss = 0;
  let lastSignificant = smoothed[0];
  for (let i = 1; i < smoothed.length; i++) {
    const diff = smoothed[i] - lastSignificant;
    if (diff >= THRESHOLD) {
      gain += diff;
      lastSignificant = smoothed[i];
    } else if (diff <= -THRESHOLD) {
      loss += -diff;
      lastSignificant = smoothed[i];
    }
  }
  return { gain: Math.round(gain), loss: Math.round(loss) };
}


function haversineKm(a: GpxPoint, b: GpxPoint): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const x =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

/** Evenly downsample to at most `max` points (keeps first + last). */
export function downsample(points: GpxPoint[], max: number): GpxPoint[] {
  if (points.length <= max) return points;
  const step = (points.length - 1) / (max - 1);
  const out: GpxPoint[] = [];
  for (let i = 0; i < max; i++) out.push(points[Math.round(i * step)]);
  return out;
}

/** Google encoded polyline (signed values, level-5 precision). */
export function encodePolyline(points: GpxPoint[]): string {
  let prevLat = 0;
  let prevLon = 0;
  let out = "";
  for (const p of points) {
    const lat = Math.round(p.lat * 1e5);
    const lon = Math.round(p.lon * 1e5);
    out += encodeSignedNumber(lat - prevLat);
    out += encodeSignedNumber(lon - prevLon);
    prevLat = lat;
    prevLon = lon;
  }
  return out;
}

function encodeSignedNumber(num: number): string {
  let sgnNum = num << 1;
  if (num < 0) sgnNum = ~sgnNum;
  let out = "";
  while (sgnNum >= 0x20) {
    out += String.fromCharCode((0x20 | (sgnNum & 0x1f)) + 63);
    sgnNum >>= 5;
  }
  out += String.fromCharCode(sgnNum + 63);
  return out;
}

function escXml(s: string): string {
  return s.replace(/[<>&'"]/g, (c) =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]!),
  );
}

export function pointsToGpx(points: GpxPoint[], name: string, desc?: string): string {
  const trkpts = points
    .map(
      (p) =>
        `<trkpt lat="${p.lat}" lon="${p.lon}">${p.ele != null ? `<ele>${p.ele}</ele>` : ""}${p.time ? `<time>${escXml(p.time)}</time>` : ""}</trkpt>`,
    )
    .join("");
  const descTag = desc ? `<desc>${escXml(desc)}</desc>` : "";
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="GPS Rotas" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata><name>${escXml(name)}</name>${descTag}</metadata>
  <trk><name>${escXml(name)}</name>${descTag}<trkseg>${trkpts}</trkseg></trk>
</gpx>`;
}

export function pointsToKml(points: GpxPoint[], name: string, desc?: string): string {
  const coords = points.map((p) => `${p.lon},${p.lat}${p.ele != null ? `,${p.ele}` : ",0"}`).join(" ");
  const descTag = desc ? `<description>${escXml(desc)}</description>` : "";
  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${escXml(name)}</name>${descTag}
    <Placemark>
      <name>${escXml(name)}</name>${descTag}
      <LineString><tessellate>1</tessellate><coordinates>${coords}</coordinates></LineString>
    </Placemark>
  </Document>
</kml>`;
}

