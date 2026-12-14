import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import {
  Users,
  Search,
  Plus,
  MapPin,
  CalendarDays,
  Route as RouteIcon,
  Gauge,
  ArrowRight,
  ArrowLeft,
  ShieldAlert,
  ListChecks,
  UserRound,
  Loader2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { breadcrumbJsonLd, canonicalLink } from "@/lib/seo";
import { useAuth } from "@/lib/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AVAILABILITY,
  BIKE_CATEGORIES,
  DISCLAIMER,
  EXPERIENCE_LEVELS,
  MONTHS,
  PACES,
  RIDING_STYLES,
  TERRAINS,
  UF_LIST,
  formatDateBR,
  groupChecklist,
  grupoHeroImage,
  totalChecklistItems,
  tripDuration,
  tripImage,
} from "@/data/grupo";

// Parâmetros opcionais: sem filtro, a URL fica limpa (sem ?q=&mes=&estilo=).
const searchSchema = z.object({
  q: z.string().optional().catch(undefined),
  mes: z.string().optional().catch(undefined),
  estilo: z.string().optional().catch(undefined),
});

export const Route = createFileRoute("/guia/rota-em-grupo/")({
  validateSearch: (search: Record<string, unknown>) => {
    const parsed = searchSchema.parse(search);
    // Remove filtros vazios vindos de links antigos (?q=&mes=&estilo=).
    return {
      q: parsed.q || undefined,
      mes: parsed.mes || undefined,
      estilo: parsed.estilo || undefined,
    };
  },
  // SSR: pré-carrega viagens e contagens para a lista vir no HTML inicial.
  loader: async ({ context }) => {
    await Promise.allSettled([
      context.queryClient.ensureQueryData({
        queryKey: ["group-trips"],
        queryFn: fetchGroupTrips,
      }),
      context.queryClient.ensureQueryData({
        queryKey: ["group-trip-counts"],
        queryFn: fetchGroupTripCounts,
      }),
    ]);
    return null;
  },
  head: () => ({
    meta: [
      { title: "Rota em Grupo — Encontre companheiros para viajar de moto | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Encontre motociclistas, forme grupos e planeje viagens de mototurismo com rotas, checklist, datas e pontos de reagrupamento.",
      },
      { property: "og:title", content: "Rota em Grupo — Encontre companheiros para viajar de moto" },
      {
        property: "og:description",
        content:
          "Encontre motociclistas, forme grupos e planeje viagens de mototurismo com rotas, checklist, datas e pontos de reagrupamento.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/guia/rota-em-grupo")],
    scripts: [
      breadcrumbJsonLd([
        { name: "Início", path: "/" },
        { name: "Guia do Viajante", path: "/guia" },
        { name: "Rota em Grupo", path: "/guia/rota-em-grupo" },
      ]),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Rota em Grupo",
          description:
            "Encontre motociclistas, forme grupos e planeje viagens de mototurismo com rotas, checklist, datas e pontos de reagrupamento.",
          url: "https://gpsrotasedicas.com.br/guia/rota-em-grupo",
          isPartOf: { "@type": "WebSite", name: "GPS Rotas & Dicas" },
        }),
      },
    ],
  }),
  component: RotaEmGrupoPage,
  errorComponent: ({ error }) => (
    <div role="alert" className="container mx-auto px-4 py-16 text-center">
      <p className="text-muted-foreground">Não foi possível carregar a área: {error instanceof Error ? error.message : String(error)}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="container mx-auto px-4 py-16 text-center text-muted-foreground">Página não encontrada.</div>
  ),
});

type TripRow = {
  id: string;
  slug: string | null;
  title: string;
  destination: string;
  region: string | null;
  origin_city: string | null;
  origin_state: string | null;
  start_date: string;
  end_date: string | null;
  riding_style: string;
  terrain: string | null;
  distance_km: number | null;
  max_participants: number;
  seed_participants: number;
  status: string;
};

type RiderRow = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  city: string | null;
  state: string | null;
  bike_category: string | null;
  bike_model: string | null;
  riding_style: string | null;
  experience_level: string | null;
  availability: string | null;
  pace: string | null;
  interests: string | null;
};

async function fetchGroupTrips(): Promise<TripRow[]> {
  const { data, error } = await supabase
    .from("trips")
    .select(
      "id, slug, title, destination, region, origin_city, origin_state, start_date, end_date, riding_style, terrain, distance_km, max_participants, seed_participants, status",
    )
    .order("start_date", { ascending: true });
  if (error) throw error;
  return (data ?? []) as TripRow[];
}

async function fetchGroupTripCounts(): Promise<Record<string, number>> {
  const { data, error } = await supabase.rpc("get_trip_participant_counts");
  if (error) throw error;
  const map: Record<string, number> = {};
  for (const r of data ?? []) map[r.trip_id] = Number(r.total);
  return map;
}

function RotaEmGrupoPage() {
  const search = Route.useSearch();
  const q = search.q ?? "";
  const mes = search.mes ?? "";
  const estilo = search.estilo ?? "";
  const navigate = useNavigate({ from: "/guia/rota-em-grupo/" });
  const { user, profile, signInGoogle } = useAuth();
  const queryClient = useQueryClient();

  const [qDraft, setQDraft] = useState(q);
  useEffect(() => setQDraft(q), [q]);
  const [createOpen, setCreateOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const tripsQuery = useQuery({
    queryKey: ["group-trips"],
    queryFn: fetchGroupTrips,
  });

  const countsQuery = useQuery({
    queryKey: ["group-trip-counts"],
    queryFn: fetchGroupTripCounts,
  });

  const trips = useMemo(() => {
    const list = tripsQuery.data ?? [];
    const term = q.trim().toLowerCase();
    return list.filter((t) => {
      if (term) {
        const hay = `${t.title} ${t.destination} ${t.region ?? ""} ${t.origin_city ?? ""}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      if (mes && t.start_date.slice(5, 7) !== mes) return false;
      if (estilo && t.riding_style !== estilo) return false;
      return true;
    });
  }, [tripsQuery.data, q, mes, estilo]);

  function applySearch(next: Partial<{ q: string; mes: string; estilo: string }>) {
    navigate({
      to: ".",
      search: (prev) => {
        const merged = { ...prev, ...next };
        // Filtro vazio sai da URL em vez de virar ?q=.
        return {
          q: merged.q || undefined,
          mes: merged.mes || undefined,
          estilo: merged.estilo || undefined,
        };
      },
    });
  }

  function requireAuth(action: string) {
    if (user) return true;
    toast.info(`Entre com a sua conta para ${action}`, {
      action: { label: "Entrar", onClick: () => void signInGoogle() },
    });
    return false;
  }

  return (
    <div className="relative">
      {/* HERO */}
      <section
        className="relative flex min-h-[440px] items-center justify-center bg-cover bg-center md:min-h-[520px]"
        style={{ backgroundImage: `url(${grupoHeroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/75" />
        <div className="relative z-10 container mx-auto px-4 py-16 text-center md:py-24">
          <Link
            to="/guia"
            className="inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Guia do Viajante
          </Link>
          <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold text-white md:text-5xl">
            Sua próxima grande rota começa em boa companhia.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85 md:text-xl">
            Encontre motociclistas com o mesmo destino, forme um grupo e organize cada etapa da viagem.
          </p>

          {/* BUSCA */}
          <form
            className="mx-auto mt-8 grid max-w-4xl gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md md:grid-cols-[1.4fr_1fr_1fr_auto]"
            onSubmit={(e) => {
              e.preventDefault();
              applySearch({ q: qDraft.trim().slice(0, 80) });
            }}
          >
            <div className="text-left">
              <Label htmlFor="busca-destino" className="sr-only">
                Destino ou região
              </Label>
              <Input
                id="busca-destino"
                value={qDraft}
                onChange={(e) => setQDraft(e.target.value)}
                placeholder="Destino ou região"
                maxLength={80}
                className="h-11 border-white/30 bg-white/90 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="text-left">
              <Label htmlFor="busca-mes" className="sr-only">
                Mês da viagem
              </Label>
              <Select value={mes || "all"} onValueChange={(v) => applySearch({ mes: v === "all" ? "" : v })}>
                <SelectTrigger id="busca-mes" className="h-11 border-white/30 bg-white/90 text-foreground">
                  <SelectValue placeholder="Mês" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Qualquer mês</SelectItem>
                  {MONTHS.map((m) => (
                    <SelectItem key={m.value} value={m.value}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="text-left">
              <Label htmlFor="busca-estilo" className="sr-only">
                Estilo de pilotagem
              </Label>
              <Select value={estilo || "all"} onValueChange={(v) => applySearch({ estilo: v === "all" ? "" : v })}>
                <SelectTrigger id="busca-estilo" className="h-11 border-white/30 bg-white/90 text-foreground">
                  <SelectValue placeholder="Estilo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Qualquer estilo</SelectItem>
                  {RIDING_STYLES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" size="lg" className="h-11 gap-2 bg-accent text-accent-foreground hover:bg-accent/90">
              <Search className="h-4 w-4" /> Buscar grupos
            </Button>
          </form>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* VIAGENS */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Viagens em destaque</h2>
            <p className="mt-1 text-muted-foreground">
              {tripsQuery.isLoading ? "Carregando viagens…" : `${trips.length} viagem(ns) encontrada(s)`}
            </p>
          </div>
          <Button
            size="lg"
            className="gap-2"
            onClick={() => {
              if (requireAuth("criar uma viagem")) setCreateOpen(true);
            }}
          >
            <Plus className="h-4 w-4" /> Criar uma viagem
          </Button>
        </div>

        {tripsQuery.isLoading ? (
          <div className="mt-8 flex items-center gap-2 text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Buscando grupos…
          </div>
        ) : trips.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-border p-10 text-center">
            <Users className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-3 font-semibold">Nenhuma viagem encontrada com esses filtros</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Ajuste a busca ou crie a sua própria viagem e convide o pessoal.
            </p>
            <Button variant="outline" className="mt-5" onClick={() => applySearch({ q: "", mes: "", estilo: "" })}>
              Limpar filtros
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trips.map((t) => {
              const confirmed = (countsQuery.data?.[t.id] ?? 0) + t.seed_participants;
              const vagas = Math.max(t.max_participants - confirmed, 0);
              const dias = tripDuration(t.start_date, t.end_date);
              return (
                <article
                  key={t.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={tripImage(t.slug)}
                      alt={`Roteiro ${t.title}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                      <Badge className="bg-accent text-accent-foreground">{t.riding_style}</Badge>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold leading-snug">{t.title}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" /> {t.destination}
                      {t.region ? ` — ${t.region}` : ""}
                    </p>
                    <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4 text-primary" />
                        <span>{formatDateBR(t.start_date)}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Gauge className="h-4 w-4 text-primary" />
                        <span>{dias ? `${dias} dias` : "A definir"}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <RouteIcon className="h-4 w-4 text-primary" />
                        <span>{t.distance_km ? `${Math.round(Number(t.distance_km))} km` : "—"}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-primary" />
                        <span>
                          {confirmed} conf. · {vagas} vaga(s)
                        </span>
                      </div>
                    </dl>
                    {t.terrain && (
                      <p className="mt-3 text-xs text-muted-foreground">Terreno: {t.terrain}</p>
                    )}
                    <Button asChild className="mt-5 w-full gap-2">
                      <Link to="/guia/rota-em-grupo/$id" params={{ id: t.id }}>
                        Ver grupo <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* MOTOCICLISTAS POR REGIÃO */}
        <RidersSection
          onEditProfile={() => {
            if (requireAuth("editar o seu perfil de motociclista")) setProfileOpen(true);
          }}
          isAuthenticated={!!user}
          publicListing={!!profile && (profile as unknown as { public_listing?: boolean }).public_listing}
        />

        {/* CHECKLIST */}
        <ChecklistSection userId={user?.id ?? null} />

        {/* AVISO */}
        <div className="mt-14 rounded-2xl border border-border bg-muted/40 p-6">
          <div className="flex gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            <div className="text-sm text-muted-foreground">
              <p>{DISCLAIMER}</p>
              <p className="mt-2">
                Esta área é destinada a motociclistas legalmente habilitados, com CNH categoria A válida.
              </p>
            </div>
          </div>
        </div>
      </div>

      <CreateTripDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreated={() => {
          void queryClient.invalidateQueries({ queryKey: ["group-trips"] });
        }}
      />
      <ProfileDialog open={profileOpen} onOpenChange={setProfileOpen} />
    </div>
  );
}

/* ---------------- Motociclistas por região ---------------- */

function RidersSection({
  onEditProfile,
  isAuthenticated,
  publicListing,
}: {
  onEditProfile: () => void;
  isAuthenticated: boolean;
  publicListing?: boolean;
}) {
  const [uf, setUf] = useState("all");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("all");
  const [style, setStyle] = useState("all");
  const [level, setLevel] = useState("all");
  const [availability, setAvailability] = useState("all");

  const ridersQuery = useQuery({
    queryKey: ["group-riders"],
    enabled: isAuthenticated,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select(
          "id, display_name, avatar_url, bio, city, state, bike_category, bike_model, riding_style, experience_level, availability, pace, interests",
        )
        .eq("public_listing", true)
        .limit(60);
      if (error) throw error;
      return (data ?? []) as RiderRow[];
    },
  });

  const riders = useMemo(() => {
    const term = city.trim().toLowerCase();
    return (ridersQuery.data ?? []).filter((r) => {
      if (uf !== "all" && r.state !== uf) return false;
      if (term && !(r.city ?? "").toLowerCase().includes(term)) return false;
      if (category !== "all" && r.bike_category !== category) return false;
      if (style !== "all" && r.riding_style !== style) return false;
      if (level !== "all" && r.experience_level !== level) return false;
      if (availability !== "all" && r.availability !== availability) return false;
      return true;
    });
  }, [ridersQuery.data, uf, city, category, style, level, availability]);

  return (
    <section className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Motociclistas por região</h2>
          <p className="mt-1 text-muted-foreground">
            Apenas perfis que autorizaram a exibição. Telefone, e-mail e localização exata nunca são publicados.
          </p>
        </div>
        <Button variant="outline" className="gap-2" onClick={onEditProfile}>
          <UserRound className="h-4 w-4" /> Meu perfil de motociclista
        </Button>
      </div>

      {!isAuthenticated ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border p-10 text-center">
          <Users className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-3 font-semibold">Entre para ver os motociclistas cadastrados</p>
          <p className="mt-1 text-sm text-muted-foreground">
            A lista fica visível apenas para pessoas conectadas, protegendo os dados de quem participa.
          </p>
          <Button className="mt-5" onClick={onEditProfile}>
            Entrar
          </Button>
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <div>
              <Label htmlFor="f-uf" className="text-xs">Estado</Label>
              <Select value={uf} onValueChange={setUf}>
                <SelectTrigger id="f-uf"><SelectValue placeholder="Estado" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {UF_LIST.map((u) => (
                    <SelectItem key={u} value={u}>{u}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="f-city" className="text-xs">Cidade</Label>
              <Input id="f-city" value={city} maxLength={60} onChange={(e) => setCity(e.target.value)} placeholder="Cidade" />
            </div>
            <div>
              <Label htmlFor="f-cat" className="text-xs">Tipo de moto</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="f-cat"><SelectValue placeholder="Tipo" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {BIKE_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="f-style" className="text-xs">Estilo</Label>
              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger id="f-style"><SelectValue placeholder="Estilo" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {RIDING_STYLES.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="f-level" className="text-xs">Experiência</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger id="f-level"><SelectValue placeholder="Experiência" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {EXPERIENCE_LEVELS.map((l) => (
                    <SelectItem key={l} value={l}>{l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="f-av" className="text-xs">Disponibilidade</Label>
              <Select value={availability} onValueChange={setAvailability}>
                <SelectTrigger id="f-av"><SelectValue placeholder="Disponibilidade" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {AVAILABILITY.map((a) => (
                    <SelectItem key={a} value={a}>{a}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {!publicListing && (
            <p className="mt-4 text-sm text-muted-foreground">
              O seu perfil ainda não aparece nas buscas. Ative a opção em “Meu perfil de motociclista”.
            </p>
          )}

          {ridersQuery.isLoading ? (
            <div className="mt-6 flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Carregando motociclistas…
            </div>
          ) : riders.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              Nenhum motociclista encontrado com esses filtros.
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {riders.map((r) => (
                <div key={r.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={r.avatar_url ?? undefined} alt={r.display_name ?? "Motociclista"} />
                      <AvatarFallback>{(r.display_name ?? "M").slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{r.display_name ?? "Motociclista"}</p>
                      <p className="truncate text-sm text-muted-foreground">
                        {[r.city, r.state].filter(Boolean).join(" — ") || "Região não informada"}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {[r.bike_category, r.riding_style, r.experience_level, r.availability]
                      .filter(Boolean)
                      .map((tag) => (
                        <Badge key={tag as string} variant="secondary">{tag}</Badge>
                      ))}
                  </div>
                  {r.bio && <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">{r.bio}</p>}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

/* ---------------- Checklist ---------------- */

const LOCAL_CHECKLIST_KEY = "gpsrotas:grupo:checklist";

function ChecklistSection({ userId }: { userId: string | null }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      if (userId) {
        const { data } = await supabase
          .from("trip_checklist_progress")
          .select("item_id, checked")
          .eq("user_id", userId);
        if (!active) return;
        const map: Record<string, boolean> = {};
        for (const row of data ?? []) map[row.item_id] = row.checked;
        setChecked(map);
      } else {
        try {
          const raw = localStorage.getItem(LOCAL_CHECKLIST_KEY);
          if (raw && active) setChecked(JSON.parse(raw));
        } catch {
          /* storage indisponível */
        }
      }
      if (active) setHydrated(true);
    }
    void load();
    return () => {
      active = false;
    };
  }, [userId]);

  async function toggle(itemId: string) {
    const next = !checked[itemId];
    setChecked((c) => ({ ...c, [itemId]: next }));
    if (userId) {
      const { error } = await supabase
        .from("trip_checklist_progress")
        .upsert({ user_id: userId, item_id: itemId, checked: next, updated_at: new Date().toISOString() });
      if (error) toast.error("Não foi possível salvar o item do checklist");
    } else {
      try {
        localStorage.setItem(LOCAL_CHECKLIST_KEY, JSON.stringify({ ...checked, [itemId]: next }));
      } catch {
        /* storage indisponível */
      }
    }
  }

  const done = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((done / totalChecklistItems) * 100);

  return (
    <section className="mt-16">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <ListChecks className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Checklist da viagem em grupo</h2>
          <p className="text-sm text-muted-foreground">
            {userId ? "Progresso salvo na sua conta." : "Progresso salvo neste navegador — entre para salvar na conta."}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <Progress value={hydrated ? pct : 0} className="h-2" />
        <span className="w-24 shrink-0 text-sm text-muted-foreground">
          {done}/{totalChecklistItems} itens
        </span>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {groupChecklist.map((g) => (
          <div key={g.id} className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-bold">{g.title}</h3>
            <ul className="mt-3 space-y-2.5">
              {g.items.map((item) => (
                <li key={item.id} className="flex items-start gap-3">
                  <Checkbox
                    id={item.id}
                    checked={!!checked[item.id]}
                    onCheckedChange={() => void toggle(item.id)}
                    className="mt-0.5"
                  />
                  <Label htmlFor={item.id} className="cursor-pointer text-sm font-normal leading-snug">
                    {item.label}
                  </Label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Criar viagem ---------------- */

const tripSchema = z.object({
  title: z.string().trim().min(3, "Informe o nome da viagem").max(120),
  destination: z.string().trim().min(2, "Informe o destino").max(120),
  region: z.string().trim().max(60).optional(),
  origin_city: z.string().trim().max(80).optional(),
  origin_state: z.string().trim().max(2).optional(),
  start_date: z.string().min(1, "Informe a data de saída"),
  end_date: z.string().optional(),
  riding_style: z.string().min(1),
  terrain: z.string().optional(),
  pace: z.string().optional(),
  distance_km: z.string().optional(),
  max_participants: z.string().optional(),
  bike_recommendation: z.string().trim().max(120).optional(),
  experience_level: z.string().optional(),
  description: z.string().trim().max(2000).optional(),
  rules: z.string().trim().max(1000).optional(),
  regroup_points: z.string().trim().max(1000).optional(),
  fuel_plan: z.string().trim().max(1000).optional(),
  lodging: z.string().trim().max(1000).optional(),
  notes: z.string().trim().max(1000).optional(),
});

function CreateTripDialog({
  open,
  onOpenChange,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onCreated: () => void;
}) {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [style, setStyle] = useState<string>("On-road");
  const [terrain, setTerrain] = useState<string>("Asfalto");
  const [pace, setPace] = useState<string>("Moderado");
  const [level, setLevel] = useState<string>("Intermediário");
  const [uf, setUf] = useState<string>("SP");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!user) return;
    const fd = new FormData(e.currentTarget);
    const raw = {
      title: String(fd.get("title") ?? ""),
      destination: String(fd.get("destination") ?? ""),
      region: String(fd.get("region") ?? ""),
      origin_city: String(fd.get("origin_city") ?? ""),
      origin_state: uf,
      start_date: String(fd.get("start_date") ?? ""),
      end_date: String(fd.get("end_date") ?? ""),
      riding_style: style,
      terrain,
      pace,
      distance_km: String(fd.get("distance_km") ?? ""),
      max_participants: String(fd.get("max_participants") ?? ""),
      bike_recommendation: String(fd.get("bike_recommendation") ?? ""),
      experience_level: level,
      description: String(fd.get("description") ?? ""),
      rules: String(fd.get("rules") ?? ""),
      regroup_points: String(fd.get("regroup_points") ?? ""),
      fuel_plan: String(fd.get("fuel_plan") ?? ""),
      lodging: String(fd.get("lodging") ?? ""),
      notes: String(fd.get("notes") ?? ""),
    };
    const parsed = tripSchema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Verifique os campos");
      return;
    }
    setSaving(true);
    const v = parsed.data;
    const { data, error } = await supabase
      .from("trips")
      .insert({
        organizer_id: user.id,
        organizer_name: profile?.display_name ?? user.email ?? "Organizador",
        title: v.title,
        destination: v.destination,
        region: v.region || null,
        origin_city: v.origin_city || null,
        origin_state: v.origin_state || null,
        start_date: v.start_date,
        end_date: v.end_date || null,
        riding_style: v.riding_style,
        terrain: v.terrain || null,
        pace: v.pace || null,
        distance_km: v.distance_km ? Number(v.distance_km) : null,
        max_participants: v.max_participants ? Number(v.max_participants) : 10,
        bike_recommendation: v.bike_recommendation || null,
        experience_level: v.experience_level || null,
        description: v.description || null,
        rules: v.rules || null,
        regroup_points: v.regroup_points || null,
        fuel_plan: v.fuel_plan || null,
        lodging: v.lodging || null,
        notes: v.notes || null,
      })
      .select("id")
      .single();
    setSaving(false);
    if (error || !data) {
      toast.error("Não foi possível publicar a viagem");
      return;
    }
    await supabase.from("trip_participants").insert({
      trip_id: data.id,
      user_id: user.id,
      display_name: profile?.display_name ?? null,
      role: "organizer",
    });
    toast.success("Viagem publicada!");
    onOpenChange(false);
    onCreated();
    void navigate({ to: "/guia/rota-em-grupo/$id", params: { id: data.id } });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Criar uma viagem</DialogTitle>
          <DialogDescription>
            Publique o roteiro e receba solicitações de motociclistas interessados.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nome da viagem" name="title" required maxLength={120} />
            <Field label="Destino" name="destination" required maxLength={120} />
            <Field label="Região / estado do destino" name="region" maxLength={60} />
            <Field label="Cidade de saída" name="origin_city" maxLength={80} />
            <div>
              <Label htmlFor="uf-saida">Estado de saída</Label>
              <Select value={uf} onValueChange={setUf}>
                <SelectTrigger id="uf-saida"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {UF_LIST.map((u) => (
                    <SelectItem key={u} value={u}>{u}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Field label="Data de saída" name="start_date" type="date" required />
            <Field label="Data prevista de retorno" name="end_date" type="date" />
            <div>
              <Label htmlFor="estilo-form">Estilo de pilotagem</Label>
              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger id="estilo-form"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {RIDING_STYLES.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="terreno-form">Tipo de terreno</Label>
              <Select value={terrain} onValueChange={setTerrain}>
                <SelectTrigger id="terreno-form"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {TERRAINS.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="ritmo-form">Ritmo do grupo</Label>
              <Select value={pace} onValueChange={setPace}>
                <SelectTrigger id="ritmo-form"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {PACES.map((p) => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Field label="Distância aproximada (km)" name="distance_km" type="number" min={0} />
            <Field label="Máximo de participantes" name="max_participants" type="number" min={1} defaultValue="10" />
            <Field label="Moto recomendada" name="bike_recommendation" maxLength={120} />
            <div>
              <Label htmlFor="nivel-form">Nível de experiência</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger id="nivel-form"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {EXPERIENCE_LEVELS.map((l) => (
                    <SelectItem key={l} value={l}>{l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <AreaField label="Descrição do roteiro" name="description" maxLength={2000} />
          <AreaField label="Regras do grupo" name="rules" maxLength={1000} />
          <AreaField label="Pontos de reagrupamento" name="regroup_points" maxLength={1000} />
          <AreaField label="Planejamento de abastecimento" name="fuel_plan" maxLength={1000} />
          <AreaField label="Hospedagens previstas" name="lodging" maxLength={1000} />
          <AreaField label="Observações" name="notes" maxLength={1000} />

          <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={saving} className="gap-2">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />} Publicar viagem
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  maxLength,
  min,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  min?: number;
  defaultValue?: string;
}) {
  return (
    <div>
      <Label htmlFor={`f-${name}`}>{label}</Label>
      <Input
        id={`f-${name}`}
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        min={min}
        defaultValue={defaultValue}
      />
    </div>
  );
}

function AreaField({
  label,
  name,
  maxLength,
  defaultValue,
}: {
  label: string;
  name: string;
  maxLength?: number;
  defaultValue?: string;
}) {
  return (
    <div>
      <Label htmlFor={`f-${name}`}>{label}</Label>
      <Textarea id={`f-${name}`} name={name} maxLength={maxLength} rows={3} defaultValue={defaultValue} />
    </div>
  );
}

/* ---------------- Perfil do motociclista ---------------- */

function ProfileDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { user, refreshProfile } = useAuth();
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [listed, setListed] = useState(false);

  useEffect(() => {
    if (!open || !user) return;
    void (async () => {
      const { data } = await supabase
        .from("profiles")
        .select(
          "display_name, bio, city, state, bike_category, bike_model, riding_style, experience_level, availability, pace, interests, public_listing",
        )
        .eq("id", user.id)
        .maybeSingle();
      if (!data) return;
      setValues({
        display_name: data.display_name ?? "",
        bio: data.bio ?? "",
        city: data.city ?? "",
        state: data.state ?? "",
        bike_category: data.bike_category ?? "",
        bike_model: data.bike_model ?? "",
        riding_style: data.riding_style ?? "",
        experience_level: data.experience_level ?? "",
        availability: data.availability ?? "",
        pace: data.pace ?? "",
        interests: data.interests ?? "",
      });
      setListed(!!data.public_listing);
    })();
  }, [open, user]);

  function set(key: string, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function save() {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        display_name: values.display_name?.slice(0, 80) || null,
        bio: values.bio?.slice(0, 400) || null,
        city: values.city?.slice(0, 60) || null,
        state: values.state || null,
        bike_category: values.bike_category || null,
        bike_model: values.bike_model?.slice(0, 60) || null,
        riding_style: values.riding_style || null,
        experience_level: values.experience_level || null,
        availability: values.availability || null,
        pace: values.pace || null,
        interests: values.interests?.slice(0, 200) || null,
        public_listing: listed,
      })
      .eq("id", user.id);
    setSaving(false);
    if (error) {
      toast.error("Não foi possível salvar o perfil");
      return;
    }
    toast.success("Perfil atualizado");
    await refreshProfile();
    void queryClient.invalidateQueries({ queryKey: ["group-riders"] });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Meu perfil de motociclista</DialogTitle>
          <DialogDescription>
            Essas informações aparecem nas buscas apenas se você autorizar. Nunca publicamos telefone, e-mail ou
            localização exata.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="p-name">Nome público</Label>
            <Input id="p-name" maxLength={80} value={values.display_name ?? ""} onChange={(e) => set("display_name", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="p-city">Cidade</Label>
            <Input id="p-city" maxLength={60} value={values.city ?? ""} onChange={(e) => set("city", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="p-state">Estado</Label>
            <Select value={values.state || "none"} onValueChange={(v) => set("state", v === "none" ? "" : v)}>
              <SelectTrigger id="p-state"><SelectValue placeholder="UF" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Não informar</SelectItem>
                {UF_LIST.map((u) => (
                  <SelectItem key={u} value={u}>{u}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="p-cat">Categoria da moto</Label>
            <Select value={values.bike_category || "none"} onValueChange={(v) => set("bike_category", v === "none" ? "" : v)}>
              <SelectTrigger id="p-cat"><SelectValue placeholder="Categoria" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Não informar</SelectItem>
                {BIKE_CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="p-model">Modelo da moto (opcional)</Label>
            <Input id="p-model" maxLength={60} value={values.bike_model ?? ""} onChange={(e) => set("bike_model", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="p-style">Estilo de pilotagem</Label>
            <Select value={values.riding_style || "none"} onValueChange={(v) => set("riding_style", v === "none" ? "" : v)}>
              <SelectTrigger id="p-style"><SelectValue placeholder="Estilo" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Não informar</SelectItem>
                {RIDING_STYLES.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="p-level">Nível de experiência</Label>
            <Select value={values.experience_level || "none"} onValueChange={(v) => set("experience_level", v === "none" ? "" : v)}>
              <SelectTrigger id="p-level"><SelectValue placeholder="Experiência" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Não informar</SelectItem>
                {EXPERIENCE_LEVELS.map((l) => (
                  <SelectItem key={l} value={l}>{l}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="p-av">Disponibilidade para viajar</Label>
            <Select value={values.availability || "none"} onValueChange={(v) => set("availability", v === "none" ? "" : v)}>
              <SelectTrigger id="p-av"><SelectValue placeholder="Disponibilidade" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Não informar</SelectItem>
                {AVAILABILITY.map((a) => (
                  <SelectItem key={a} value={a}>{a}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="p-pace">Preferência de ritmo</Label>
            <Select value={values.pace || "none"} onValueChange={(v) => set("pace", v === "none" ? "" : v)}>
              <SelectTrigger id="p-pace"><SelectValue placeholder="Ritmo" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Não informar</SelectItem>
                {PACES.map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="p-interests">Destinos de interesse</Label>
            <Input
              id="p-interests"
              maxLength={200}
              placeholder="Ex.: Andes, Nordeste, Rota 40"
              value={values.interests ?? ""}
              onChange={(e) => set("interests", e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="p-bio">Pequena apresentação</Label>
            <Textarea id="p-bio" rows={3} maxLength={400} value={values.bio ?? ""} onChange={(e) => set("bio", e.target.value)} />
          </div>
          <div className="flex items-start gap-3 sm:col-span-2">
            <Checkbox id="p-listed" checked={listed} onCheckedChange={(v) => setListed(!!v)} className="mt-0.5" />
            <Label htmlFor="p-listed" className="cursor-pointer text-sm font-normal leading-snug">
              Autorizo que meu perfil apareça nas buscas de motociclistas por região.
            </Label>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={() => void save()} disabled={saving} className="gap-2">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Salvar perfil
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
