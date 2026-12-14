import { createFileRoute, Link } from "@tanstack/react-router";
import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import { ArrowLeft, ChevronDown, Loader2, MapPin, Share2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { fetchRouteFileText } from "@/lib/routeDownload";
import { formatDuration, parseRouteFile, type GpxStats } from "@/lib/gpx";
import { fetchRoutePois, type Poi } from "@/lib/overpassPois";
import { buildRouteShareText } from "@/lib/shareRouteText";
import { toast } from "sonner";
import { canonicalLink } from "@/lib/seo";

const RouteLeafletMap = lazy(() => import("@/components/route-map/RouteLeafletMap"));

type RouteRow = {
  id: string;
  slug: string;
  title: string;
  region: string | null;
  difficulty: string | null;
  distance_km: number | null;
  elevation_m: number | null;
  gpx_path: string;
  author_name: string;
  created_at: string;
  vehicle?: string | null;
};

export const Route = createFileRoute("/rotas/$slug_/mapa")({
  head: ({ params }) => ({
    meta: [
      { title: `Mapa da rota ${params.slug} — GPS Rotas & Dicas` },
      {
        name: "description",
        content:
          "Mapa interativo com o traçado real do arquivo GPX/KML, distância, tempo e altimetria da rota.",
      },
      { property: "og:title", content: `Mapa da rota ${params.slug} — GPS Rotas & Dicas` },
      {
        property: "og:description",
        content: "Traçado real do GPX em mapa interativo com cidades e atrações do caminho.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink(`/rotas/${params.slug}/mapa`)],
  }),
  component: RouteMapPage,
});

function RouteMapPage() {
  const { slug } = Route.useParams();
  const [route, setRoute] = useState<RouteRow | null>(null);
  const [companions, setCompanions] = useState<string[]>([]);
  const [stats, setStats] = useState<GpxStats | null>(null);
  const [pois, setPois] = useState<Poi[]>([]);
  const [loadingPois, setLoadingPois] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showScrollHint, setShowScrollHint] = useState(false);

  useEffect(() => {
    function checkScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setShowScrollHint(docHeight > 24 && window.scrollY < 24);
    }
    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      const { data: r } = await supabase
        .from("routes")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (!r) {
        if (!cancelled) {
          setError("Rota não encontrada");
          setLoading(false);
        }
        return;
      }
      if (cancelled) return;
      setRoute(r as RouteRow);

      const { data: comps } = await supabase
        .rpc("get_route_companion_names", { _route_id: (r as RouteRow).id });
      if (!cancelled) setCompanions((comps ?? []).map((c) => c.name));

      const file = await fetchRouteFileText((r as RouteRow).gpx_path);
      if (cancelled) return;
      if (!file) {
        setError("Não foi possível ler o arquivo da rota");
        setLoading(false);
        return;
      }
      const parsed = parseRouteFile(file.text, file.ext);
      if (!parsed) {
        setError("Arquivo sem pontos válidos para desenhar o traçado");
        setLoading(false);
        return;
      }
      setStats(parsed);
      setLoading(false);
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  async function loadPois() {
    if (!stats) return;
    setLoadingPois(true);
    const found = await fetchRoutePois(stats.points);
    setPois(found);
    setLoadingPois(false);
    if (found.length === 0) toast.info("Nenhuma cidade ou atração encontrada agora");
  }

  async function share() {
    if (!route) return;
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = buildRouteShareText({
      title: route.title,
      url,
      region: route.region,
      distanceKm: stats ? Math.round(stats.distance_km * 10) / 10 : route.distance_km,
      elevationM: stats ? stats.elevation_m : route.elevation_m,
      difficulty: route.difficulty,
      rating: null,
      ratingCount: 0,
      vehicle: route.vehicle ?? null,
      companions,
    });
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ title: route.title, text });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  }

  const duration = formatDuration(stats?.duration_s ?? null);

  return (
    <main className="mx-auto w-full max-w-6xl min-w-0 px-4 py-8">
      <Link
        to="/rotas/$slug"
        params={{ slug }}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" /> Voltar para a rota
      </Link>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold sm:text-2xl md:text-3xl">
            {route?.title ?? "Mapa da rota"}
          </h1>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            {route?.region && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 shrink-0" /> {route.region}
              </span>
            )}
            {route?.difficulty && <Badge variant="secondary">{route.difficulty}</Badge>}
            {route?.vehicle && <Badge variant="outline">{route.vehicle}</Badge>}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => void loadPois()} disabled={!stats || loadingPois}>
            {loadingPois ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : null}
            Cidades e atrações
          </Button>
          <Button
            size="sm"
            onClick={() => void share()}
            className="bg-[#25D366] text-white hover:bg-[#128C7E]"
          >
            <Share2 className="mr-1 h-4 w-4" /> Compartilhar
          </Button>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-border bg-secondary/20">
        {loading ? (
          <div className="flex h-[48vh] items-center justify-center text-muted-foreground sm:h-[60vh]">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Lendo o arquivo da rota…
          </div>
        ) : error ? (
          <div className="flex h-[40vh] items-center justify-center px-4 text-center text-muted-foreground">
            {error}
          </div>
        ) : (
          <ClientOnly
            fallback={<div className="h-[48vh] w-full animate-pulse bg-muted sm:h-[60vh]" />}
          >
            <Suspense fallback={<div className="h-[48vh] w-full animate-pulse bg-muted sm:h-[60vh]" />}>
              <RouteLeafletMap
                points={stats!.points}
                pois={pois}
                className="h-[48vh] w-full sm:h-[60vh] md:h-[70vh]"
              />
            </Suspense>
          </ClientOnly>
        )}
      </div>

      {stats && (
        <section className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <Stat label="Distância" value={`${stats.distance_km.toFixed(1)} km`} />
          <Stat label="Tempo" value={duration ?? "Tempo não disponível no GPX"} />
          <Stat
            label="Altitude mín."
            value={stats.elevation_min_m != null ? `${stats.elevation_min_m} m` : "—"}
          />
          <Stat
            label="Altitude máx."
            value={stats.elevation_max_m != null ? `${stats.elevation_max_m} m` : "—"}
          />
          <Stat label="Ganho" value={`↑ ${stats.elevation_m} m`} />
          <Stat label="Perda" value={`↓ ${stats.elevation_loss_m} m`} />
        </section>
      )}

      {stats && (
        <p className="mt-3 text-xs text-muted-foreground">
          Traçado desenhado com {stats.points.length.toLocaleString("pt-BR")} pontos reais do
          arquivo, sem recálculo por API de navegação. Tiles: OpenStreetMap e OpenTopoMap.
        </p>
      )}

      {route && (
        <p className="mt-1 text-xs text-muted-foreground">
          Enviada por <strong>{route.author_name}</strong> em{" "}
          {new Date(route.created_at).toLocaleDateString("pt-BR")}
        </p>
      )}

      {companions.length > 0 && (
        <section className="mt-4 rounded-lg border border-border bg-secondary/20 p-4">
          <h2 className="flex items-center gap-2 text-sm font-semibold uppercase text-muted-foreground">
            <Users className="h-4 w-4 shrink-0" /> Participantes
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {companions.map((n) => (
              <span
                key={n}
                className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-sm text-accent"
              >
                {n}
              </span>
            ))}
          </div>
        </section>
      )}

      {showScrollHint && (
        <div className="fixed bottom-8 left-1/2 z-[9999] -translate-x-1/2 rounded-2xl bg-white/95 px-5 py-3 text-sm font-bold text-primary shadow-[0_12px_32px_rgba(0,0,0,0.25)] ring-2 ring-primary/20 backdrop-blur-sm sm:hidden">
          <span className="flex items-center gap-2">
            <ChevronDown className="h-5 w-5 animate-bounce text-accent" />
            Deslize para ver mais
          </span>
        </div>
      )}
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-card p-3">
      <p className="text-[11px] uppercase text-muted-foreground">{label}</p>
      <p className="truncate text-sm font-bold" title={value}>
        {value}
      </p>
    </div>
  );
}
