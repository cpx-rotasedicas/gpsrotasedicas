import { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap } from "maplibre-gl";
import { Download, Loader2, Share2, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { formatDuration, type GpxPoint, type GpxStats } from "@/lib/gpx";

export type PosterMeta = {
  title: string;
  region?: string | null;
  difficulty?: string | null;
  authorName?: string | null;
  companions?: string[];
  url?: string | null;
};

const PALETTE = {
  bg: "#F7F7F2",
  dark: "#102A43",
  green: "#188A36",
  greenLight: "#EAF6E8",
  blue: "#1976D2",
  blueLight: "#E8F2FF",
  gold: "#CF9200",
  red: "#DF2020",
};

const LINE_COLORS = [
  { label: "Verde", value: "#188A36" },
  { label: "Preto", value: "#102A43" },
  { label: "Azul", value: "#1976D2" },
  { label: "Vermelho", value: "#DF2020" },
  { label: "Laranja", value: "#E8590C" },
];

const STYLE_LABELS = "https://tiles.openfreemap.org/styles/liberty";
const STYLE_TERRAIN = "https://tiles.openfreemap.org/styles/bright";

export function RoutePoster({
  stats,
  meta,
  onShareImage,
}: {
  stats: GpxStats;
  meta: PosterMeta;
  onShareImage?: (file: File) => void | Promise<void>;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [ready, setReady] = useState(false);
  const [color, setColor] = useState(PALETTE.green);
  const [width, setWidth] = useState(4);
  const [terrain, setTerrain] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const coords = stats.points.map((p: GpxPoint) => [p.lon, p.lat] as [number, number]);

  // Cria o mapa apenas no navegador (import dinâmico).
  useEffect(() => {
    let cancelled = false;
    let map: MapLibreMap | null = null;

    (async () => {
      const maplibregl = (await import("maplibre-gl")).default;
      await import("maplibre-gl/dist/maplibre-gl.css");
      if (cancelled || !containerRef.current) return;

      map = new maplibregl.Map({
        container: containerRef.current,
        style: terrain ? STYLE_TERRAIN : STYLE_LABELS,
        center: coords[0],
        zoom: 8,
        attributionControl: { compact: true },
        preserveDrawingBuffer: true,
      });
      mapRef.current = map;
      map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "top-right");
      map.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-left");

      map.on("load", () => {
        if (!map) return;
        map.addSource("route", {
          type: "geojson",
          data: {
            type: "Feature",
            properties: {},
            geometry: { type: "LineString", coordinates: coords },
          },
        });
        map.addLayer({
          id: "route-casing",
          type: "line",
          source: "route",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": "#FFFFFF", "line-width": width + 4, "line-opacity": 0.9 },
        });
        map.addLayer({
          id: "route-line",
          type: "line",
          source: "route",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": color, "line-width": width },
        });

        const start = coords[0];
        const end = coords[coords.length - 1];
        addMarker(maplibregl, map, start, PALETTE.green, "Início");
        addMarker(maplibregl, map, end, PALETTE.red, "Fim");

        const bounds = coords.reduce(
          (b, c) => b.extend(c),
          new maplibregl.LngLatBounds(coords[0], coords[0]),
        );
        map.fitBounds(bounds, { padding: 60, duration: 0 });
        setReady(true);
      });
    })();

    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
      setReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [terrain, stats]);

  // Atualiza cor/espessura sem recriar o mapa.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready || !map.getLayer("route-line")) return;
    map.setPaintProperty("route-line", "line-color", color);
    map.setPaintProperty("route-line", "line-width", width);
    map.setPaintProperty("route-casing", "line-width", width + 4);
  }, [color, width, ready]);

  async function buildPoster(targetWidth: number): Promise<Blob | null> {
    const map = mapRef.current;
    if (!map) return null;
    map.triggerRepaint();
    await new Promise<void>((resolve) => map.once("idle", () => resolve()));
    const src = map.getCanvas();

    const W = targetWidth;
    const mapH = Math.round(W * 0.78);
    const panelH = Math.round(W * 0.3);
    const H = mapH + panelH;

    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, W, H);

    // Mapa (cover)
    const scale = Math.max(W / src.width, mapH / src.height);
    const dw = src.width * scale;
    const dh = src.height * scale;
    ctx.drawImage(src, (W - dw) / 2, (mapH - dh) / 2, dw, dh);

    // Painel
    const pad = Math.round(W * 0.035);
    let y = mapH + pad;
    ctx.fillStyle = PALETTE.green;
    ctx.fillRect(pad, y, Math.round(W * 0.012), Math.round(W * 0.045));
    ctx.fillStyle = PALETTE.dark;
    ctx.font = `700 ${Math.round(W * 0.045)}px Inter, sans-serif`;
    ctx.textBaseline = "top";
    ctx.fillText(truncate(ctx, meta.title, W - pad * 3), pad + Math.round(W * 0.03), y);
    y += Math.round(W * 0.06);

    const sub: string[] = [];
    if (meta.region) sub.push(meta.region);
    if (meta.difficulty) sub.push(meta.difficulty);
    if (meta.authorName) sub.push(`por ${meta.authorName}`);
    if (sub.length) {
      ctx.fillStyle = "#5A6B7B";
      ctx.font = `400 ${Math.round(W * 0.022)}px Inter, sans-serif`;
      ctx.fillText(truncate(ctx, sub.join("  ·  "), W - pad * 2), pad, y);
      y += Math.round(W * 0.038);
    }

    // Cards
    const cards = [
      {
        label: "percorridos",
        value: `${stats.distance_km.toString().replace(".", ",")} km`,
        tint: PALETTE.greenLight,
        accent: PALETTE.green,
      },
      {
        label: "Tempo do percurso",
        value: formatDuration(stats.duration_s) ?? "não disponível",
        tint: PALETTE.blueLight,
        accent: PALETTE.blue,
      },
      {
        label: "Altitude",
        value:
          stats.elevation_min_m != null && stats.elevation_max_m != null
            ? `${stats.elevation_min_m} m a ${stats.elevation_max_m} m`
            : `↑ ${stats.elevation_m} m`,
        tint: PALETTE.greenLight,
        accent: PALETTE.green,
      },
    ];
    const gap = Math.round(W * 0.02);
    const cardW = Math.round((W - pad * 2 - gap * 2) / 3);
    const cardH = Math.round(W * 0.105);
    cards.forEach((c, i) => {
      const x = pad + i * (cardW + gap);
      roundRect(ctx, x, y, cardW, cardH, Math.round(W * 0.012));
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = "#E4E6E0";
      ctx.lineWidth = Math.max(1, W * 0.0015);
      ctx.stroke();
      ctx.fillStyle = c.tint;
      roundRect(ctx, x, y, Math.round(W * 0.008), cardH, Math.round(W * 0.004));
      ctx.fill();
      ctx.fillStyle = "#5A6B7B";
      ctx.font = `400 ${Math.round(W * 0.018)}px Inter, sans-serif`;
      ctx.fillText(truncate(ctx, c.label, cardW - pad), x + pad * 0.6, y + cardH * 0.22);
      ctx.fillStyle = c.accent;
      ctx.font = `700 ${Math.round(W * 0.026)}px Inter, sans-serif`;
      ctx.fillText(truncate(ctx, c.value, cardW - pad), x + pad * 0.6, y + cardH * 0.52);
    });
    y += cardH + Math.round(W * 0.025);

    const names = (meta.companions ?? []).filter(Boolean);
    if (names.length > 0) {
      ctx.fillStyle = PALETTE.gold;
      ctx.font = `700 ${Math.round(W * 0.02)}px Inter, sans-serif`;
      ctx.fillText("PARTICIPANTES", pad, y);
      ctx.fillStyle = PALETTE.dark;
      ctx.font = `600 ${Math.round(W * 0.023)}px Inter, sans-serif`;
      ctx.fillText(truncate(ctx, names.join(", "), W - pad * 2), pad, y + Math.round(W * 0.028));
    }

    ctx.fillStyle = "#8A97A3";
    ctx.font = `400 ${Math.round(W * 0.017)}px Inter, sans-serif`;
    ctx.fillText("gpsrotasedicas.com.br  ·  © OpenStreetMap", pad, H - pad);

    return await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/png", 0.95),
    );
  }

  async function exportPng(targetWidth: number) {
    setBusy(true);
    try {
      const blob = await buildPoster(targetWidth);
      if (!blob) {
        toast.error("Não foi possível gerar a imagem");
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mapa-${slugify(meta.title)}-${targetWidth}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast.success("Imagem exportada!");
    } finally {
      setBusy(false);
    }
  }

  async function share() {
    setBusy(true);
    try {
      const blob = await buildPoster(1600);
      if (!blob) {
        toast.error("Não foi possível gerar a imagem");
        return;
      }
      const file = new File([blob], `mapa-${slugify(meta.title)}.png`, { type: "image/png" });
      await onShareImage?.(file);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-xl border border-border">
        <div ref={containerRef} className="h-[55vh] min-h-[320px] w-full sm:h-[65vh]" />
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/70">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setPanelOpen((v) => !v)}>
          <SlidersHorizontal className="mr-2 h-4 w-4" /> Personalizar mapa
        </Button>
        <Button size="sm" disabled={busy || !ready} onClick={() => void exportPng(1920)}>
          <Download className="mr-2 h-4 w-4" /> PNG Web
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={busy || !ready}
          onClick={() => void exportPng(3000)}
        >
          <Download className="mr-2 h-4 w-4" /> PNG alta resolução
        </Button>
        {onShareImage && (
          <Button
            size="sm"
            variant="outline"
            disabled={busy || !ready}
            onClick={() => void share()}
            className="border-green-600/40 text-green-700 hover:bg-green-600/10 hover:text-green-700"
          >
            <Share2 className="mr-2 h-4 w-4" /> Compartilhar
          </Button>
        )}
        {busy && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
      </div>

      {panelOpen && (
        <div className="grid gap-4 rounded-xl border border-border bg-secondary/30 p-4 sm:grid-cols-3">
          <div>
            <Label className="text-xs uppercase text-muted-foreground">Cor da rota</Label>
            <div className="mt-2 flex flex-wrap gap-2">
              {LINE_COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  title={c.label}
                  onClick={() => setColor(c.value)}
                  style={{ backgroundColor: c.value }}
                  className={`h-7 w-7 rounded-full border-2 transition-transform ${
                    color === c.value ? "scale-110 border-foreground" : "border-transparent"
                  }`}
                />
              ))}
            </div>
          </div>
          <div>
            <Label htmlFor="line-w" className="text-xs uppercase text-muted-foreground">
              Espessura ({width}px)
            </Label>
            <input
              id="line-w"
              type="range"
              min={2}
              max={10}
              step={1}
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="mt-3 w-full accent-primary"
            />
          </div>
          <div>
            <Label className="text-xs uppercase text-muted-foreground">Estilo</Label>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => setTerrain(false)}
                className={`rounded-full border px-3 py-1 text-xs ${
                  !terrain ? "border-primary bg-primary text-primary-foreground" : "border-border"
                }`}
              >
                Rodoviário
              </button>
              <button
                type="button"
                onClick={() => setTerrain(true)}
                className={`rounded-full border px-3 py-1 text-xs ${
                  terrain ? "border-primary bg-primary text-primary-foreground" : "border-border"
                }`}
              >
                Relevo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function addMarker(
  maplibregl: typeof import("maplibre-gl").default,
  map: MapLibreMap,
  coord: [number, number],
  color: string,
  label: string,
) {
  const el = document.createElement("div");
  el.style.display = "flex";
  el.style.alignItems = "center";
  el.style.gap = "4px";
  const dot = document.createElement("span");
  dot.style.width = "14px";
  dot.style.height = "14px";
  dot.style.borderRadius = "999px";
  dot.style.background = color;
  dot.style.border = "3px solid #fff";
  dot.style.boxShadow = "0 1px 4px rgba(0,0,0,.35)";
  const tag = document.createElement("span");
  tag.textContent = label;
  tag.style.background = color;
  tag.style.color = "#fff";
  tag.style.fontSize = "11px";
  tag.style.fontWeight = "700";
  tag.style.padding = "2px 6px";
  tag.style.borderRadius = "6px";
  el.appendChild(dot);
  el.appendChild(tag);
  new maplibregl.Marker({ element: el }).setLngLat(coord).addTo(map);
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function truncate(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let t = text;
  while (t.length > 3 && ctx.measureText(`${t}…`).width > maxWidth) t = t.slice(0, -1);
  return `${t}…`;
}

function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

export default RoutePoster;
