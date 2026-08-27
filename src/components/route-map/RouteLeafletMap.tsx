// Mapa interativo (Leaflet + OpenStreetMap) com o traçado real do GPX/KML.
// Este módulo só deve ser carregado no navegador (React.lazy dentro de ClientOnly).
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { GpxPoint } from "@/lib/gpx";
import type { Poi } from "@/lib/overpassPois";

type Props = {
  points: GpxPoint[];
  pois?: Poi[];
  className?: string;
};

function pinIcon(color: string, label: string) {
  return L.divIcon({
    className: "",
    html: `<div style="display:flex;align-items:center;gap:6px">
      <span style="width:16px;height:16px;border-radius:9999px;background:${color};border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)"></span>
      <span style="background:#fff;border-radius:6px;padding:1px 6px;font:600 11px/1.4 system-ui;color:#111;box-shadow:0 1px 4px rgba(0,0,0,.25)">${label}</span>
    </div>`,
    iconSize: [0, 0],
    iconAnchor: [8, 8],
  });
}

function dotIcon(color: string) {
  return L.divIcon({
    className: "",
    html: `<span style="display:block;width:10px;height:10px;border-radius:9999px;background:${color};border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4)"></span>`,
    iconSize: [10, 10],
    iconAnchor: [5, 5],
  });
}

export default function RouteLeafletMap({ points, pois = [], className }: Props) {
  const holder = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const cityLayer = useRef<L.LayerGroup | null>(null);
  const poiLayer = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!holder.current || mapRef.current || points.length < 2) return;

    const map = L.map(holder.current, { zoomControl: true, scrollWheelZoom: true });
    mapRef.current = map;

    const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    const topo = L.tileLayer("https://tile.opentopomap.org/{z}/{x}/{y}.png", {
      maxZoom: 17,
      attribution:
        'Mapa: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA), dados &copy; OpenStreetMap',
    });
    const satellite = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        attribution: "Imagens &copy; Esri, Maxar, Earthstar Geographics",
      },
    );

    const latlngs = points.map((p) => [p.lat, p.lon] as [number, number]);
    // Contorno branco por baixo + traçado colorido por cima.
    const track = L.layerGroup([
      L.polyline(latlngs, { color: "#ffffff", weight: 8, opacity: 0.9 }),
      L.polyline(latlngs, { color: "#1d4ed8", weight: 4, opacity: 1 }),
    ]).addTo(map);

    const start = points[0];
    const end = points[points.length - 1];
    L.marker([start.lat, start.lon], { icon: pinIcon("#16a34a", "Início") })
      .bindPopup(`Início<br>${start.lat.toFixed(5)}, ${start.lon.toFixed(5)}`)
      .addTo(map);
    L.marker([end.lat, end.lon], { icon: pinIcon("#dc2626", "Fim") })
      .bindPopup(`Fim<br>${end.lat.toFixed(5)}, ${end.lon.toFixed(5)}`)
      .addTo(map);

    cityLayer.current = L.layerGroup().addTo(map);
    poiLayer.current = L.layerGroup().addTo(map);

    const compactLayers = window.matchMedia("(max-width: 640px)").matches;
    L.control
      .layers(
        {
          "Ruas (OpenStreetMap)": osm,
          "Relevo (OpenTopoMap)": topo,
          Satélite: satellite,
        },
        {
          Rota: track,
          Cidades: cityLayer.current,
          Atrações: poiLayer.current,
        },
        { collapsed: compactLayers },
      )
      .addTo(map);
    L.control.scale({ imperial: false }).addTo(map);

    // Controle de tela cheia.
    const FsControl = L.Control.extend({
      onAdd() {
        const btn = L.DomUtil.create("a", "leaflet-bar leaflet-control leaflet-control-custom");
        btn.href = "#";
        btn.title = "Tela cheia";
        btn.style.cssText =
          "width:30px;height:30px;line-height:30px;text-align:center;background:#fff;font-size:15px";
        btn.innerHTML = "⛶";
        L.DomEvent.on(btn, "click", (e) => {
          L.DomEvent.stop(e);
          const el = holder.current?.parentElement ?? holder.current;
          if (!document.fullscreenElement) void el?.requestFullscreen?.();
          else void document.exitFullscreen();
          setTimeout(() => map.invalidateSize(), 300);
        });
        return btn;
      },
    });
    new FsControl({ position: "topleft" }).addTo(map);

    // Coordenadas do cursor.
    const CoordControl = L.Control.extend({
      onAdd() {
        const box = L.DomUtil.create("div", "leaflet-control");
        box.style.cssText =
          "background:rgba(255,255,255,.9);padding:2px 8px;font:500 11px/1.6 system-ui;color:#111;border-radius:4px";
        box.textContent = "—";
        map.on("mousemove", (ev: L.LeafletMouseEvent) => {
          box.textContent = `${ev.latlng.lat.toFixed(5)}, ${ev.latlng.lng.toFixed(5)}`;
        });
        return box;
      },
    });
    new CoordControl({ position: "bottomleft" }).addTo(map);

    map.fitBounds(L.latLngBounds(latlngs), { padding: [24, 24] });

    return () => {
      map.remove();
      mapRef.current = null;
      cityLayer.current = null;
      poiLayer.current = null;
    };
  }, [points]);

  // Cidades e atrações em camadas próprias, cada uma na coordenada real.
  useEffect(() => {
    const cities = cityLayer.current;
    const attractions = poiLayer.current;
    if (!cities || !attractions) return;
    cities.clearLayers();
    attractions.clearLayers();
    for (const p of pois) {
      const target = p.kind === "city" ? cities : attractions;
      L.marker([p.lat, p.lon], {
        icon: dotIcon(p.kind === "city" ? "#0ea5e9" : "#f59e0b"),
      })
        .bindTooltip(p.name, { permanent: true, direction: "right", offset: [8, 0] })
        .bindPopup(`${p.name}<br>${p.lat.toFixed(5)}, ${p.lon.toFixed(5)}`)
        .addTo(target);
    }
  }, [pois]);

  return (
    <>
      <style>{`
        .route-leaflet-map .leaflet-control-layers {
          background: rgba(255, 255, 255, 0.96) !important;
          border-radius: 8px !important;
          box-shadow: 0 2px 8px rgba(0,0,0,0.25) !important;
        }
        @media (max-width: 640px) {
          .route-leaflet-map .leaflet-top.leaflet-right {
            top: 8px !important;
            right: 8px !important;
          }
          .route-leaflet-map .leaflet-control-layers {
            margin: 0 !important;
            max-width: 170px !important;
            font-size: 11px !important;
            line-height: 1.35 !important;
          }
          .route-leaflet-map .leaflet-control-layers:not(.leaflet-control-layers-expanded) {
            width: 34px !important;
            height: 34px !important;
            padding: 0 !important;
          }
          .route-leaflet-map .leaflet-control-layers-expanded {
            padding: 6px 8px !important;
          }
          .route-leaflet-map .leaflet-control-layers-list label {
            display: flex !important;
            align-items: center !important;
            gap: 4px !important;
            margin-bottom: 2px !important;
          }
          .route-leaflet-map .leaflet-control-layers-separator {
            margin: 4px 0 !important;
          }
          .route-leaflet-map .leaflet-control-layers-base input,
          .route-leaflet-map .leaflet-control-layers-overlays input {
            margin: 0 4px 0 0 !important;
          }
          .route-leaflet-map .leaflet-control-mouseposition,
          .route-leaflet-map .leaflet-bottom.leaflet-left {
            display: none !important;
          }
        }
      `}</style>
      <div ref={holder} className={`route-leaflet-map ${className ?? ""}`} />
    </>
  );
}
