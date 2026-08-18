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

export function parseGpx(xml: string): GpxStats | null {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  if (doc.querySelector("parsererror")) return null;
  const ptNodes = Array.from(doc.querySelectorAll("trkpt, rtept, wpt"));
  if (ptNodes.length < 2) return null;
  const points: GpxPoint[] = ptNodes
    .map((n) => {
      const lat = parseFloat(n.getAttribute("lat") || "");
      const lon = parseFloat(n.getAttribute("lon") || "");
      const eleNode = n.querySelector("ele");
      const ele = eleNode ? parseFloat(eleNode.textContent || "") : undefined;
      const timeNode = n.querySelector("time");
      const time = timeNode?.textContent?.trim() || undefined;
      return { lat, lon, ele: Number.isFinite(ele as number) ? ele : undefined, time };
    })
    .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lon));
  if (points.length < 2) return null;
  return buildStats(points);
}


export function parseKml(xml: string): GpxStats | null {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  if (doc.querySelector("parsererror")) return null;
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
  return {
    points,
    distance_km: Math.round(distance_km * 10) / 10,
    elevation_m: computeElevationGain(points),
    bbox: { minLat, maxLat, minLon, maxLon },
  };
}

/**
 * Ganho de elevação acumulado com suavização (média móvel) e limiar mínimo,
 * para descartar ruído do GPS/barômetro. Abordagem similar a Garmin/Strava:
 * 1) suaviza a série de elevações com janela móvel (5 pontos);
 * 2) só acumula subidas após variação >= 3 m desde o último ponto significativo.
 */
function computeElevationGain(points: GpxPoint[]): number {
  const eles: number[] = [];
  for (const p of points) {
    if (p.ele != null && Number.isFinite(p.ele)) eles.push(p.ele as number);
  }
  if (eles.length < 2) return 0;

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
  let lastSignificant = smoothed[0];
  for (let i = 1; i < smoothed.length; i++) {
    const diff = smoothed[i] - lastSignificant;
    if (diff >= THRESHOLD) {
      gain += diff;
      lastSignificant = smoothed[i];
    } else if (diff <= -THRESHOLD) {
      lastSignificant = smoothed[i];
    }
  }
  return Math.round(gain);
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

export function pointsToGpx(points: GpxPoint[], name: string): string {
  const trkpts = points
    .map(
      (p) =>
        `<trkpt lat="${p.lat}" lon="${p.lon}">${p.ele != null ? `<ele>${p.ele}</ele>` : ""}</trkpt>`,
    )
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="GPS Rotas" xmlns="http://www.topografix.com/GPX/1/1">
  <trk><name>${escXml(name)}</name><trkseg>${trkpts}</trkseg></trk>
</gpx>`;
}

export function pointsToKml(points: GpxPoint[], name: string): string {
  const coords = points.map((p) => `${p.lon},${p.lat}${p.ele != null ? `,${p.ele}` : ",0"}`).join(" ");
  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${escXml(name)}</name>
    <Placemark>
      <name>${escXml(name)}</name>
      <LineString><tessellate>1</tessellate><coordinates>${coords}</coordinates></LineString>
    </Placemark>
  </Document>
</kml>`;
}
