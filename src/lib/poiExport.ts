import type { Poi } from "@/data/guia/pois";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function poisToGpx(items: Poi[], name: string): string {
  const wpts = items
    .map(
      (p) =>
        `  <wpt lat="${p.lat}" lon="${p.lon}">\n    <name>${esc(p.name)}</name>\n    <desc>${esc(p.note)}</desc>\n    <type>${esc(p.category)}</type>\n  </wpt>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="GPS Rotas &amp; Dicas" xmlns="http://www.topografix.com/GPX/1/1">\n  <metadata><name>${esc(name)}</name></metadata>\n${wpts}\n</gpx>`;
}

/** CSV no formato aceito pelo Garmin POI Loader: lon,lat,nome,descrição */
export function poisToCsv(items: Poi[]): string {
  const q = (s: string) => `"${s.replace(/"/g, '""')}"`;
  return items.map((p) => `${p.lon},${p.lat},${q(p.name)},${q(`${p.region} — ${p.note}`)}`).join("\n");
}

export function downloadText(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
