// Client-side GPX utilities: parse XML, compute distance/elevation,
// downsample points, encode Google polyline.

export type GpxPoint = { lat: number; lon: number; ele?: number };

export type GpxStats = {
  points: GpxPoint[];
  distance_km: number;
  elevation_m: number;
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
      return { lat, lon, ele: Number.isFinite(ele as number) ? ele : undefined };
    })
    .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lon));

  if (points.length < 2) return null;

  let distance_km = 0;
  let elevation_m = 0;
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
    if (i > 0) {
      distance_km += haversineKm(points[i - 1], p);
      const prevEle = points[i - 1].ele;
      const curEle = p.ele;
      if (prevEle != null && curEle != null) {
        const diff = curEle - prevEle;
        if (diff > 0) elevation_m += diff;
      }
    }
  }
  return {
    points,
    distance_km: Math.round(distance_km * 10) / 10,
    elevation_m: Math.round(elevation_m),
    bbox: { minLat, maxLat, minLon, maxLon },
  };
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
