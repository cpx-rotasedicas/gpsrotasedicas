import { signRouteFile } from "@/lib/routeFiles.functions";
import { RIDING_GROUP_INVITE_URL } from "@/lib/ridingGroupShare";
import { getPublicRoutes } from "@/lib/publicData.functions";
import { breadcrumbJsonLd, canonicalLink } from "@/lib/seo";
import { PHOTO_MAX_MB, uploadRouteMedia, validateImage, validateVideo, validateYouTube } from "@/lib/routeMedia";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Calendar,
  MapPin,
  Upload,
  Route as RouteIcon,
  Search,
  Download,
  MessageSquare,
  Sparkles,
  LogIn,
  X,
  Bike,
  Car,
  Share2,
  Map as MapIcon,
  Users,
} from "lucide-react";



type Vehicle = "moto" | "bike" | "carro";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.893c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

import motoIconAsset from "@/assets/moto-icon.png.asset.json";


function MotoIcon({ className }: { className?: string }) {
  return (
    <img
      src={motoIconAsset.url}
      alt="Moto"
      className={className}
      style={{ objectFit: "contain" }}
    />
  );
}


const VEHICLE_OPTIONS: { value: Vehicle; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { value: "moto", label: "Moto", Icon: MotoIcon },
  { value: "bike", label: "Bicicleta", Icon: Bike },
  { value: "carro", label: "Carro", Icon: Car },
];

function VehicleIcon({ vehicle, className }: { vehicle: Vehicle; className?: string }) {
  const opt = VEHICLE_OPTIONS.find((v) => v.value === vehicle) ?? VEHICLE_OPTIONS[0];
  const Icon = opt.Icon;
  return <Icon className={className} />;
}

/** Na lista, mostra a data do rolé quando ela consta do slug; senão mantém a região. */
function RouteDateOrRegion({ slug, region }: { slug: string; region: string | null }) {
  const rideDate = rideDateFromSlug(slug);
  if (rideDate) {
    return (
      <span className="inline-flex items-center gap-1">
        <Calendar className="h-3 w-3" /> {rideDate}
      </span>
    );
  }
  if (!region) return null;
  return (
    <span className="inline-flex items-center gap-1">
      <MapPin className="h-3 w-3" /> {region}
    </span>
  );
}



import { Button } from "@/components/ui/button";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import garminMapPreview from "@/assets/garmin-map-preview.jpg";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { rideDateFromSlug, uniqueSlug } from "@/lib/slug";
import { LEVEL_OPTIONS, normalizeLevel, type RouteLevel } from "@/lib/routeLevel";
import { useAuth } from "@/lib/useAuth";
import { parseRouteFile, downsample, encodePolyline } from "@/lib/gpx";
import { downloadRouteAs } from "@/lib/routeDownload";
import { buildRouteShareText } from "@/lib/shareRouteText";
import { uploadRouteShareCard } from "@/lib/routeShareCard";
import { CompanionPicker, MAX_COMPANIONS, type Companion } from "@/components/CompanionPicker";

import { StarRating } from "@/components/StarRating";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type RouteRow = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  region: string | null;
  difficulty: string | null;
  distance_km: number | null;
  elevation_m: number | null;
  gpx_path: string;
  image_path: string | null;
  author_name: string;
  user_id: string | null;
  created_at: string;
  vehicle: Vehicle | null;
  route_comments: { count: number }[];
  route_companions?: { name: string }[];
};


type RouteWithImage = RouteRow & {
  image_url: string | null;
  comment_count: number;
  avg_rating: number;
  rating_count: number;
};

export const Route = createFileRoute("/rotas/")({
  head: () => ({
    meta: [
      { title: "Rotas GPX — Baixe, compartilhe e comente roteiros para GPS | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Comunidade de rotas GPX para motociclistas e viajantes. Baixe arquivos para o seu Garmin, envie suas próprias rotas e deixe comentários.",
      },
    ],
    links: [canonicalLink("/rotas")],
    scripts: [breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Rotas GPX", path: "/rotas" }])],
  }),
  // SSR: a lista já vem no HTML inicial (SEO, sem "Carregando…").
  loader: async () => {
    try {
      return { initialRoutes: await getPublicRoutes() };
    } catch {
      return { initialRoutes: [] };
    }
  },
  component: RotasPage,
});

function RouteSummary({ title, description, slug }: { title: string; description: string | null; slug: string }) {
  const text = useRef<HTMLDivElement>(null);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    const el = text.current;
    if (!el) return;
    const measure = () => setHasMore(el.scrollHeight > el.clientHeight + 1);
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    document.fonts.addEventListener("loadingdone", measure);
    measure();
    return () => {
      resize.disconnect();
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, [description]);

  return (
    <div className="min-w-0" data-route-summary>
      <CardDescription ref={text} className="h-[6.25rem] line-clamp-5 break-words whitespace-pre-line leading-5">
        {description?.trim() || "Roteiro sem resumo."}
      </CardDescription>
      <div className="flex h-10 items-center">
        {hasMore && description && (
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="inline-flex min-h-10 items-center gap-1.5 rounded text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-label={`Ver mais: ${title}`}
              >
                Ver mais <span aria-hidden="true">→</span>
              </button>
            </DialogTrigger>
            <DialogContent className="w-[calc(100%-2rem)] gap-3 rounded-xl">
              <DialogHeader className="pr-6">
                <p className="text-sm font-semibold text-primary">Resumo do roteiro</p>
                <DialogTitle className="break-words leading-snug">{title}</DialogTitle>
              </DialogHeader>
              <DialogDescription className="max-h-[55dvh] overflow-y-auto whitespace-pre-wrap break-words pr-2 text-left leading-relaxed" tabIndex={0}>
                {description}
              </DialogDescription>
              <DialogFooter>
                <Button asChild>
                  <Link to="/rotas/$slug" params={{ slug }}>
                    Ver roteiro completo <span aria-hidden="true">→</span>
                  </Link>
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}

function RotasPage() {
  const { initialRoutes } = Route.useLoaderData();
  const navigate = useNavigate();
  const { user, signInGoogle } = useAuth();
  const [routes, setRoutes] = useState<RouteWithImage[]>(initialRoutes);
  const [loading, setLoading] = useState(initialRoutes.length === 0);
  const [query, setQuery] = useState("");
  const [openUpload, setOpenUpload] = useState(false);
  const [lightbox, setLightbox] = useState<{ url: string; title: string } | null>(null);
  const [level, setLevel] = useState<RouteLevel | "todos">("todos");


  async function load(showLoading = true) {
    if (showLoading) setLoading(true);
    const [routesRes, ratingsRes] = await Promise.all([
      supabase
        .from("routes")
        .select("*, route_comments(count), route_companions(name)")
        .order("created_at", { ascending: false }),
      supabase.from("route_comments").select("route_id, rating").not("rating", "is", null),
    ]);
    const { data, error } = routesRes;
    if (error) {
      toast.error("Erro ao carregar rotas");
    } else {
      const ratingsByRoute = new Map<string, number[]>();
      ((ratingsRes.data ?? []) as Array<{ route_id: string; rating: number | null }>).forEach((c) => {
        if (c.rating == null) return;
        const arr = ratingsByRoute.get(c.route_id) ?? [];
        arr.push(c.rating);
        ratingsByRoute.set(c.route_id, arr);
      });
      const rows = (data ?? []) as unknown as RouteRow[];
      const withImgs = await Promise.all(
        rows.map(async (r) => {
          let image_url: string | null = null;
          if (r.image_path) {
            try {
              const signed = await signRouteFile({ data: { path: r.image_path, expiresIn: 3600 } });
              image_url = signed.signedUrl;
            } catch {
              image_url = null;
            }
          }
          const ratings = ratingsByRoute.get(r.id) ?? [];
          const avg_rating =
            ratings.length > 0 ? ratings.reduce((s, n) => s + n, 0) / ratings.length : 0;
          return {
            ...r,
            image_url,
            comment_count: r.route_comments?.[0]?.count ?? 0,
            avg_rating,
            rating_count: ratings.length,
          };
        }),
      );
      setRoutes(withImgs);
    }
    setLoading(false);
  }


  useEffect(() => {
    // Atualiza em segundo plano (URLs assinadas das imagens) sem esconder
    // a lista que já veio do servidor.
    void load(initialRoutes.length === 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = routes.filter((r) => {
    if (level !== "todos" && normalizeLevel(r.difficulty) !== level) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      r.title.toLowerCase().includes(q) ||
      (r.region ?? "").toLowerCase().includes(q) ||
      (r.description ?? "").toLowerCase().includes(q)
    );
  });


  function requireAuth(action: string): boolean {
    if (user) return true;
    toast.info(`Entre com sua conta Google para ${action}`, {
      action: { label: "Entrar", onClick: () => void signInGoogle() },
    });
    return false;
  }

  async function download(path: string, slug: string, fmt: "gpx" | "kml") {
    await downloadRouteAs(path, slug, fmt);
  }

  async function shareRouteLink(r: RouteWithImage) {
    const url = `${window.location.origin}/rotas/${r.slug}`;
    const names = (r.route_companions ?? []).map((c) => c.name).filter(Boolean);
    const base = {
      title: r.title,
      url,
      region: r.region,
      distanceKm: r.distance_km,
      elevationM: r.elevation_m,
      difficulty: r.difficulty,
      rating: r.avg_rating,
      ratingCount: r.rating_count,
      vehicle: r.vehicle,
      companions: names,
    };
    const text = buildRouteShareText(base);

    // Gera/atualiza o cartão de preview (mapa em cima, dados embaixo) que o
    // endpoint /api/rota-share-image serve como og:image. Só o autor consegue
    // gravar no Storage; uma falha aqui nunca impede o compartilhamento.
    if (user && r.user_id === user.id) {
      await uploadRouteShareCard({
        userId: r.user_id,
        routeId: r.id,
        slug: r.slug,
        title: r.title,
        region: r.region,
        distanceKm: r.distance_km,
        elevationM: r.elevation_m,
        difficulty: r.difficulty,
        rating: r.rating_count > 0 ? r.avg_rating : null,
        ratingCount: r.rating_count,
        imageUrl: r.image_url,
      });
    }

    // Compartilha o LINK em texto (sem imagem anexa) para o WhatsApp montar
    // o preview da rota (mapa, título e descrição) a partir das tags og:*.
    try {
      if (typeof navigator !== "undefined" && "share" in navigator) {
        await navigator.share({ title: r.title, text });
        return;
      }
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") return;
      console.error(e);
    }

    // Fallback: abre o WhatsApp Web com os dados em texto (inclui o link).
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
    );
  }


  function openUploadIfAuth() {
    if (!requireAuth("enviar uma rota")) return;
    setOpenUpload(true);
  }

  const communityActionClass = "flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl bg-white px-1 py-2 text-xs font-semibold text-slate-900 shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:flex-row sm:gap-2 sm:px-3 sm:text-sm";

  return (
    <>
      {/* COMMUNITY MINI-CTA */}
      <section className="border-b border-border py-4 sm:py-6" aria-labelledby="comunidade-rotas-titulo">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl bg-[image:var(--gradient-primary)] px-4 py-5 text-white shadow-md sm:px-8 sm:py-7">
            <div className="mb-4 flex items-center justify-center gap-2">
              <Sparkles aria-hidden="true" className="h-5 w-5 shrink-0 text-white/90" />
              <h2 id="comunidade-rotas-titulo" className="text-base font-bold sm:text-xl">Comunidade ativa de viajantes</h2>
            </div>
            <div className="mx-auto grid max-w-2xl grid-cols-3 gap-2 sm:gap-3">
              <button type="button" className={communityActionClass} onClick={openUploadIfAuth}>
                <Upload aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-700 sm:h-5 sm:w-5" /> Envie
              </button>
              <button
                type="button"
                className={communityActionClass}
                onClick={() => document.getElementById('lista-rotas')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Download aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-700 sm:h-5 sm:w-5" /> Baixe
              </button>
              <button
                type="button"
                className={communityActionClass}
                onClick={() => document.getElementById('lista-rotas')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <MessageSquare aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-700 sm:h-5 sm:w-5" /> Comente
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto flex justify-center px-4 py-4">
        <Button asChild size="sm" className="bg-success text-success-foreground hover:bg-success/90">
          <a href={RIDING_GROUP_INVITE_URL} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="mr-2 h-4 w-4" /> Entrar no grupo do WhatsApp
          </a>
        </Button>
      </div>

      {/* HERO */}
      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">Comunidade</p>
              <h1 className="mt-2 text-3xl font-bold md:text-5xl">Rotas GPX</h1>
              <p className="mt-3 text-muted-foreground md:text-lg">
                <strong>Visualize ROTAS INCRÍVEIS.</strong> Baixe rotas no formato <strong>.gpx</strong>&nbsp;ou .kml, envie seus próprios trajetos
                e comente os roteiros na comunidade. Inclua os amigos que estiveram com você no roteiro.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={openUploadIfAuth}
              >
                <Upload className="mr-2 h-4 w-4" /> Enviar rota
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={openUpload} onOpenChange={setOpenUpload}>
        <UploadDialog
          onSuccess={() => {
            setOpenUpload(false);
            void load();
          }}
        />
      </Dialog>

      {/* LIST */}
      <section id="lista-rotas" className="container mx-auto px-4 py-12">
        <div className="mb-8 rounded-2xl border border-primary/30 bg-primary/5 p-4 shadow-sm ring-1 ring-primary/10 sm:p-6" aria-labelledby="busca-rotas-titulo">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 id="busca-rotas-titulo" className="text-lg font-bold text-foreground sm:text-xl">Encontre seu próximo roteiro</h2>
            <p className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "rota" : "rotas"}
            </p>
          </div>
          <label htmlFor="busca-rotas" className="mb-2 block text-sm font-semibold text-foreground">Buscar rotas</label>
          <div className="relative">
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
            <Input
              id="busca-rotas"
              type="search"
              placeholder="Buscar por título, região..."
              className="h-12 rounded-xl border-primary/35 bg-background pl-12 text-base focus-visible:ring-2 focus-visible:ring-primary"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <fieldset className="mt-4 min-w-0">
            <legend className="mb-2 text-sm font-semibold text-foreground">Filtrar por nível</legend>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={level === "todos"}
                onClick={() => setLevel("todos")}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  level === "todos"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-primary/30 bg-background text-foreground hover:bg-primary/10"
                }`}
              >
                Todos
              </button>
              {LEVEL_OPTIONS.map((l) => (
                <button
                  key={l.value}
                  type="button"
                  title={l.hint}
                  aria-pressed={level === l.value}
                  onClick={() => setLevel(l.value)}
                  className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    level === l.value
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-primary/30 bg-background text-foreground hover:bg-primary/10"
                  }`}
                >
                  {l.value}
                </button>
              ))}
            </div>
          </fieldset>
        </div>


        {loading ? (
          <p className="text-muted-foreground">Carregando rotas...</p>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-secondary/30 p-10 text-center">
            <RouteIcon className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-3 font-semibold">Nenhuma rota ainda</p>
            <p className="text-sm text-muted-foreground">
              Seja o primeiro a compartilhar um roteiro com a comunidade.
            </p>
            <Button
              className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={openUploadIfAuth}
            >
              <Upload className="mr-2 h-4 w-4" /> Enviar a primeira rota
            </Button>
          </div>
        ) : (
          <div className="grid auto-rows-fr gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {filtered.map((r) => (
              <Card key={r.id} className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
                <div className="relative">
                  {r.image_url ? (
                    <button
                      type="button"
                      onClick={() => setLightbox({ url: r.image_url!, title: r.title })}
                      className="block w-full focus:outline-none"
                    >
                      <img
                        src={r.image_url}
                        alt={`Foto da rota ${r.title}`}
                        loading="lazy"
                        className="aspect-[16/9] w-full cursor-zoom-in object-cover transition-opacity hover:opacity-90"
                      />
                    </button>
                  ) : (
                    <div className="flex aspect-[16/9] w-full items-center justify-center bg-secondary/50 text-muted-foreground">
                      <RouteIcon className="h-10 w-10 opacity-40" />
                    </div>
                  )}
                  <div
                    className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-xs font-medium text-foreground shadow-sm backdrop-blur"
                    title={VEHICLE_OPTIONS.find((v) => v.value === (r.vehicle ?? "moto"))?.label}
                  >
                    <VehicleIcon vehicle={(r.vehicle as Vehicle) ?? "moto"} className="h-4 w-4" />
                  </div>
                </div>
                <CardHeader className="pb-2 sm:pb-6 lg:p-3 xl:p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <RouteDateOrRegion slug={r.slug} region={r.region} />
                      {r.difficulty && (
                        <Badge
                          variant="secondary"
                          className={
                            LEVEL_OPTIONS.find((l) => l.value === normalizeLevel(r.difficulty))?.className ?? ""
                          }
                        >
                          {normalizeLevel(r.difficulty) ?? r.difficulty}
                        </Badge>
                      )}

                    </div>
                    <button
                      type="button"
                      onClick={() => void shareRouteLink(r)}
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#25D366] text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white"
                      title="Compartilhar rota"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                  <CardTitle className="mt-2 text-base leading-snug break-words sm:text-lg md:text-xl lg:text-base xl:text-lg">
                    <Link to="/rotas/$slug" params={{ slug: r.slug }} className="hover:text-primary">
                      {r.title}
                    </Link>
                  </CardTitle>
                  {r.rating_count > 0 ? (
                    <div className="mt-1 flex items-center gap-1.5">
                      <StarRating value={r.avg_rating} readOnly size="sm" />
                      <span className="text-xs font-semibold text-foreground">
                        {r.avg_rating.toFixed(1)}
                      </span>
                      <span className="text-xs text-muted-foreground">({r.rating_count})</span>
                    </div>
                  ) : (
                    <div className="mt-1 flex items-center gap-1.5">
                      <StarRating value={0} readOnly size="sm" />
                      <span className="text-xs text-muted-foreground">Sem avaliações</span>
                    </div>
                  )}
                  {(r.route_companions ?? []).length > 0 && (
                    <div className="mt-2 flex min-w-0 flex-wrap items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/5 px-2 py-1.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase text-muted-foreground">
                        <Users className="h-3.5 w-3.5 shrink-0" /> Com
                      </span>
                      {(r.route_companions ?? []).map((c, i) => (
                        <span
                          key={`${r.id}-comp-${i}`}
                          className="inline-flex max-w-[9rem] truncate rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent"
                        >
                          {c.name}
                        </span>
                      ))}
                    </div>
                  )}
                  <Link
                    to="/rotas/$slug/mapa"
                    params={{ slug: r.slug }}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-sky-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-900/20 ring-1 ring-sky-400/50 transition hover:from-sky-500 hover:to-sky-400 hover:shadow-lg hover:shadow-sky-900/25"
                    title="Ver mapa interativo da rota"
                  >
                    <MapIcon className="h-5 w-5" /> Ver mapa interativo
                  </Link>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Link
                      to="/rotas/$slug"
                      params={{ slug: r.slug }}
                      className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary hover:bg-primary/20"
                    >
                      <RouteIcon aria-hidden="true" className="h-3 w-3 shrink-0" /> Ver roteiro completo
                    </Link>
                    <button
                      type="button"
                      onClick={() => void download(r.gpx_path, r.slug, "gpx")}
                      className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground hover:bg-secondary/80"
                    >
                      <Download className="h-3 w-3" /> Baixar
                    </button>
                    <button
                      type="button"
                      onClick={() => void navigate({ to: "/rotas/$slug", params: { slug: r.slug }, hash: "comentarios" })}
                      className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground hover:bg-secondary/80"
                    >
                      <MessageSquare className="h-3 w-3" /> Comentar
                    </button>
                    <button
                      type="button"
                      onClick={() => void shareRouteLink(r)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#25D366] px-2 py-0.5 text-xs font-medium text-white hover:bg-[#128C7E]"
                      title="Compartilhar rota no WhatsApp"
                    >
                      <WhatsAppIcon className="h-3 w-3" /> Compartilhar
                    </button>
                  </div>
                  <RouteSummary title={r.title} description={r.description} slug={r.slug} />
                  <div className="mt-1 flex flex-wrap gap-3 text-xs text-muted-foreground sm:hidden">
                    {r.distance_km != null && (
                      <span className="inline-flex items-center gap-1">
                        <RouteIcon className="h-3 w-3" /> {r.distance_km} km
                      </span>
                    )}
                    {r.elevation_m != null && (
                      <span className="inline-flex items-center gap-1">↑ {r.elevation_m} m</span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <MessageSquare className="h-3 w-3" /> {r.comment_count}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="mt-auto hidden space-y-3 text-sm sm:block">
                  <div className="flex flex-wrap gap-4 text-muted-foreground">
                    {r.distance_km != null && (
                      <span className="inline-flex items-center gap-1">
                        <RouteIcon className="h-3.5 w-3.5" /> {r.distance_km} km
                      </span>
                    )}
                    {r.elevation_m != null && (
                      <span className="inline-flex items-center gap-1" title="Ganho de elevação">
                        ↑ {r.elevation_m} m
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => void navigate({ to: "/rotas/$slug", params: { slug: r.slug }, hash: "comentarios" })}
                      className="inline-flex items-center gap-1 hover:text-primary"
                      title="Ver comentários"
                    >
                      <MessageSquare className="h-3.5 w-3.5" /> {r.comment_count}
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-xs text-muted-foreground">por {r.author_name}</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(r.created_at).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="sm" variant="outline" title="Baixar rota">
                          <Download className="mr-1 h-3.5 w-3.5" /> Baixar
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => void download(r.gpx_path, r.slug, "gpx")}>
                          Exportar como .gpx
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => void download(r.gpx_path, r.slug, "kml")}>
                          Exportar como .kml
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
                <div className="mt-auto flex items-center justify-between border-t border-border px-4 py-2 sm:hidden">
                  <span className="text-[11px] text-muted-foreground">{new Date(r.created_at).toLocaleDateString("pt-BR")}</span>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" title="Baixar rota">
                        <Download className="mr-1 h-3 w-3" /> Baixar
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => void download(r.gpx_path, r.slug, "gpx")}>
                        Exportar como .gpx
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => void download(r.gpx_path, r.slug, "kml")}>
                        Exportar como .kml
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* LIGHTBOX */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(null);
            }}
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightbox.url}
            alt={lightbox.title}
            className="max-h-[90vh] max-w-[95vw] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

function UploadDialog({ onSuccess }: { onSuccess: () => void }) {
  const { user } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [autoImagePath, setAutoImagePath] = useState<string | null>(null);
  const [places, setPlaces] = useState<string[]>([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    region: "",
    difficulty: "Fácil" as RouteLevel | string,
    distance_km: "",
    elevation_m: "",
    author_name: "",
    vehicle: "moto" as Vehicle,
  });
  const [file, setFile] = useState<File | null>(null);
  const [filePoints, setFilePoints] = useState<number>(0);
  const [companions, setCompanions] = useState<Companion[]>([]);


  function downloadSelectedFile() {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function clearSelectedFile() {
    setFile(null);
    setFilePoints(0);
    setPlaces([]);
    setAutoImagePath(null);
    setForm((s) => ({ ...s, distance_km: "", elevation_m: "" }));
    const input = document.getElementById("file") as HTMLInputElement | null;
    if (input) input.value = "";
  }
  const [photo, setPhoto] = useState<File | null>(null);
  const [photo2, setPhoto2] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);
  const [youtube, setYoutube] = useState("");

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }




  async function handleFile(f: File | null) {
    setFile(f);
    setFilePoints(0);
    setAutoImagePath(null);
    setPlaces([]);
    if (!f) return;
    const ext = f.name.toLowerCase().endsWith(".kml") ? "kml" : f.name.toLowerCase().endsWith(".gpx") ? "gpx" : "";
    if (!ext) {
      toast.error("O arquivo precisa ter extensão .gpx ou .kml");
      return;
    }
    setExtracting(true);
    try {
      const xml = await f.text();
      const stats = parseRouteFile(xml, ext);
      if (!stats) {
        toast.error(`Não foi possível ler os pontos do .${ext}`);
        return;
      }
      // Pre-fill numeric stats from client-side parsing
      setForm((s) => ({
        ...s,
        distance_km: String(stats.distance_km),
        elevation_m: String(stats.elevation_m),
        title: s.title || (f.name.replace(/\.(gpx|kml)$/i, "").slice(0, 80)),
      }));
      setFilePoints(stats.points.length);

      // Call AI extraction (map image + places + summary)
      const sample = downsample(stats.points, 80);
      const encoded = encodePolyline(downsample(stats.points, 300));
      const slug = uniqueSlug(form.title || f.name.replace(/\.(gpx|kml)$/i, ""));
      const res = await fetch("/api/extract-route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          encodedPolyline: encoded,
          samplePoints: sample.map((p) => ({ lat: p.lat, lon: p.lon })),
        }),
      });
      if (res.ok) {
        const j = (await res.json()) as {
          imagePath?: string;
          places?: string[];
          region?: string | null;
          summary?: string;
        };
        if (j.imagePath) setAutoImagePath(j.imagePath);
        if (j.places) setPlaces(j.places);
        setForm((s) => ({
          ...s,
          region: s.region || j.region || "",
          description:
            s.description ||
            [j.summary, j.places && j.places.length ? `Locais: ${j.places.join(" → ")}` : ""]
              .filter(Boolean)
              .join("\n\n"),
        }));
        toast.success("Dados extraídos automaticamente ✨");
      } else {
        toast.warning("Distância e elevação calculadas. Não foi possível gerar o mapa automático.");
      }
    } catch (e) {
      console.error(e);
      toast.error("Erro ao analisar arquivo");
    } finally {
      setExtracting(false);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      toast.error("Faça login com Google");
      return;
    }
    if (!file) {
      toast.error("Selecione um arquivo .gpx ou .kml");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Arquivo muito grande (máx. 10MB)");
      return;
    }
    if (!form.title.trim()) {
      toast.error("Preencha o título");
      return;
    }
    {
      const errs = [
        photo ? validateImage(photo, PHOTO_MAX_MB, "Foto 1") : null,
        photo2 ? validateImage(photo2, PHOTO_MAX_MB, "Foto 2") : null,
        video ? validateVideo(video) : null,
        validateYouTube(youtube),
      ].filter(Boolean);
      if (errs.length) {
        toast.error(errs[0] as string);
        return;
      }
    }

    setSubmitting(true);
    try {
      const slug = uniqueSlug(form.title);
      const fileExt = file.name.toLowerCase().endsWith(".kml") ? "kml" : "gpx";
      const path = `${user.id}/${slug}.${fileExt}`;
      const contentType =
        fileExt === "kml" ? "application/vnd.google-earth.kml+xml" : "application/gpx+xml";
      const { error: upErr } = await supabase.storage
        .from("gpx-files")
        .upload(path, file, { contentType });
      if (upErr) throw upErr;

      let image_path: string | null = autoImagePath;
      if (photo) image_path = await uploadRouteMedia(user.id, "photos", `${slug}-1`, photo);
      const image2_path = photo2 ? await uploadRouteMedia(user.id, "photos", `${slug}-2`, photo2) : null;
      const video_path = video ? await uploadRouteMedia(user.id, "videos", slug, video) : null;

      const authorName =
        form.author_name.trim() ||
        (user.user_metadata?.full_name as string | undefined) ||
        (user.user_metadata?.name as string | undefined) ||
        (user.email ?? "Anônimo");

      const { data: inserted, error: insErr } = await supabase
        .from("routes")
        .insert({
          slug,
          title: form.title.trim().slice(0, 200),
          description: form.description.trim().slice(0, 2000) || null,
          region: form.region.trim().slice(0, 120) || null,
          difficulty: form.difficulty || null,
          distance_km: form.distance_km ? Number(form.distance_km) : null,
          elevation_m: form.elevation_m ? Number(form.elevation_m) : null,
          gpx_path: path,
          image_path,
          image2_path,
          video_path,
          youtube_url: youtube.trim() || null,
          author_name: authorName.slice(0, 80),
          user_id: user.id,
          vehicle: form.vehicle,
        })
        .select("id")
        .single();
      if (insErr) throw insErr;

      // Gera o cartão de preview do link (mapa em cima, dados embaixo) para o
      // WhatsApp já montar o preview no primeiro compartilhamento. Falhas não
      // impedem a publicação: o endpoint cai na capa redimensionada.
      if (inserted && image_path) {
        try {
          const signed = await signRouteFile({ data: { path: image_path, expiresIn: 300 } });
          await uploadRouteShareCard({
            userId: user.id,
            routeId: inserted.id,
            slug,
            title: form.title.trim().slice(0, 200),
            region: form.region.trim().slice(0, 120) || null,
            distanceKm: form.distance_km ? Number(form.distance_km) : null,
            elevationM: form.elevation_m ? Number(form.elevation_m) : null,
            difficulty: form.difficulty || null,
            rating: null,
            ratingCount: 0,
            imageUrl: signed.signedUrl,
          });
        } catch (cardErr) {
          console.warn("Cartão de preview não gerado:", cardErr);
        }
      }

      if (inserted && companions.length > 0) {
        const rows = await Promise.all(
          companions.slice(0, MAX_COMPANIONS).map(async (c, i) => ({
            route_id: inserted.id,
            name: c.name.slice(0, 80),
            phone: c.phone ? c.phone.slice(0, 20) : null,
            avatar_path: c.avatar_file
              ? await uploadRouteMedia(user.id, "avatars", `${slug}-${i}`, c.avatar_file).catch(() => null)
              : null,
          })),
        );
        const { error: compErr } = await supabase.from("route_companions").insert(rows);
        if (compErr) {
          console.error(compErr);
          toast.warning("Rota publicada, mas não foi possível salvar as marcações");
        }
      }


      toast.success("Rota publicada!");
      onSuccess();
    } catch (err) {
      console.error(err);
      toast.error("Não foi possível enviar a rota");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Enviar uma rota (GPX ou KML)</DialogTitle>
      </DialogHeader>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label htmlFor="file">Arquivo .gpx ou .kml *</Label>
          <Input
            id="file"
            type="file"
            accept=".gpx,.kml,application/gpx+xml,application/vnd.google-earth.kml+xml"
            onChange={(e) => void handleFile(e.target.files?.[0] ?? null)}
            required
          />
          <p className="mt-1 text-xs text-muted-foreground">
            {extracting ? (
              <span className="inline-flex items-center gap-1 text-accent">
                <Sparkles className="h-3 w-3 animate-pulse" /> Extraindo informações com IA...
              </span>
            ) : (
              "Distância, elevação e mapa serão pré-preenchidos automaticamente. Máx. 10MB."
            )}
          </p>
          {places.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {places.map((p) => (
                <Badge key={p} variant="secondary" className="text-xs">
                  {p}
                </Badge>
              ))}
            </div>
          )}
          {file && (
            <div className="mt-3 rounded-md border border-border bg-muted/40 p-3 text-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate font-medium" title={file.name}>{file.name}</div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {(file.size / 1024).toFixed(1)} KB · {file.name.toLowerCase().endsWith(".kml") ? "KML" : "GPX"}
                    {filePoints > 0 && ` · ${filePoints} pontos`}
                  </div>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button type="button" size="sm" variant="secondary" onClick={downloadSelectedFile}>
                    <Download className="mr-1 h-4 w-4" /> Baixar
                  </Button>
                  <Button type="button" size="sm" variant="ghost" onClick={clearSelectedFile} aria-label="Trocar arquivo">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              {(form.distance_km || form.elevation_m) && (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-md bg-background p-2 text-center">
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Distância</div>
                    <div className="text-lg font-semibold">{form.distance_km || "—"} km</div>
                  </div>
                  <div className="rounded-md bg-background p-2 text-center">
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">Elevação</div>
                    <div className="text-lg font-semibold">{form.elevation_m || "—"} m</div>
                  </div>
                </div>
              )}
              <p className="mt-2 text-xs text-muted-foreground">
                Baixe para conferir se é o arquivo correto antes de publicar.
              </p>
            </div>
          )}
        </div>


        <div>
          <Label htmlFor="title">Título *</Label>
          <Input
            id="title"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            maxLength={200}
            required
          />
        </div>
        <div>
          <Label htmlFor="description">Descrição</Label>
          <Textarea
            id="description"
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            maxLength={2000}
            rows={4}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="region">Região</Label>
            <Input
              id="region"
              value={form.region}
              onChange={(e) => update("region", e.target.value)}
              placeholder="MG, Serra da Mantiqueira..."
            />
          </div>
          <div>
            <Label htmlFor="difficulty">Dificuldade</Label>
            <select
              id="difficulty"
              value={form.difficulty}
              onChange={(e) => update("difficulty", e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
            >
              {LEVEL_OPTIONS.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.value} — {l.hint}
                </option>
              ))}

            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="distance">Distância (km)</Label>
            <Input
              id="distance"
              type="number"
              step="0.1"
              min="0"
              value={form.distance_km}
              onChange={(e) => update("distance_km", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="elev">Elevação (m)</Label>
            <Input
              id="elev"
              type="number"
              step="1"
              min="0"
              value={form.elevation_m}
              onChange={(e) => update("elevation_m", e.target.value)}
            />
          </div>
        </div>
        <div>
          <Label htmlFor="author">Nome de exibição</Label>
          <Input
            id="author"
            value={form.author_name}
            onChange={(e) => update("author_name", e.target.value)}
            maxLength={80}
            placeholder={
              (user?.user_metadata?.full_name as string | undefined) ?? user?.email ?? "Seu nome"
            }
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <Label htmlFor="photo">Foto 1 (mapa)</Label>
            <Input id="photo" type="file" accept="image/jpeg,image/png" onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} />
          </div>
          <div className="min-w-0">
            <Label htmlFor="photo2">Foto 2 (roteiro)</Label>
            <Input id="photo2" type="file" accept="image/jpeg,image/png" onChange={(e) => setPhoto2(e.target.files?.[0] ?? null)} />
          </div>
          <p className="text-xs text-muted-foreground sm:col-span-2">
            Opcionais. JPG ou PNG, máx. 8MB cada.
            {autoImagePath ? " Uma imagem do trajeto foi gerada automaticamente; a Foto 1 a substitui." : ""}
          </p>
        </div>
        <div>
          <Label htmlFor="video">Vídeo (opcional)</Label>
          <Input id="video" type="file" accept="video/mp4" onChange={(e) => setVideo(e.target.files?.[0] ?? null)} />
          <p className="mt-1 text-xs text-muted-foreground">MP4, máx. 50MB — ou informe um link do YouTube.</p>
          <Input className="mt-2" type="url" value={youtube} onChange={(e) => setYoutube(e.target.value)} placeholder="https://youtube.com/watch?v=..." maxLength={300} />
        </div>
        <div>
          <Label>Veículo</Label>
          <div className="mt-1 grid grid-cols-3 gap-2">
            {VEHICLE_OPTIONS.map(({ value, label, Icon }) => {
              const active = form.vehicle === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, vehicle: value }))}
                  className={`flex flex-col items-center justify-center gap-1 rounded-md border px-3 py-2 text-xs transition-colors ${
                    active
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-input bg-transparent text-muted-foreground hover:bg-secondary/40"
                  }`}
                  aria-pressed={active}
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
        <CompanionPicker companions={companions} onChange={setCompanions} />

        <DialogFooter>
          <Button
            type="submit"
            disabled={submitting || extracting}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            {submitting ? "Enviando..." : "Publicar rota"}
          </Button>
        </DialogFooter>
      </form>
      {!user && (
        <div className="rounded-md border border-border bg-secondary/40 p-3 text-sm">
          <LogIn className="mr-1 inline h-4 w-4" /> Você precisa estar logado para publicar.
        </div>
      )}
    </DialogContent>
  );
}
