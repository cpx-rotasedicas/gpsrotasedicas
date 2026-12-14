import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Calendar, Users, Route as RouteIcon, MessageSquare, MapPin, Search } from "lucide-react";
import { rideDateFromSlug } from "@/lib/slug";
import { normalizeLevel } from "@/lib/routeLevel";


import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { getPublicMembers } from "@/lib/publicData.functions";
import { breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

type MemberRoute = {
  id: string;
  slug: string;
  title: string;
  region: string | null;
  difficulty: string | null;
  distance_km: number | null;
  created_at: string;
};

type Member = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  routes_count: number;
  comments_count: number;
  last_route_title: string | null;
};

export const Route = createFileRoute("/comunidade")({
  head: () => ({
    meta: [
      { title: "Comunidade GPS Rotas & Dicas — Motociclistas e viajantes" },
      {
        name: "description",
        content:
          "Conheça os membros da comunidade GPS Rotas & Dicas: motociclistas e viajantes compartilhando rotas, dicas e experiências.",
      },
    ],
    links: [canonicalLink("/comunidade")],
    scripts: [breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Comunidade", path: "/comunidade" }])],
  }),
  // SSR: tenta entregar a lista no HTML inicial. Hoje a policy RLS de
  // `profiles` só libera SELECT para usuários autenticados, então para
  // visitantes (e buscadores) a lista vem vazia — ver getPublicMembers.
  loader: async () => {
    try {
      return { initialMembers: await getPublicMembers() };
    } catch {
      return { initialMembers: [] };
    }
  },
  component: ComunidadePage,
});

function ComunidadePage() {
  const { initialMembers } = Route.useLoaderData();
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [loading, setLoading] = useState(initialMembers.length === 0);
  const [selected, setSelected] = useState<Member | null>(null);
  const [memberRoutes, setMemberRoutes] = useState<MemberRoute[]>([]);
  const [routesLoading, setRoutesLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  async function openMember(m: Member) {
    setSelected(m);
    setRoutesLoading(true);
    setMemberRoutes([]);
    const { data } = await supabase
      .from("routes")
      .select("id, slug, title, region, difficulty, distance_km, created_at")
      .eq("user_id", m.id)
      .order("created_at", { ascending: false });
    setMemberRoutes((data ?? []) as MemberRoute[]);
    setRoutesLoading(false);
  }

  useEffect(() => {
    void (async () => {
      const [{ data: profilesData }, { data: routesData }] = await Promise.all([
        supabase
          .from("profiles")
          .select("id, display_name, avatar_url, bio")
          .order("created_at", { ascending: false }),
        supabase
          .from("routes")
          .select("user_id, title, created_at")
          .order("created_at", { ascending: false }),
      ]);

      const profiles = (profilesData ?? []) as Array<{
        id: string;
        display_name: string | null;
        avatar_url: string | null;
        bio: string | null;
      }>;

      // Build a map of user_id -> latest route title
      const latestRouteMap = new Map<string, string>();
      (routesData ?? []).forEach((r: { user_id: string | null; title: string }) => {
        if (r.user_id && !latestRouteMap.has(r.user_id)) {
          latestRouteMap.set(r.user_id, r.title);
        }
      });

      // Counts in parallel
      const enriched = await Promise.all(
        profiles.map(async (p) => {
          const [r, c] = await Promise.all([
            supabase.from("routes").select("id", { count: "exact", head: true }).eq("user_id", p.id),
            supabase
              .from("route_comments")
              .select("id", { count: "exact", head: true })
              .eq("user_id", p.id),
          ]);
          return {
            ...p,
            routes_count: r.count ?? 0,
            comments_count: c.count ?? 0,
            last_route_title: latestRouteMap.get(p.id) ?? null,
          };
        }),
      );
      // Sort by activity
      enriched.sort((a, b) => b.routes_count + b.comments_count - (a.routes_count + a.comments_count));
      setMembers(enriched);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="container mx-auto px-4 py-10">
      <header className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">Comunidade</p>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">
          <Users className="mr-2 inline h-7 w-7" /> Membros do GPS Rotas & Dicas
        </h1>
        <p className="mt-2 text-muted-foreground">
          Motociclistas e viajantes que compartilham rotas GPX, dicas e experiências de estrada.
        </p>
      </header>

      {/* How it works */}
      <section className="mb-10 overflow-hidden rounded-2xl border border-[var(--logo-light-blue)]/30 bg-gradient-to-br from-[var(--logo-light-blue)]/10 via-[var(--logo-light-blue)]/5 to-transparent p-6 md:p-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold md:text-2xl">Como funciona a comunidade GPS Rotas & Dicas</h2>
            <p className="mt-2 text-sm text-muted-foreground md:text-base">
              Aqui motociclistas, ciclistas e viajantes trocam <strong>rotas GPX</strong>, dicas de estrada e experiências.
              Cada membro pode enviar seus próprios trajetos, comentar, avaliar e baixar rotas testadas por outros.
            </p>
            <p className="mt-2 text-sm text-muted-foreground md:text-base">
              O <strong>registro via Google</strong> é rápido, seguro e gratuito — garante que cada rota tenha um autor real,
              evita spam e permite que você acompanhe suas publicações, receba comentários e mantenha seu perfil na comunidade.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="shrink-0 bg-[var(--logo-light-blue)] text-white hover:bg-[var(--logo-light-blue-hover)] shadow-md"
          >
            <Link to="/rotas">
              <RouteIcon className="mr-2 h-5 w-5" /> Quero enviar minha Rota
            </Link>
          </Button>
        </div>
      </section>

      {/* Search bar */}
      <div className="mx-auto max-w-2xl">
      <div className="mb-4 relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar membro..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {loading ? (
        <p className="text-muted-foreground">Carregando comunidade...</p>
      ) : members.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-secondary/30 p-10 text-center">
          <Users className="mx-auto h-10 w-10 text-muted-foreground" />
          <p className="mt-3 font-semibold">A comunidade está apenas começando</p>
          <p className="text-sm text-muted-foreground">
            <Link to="/auth" className="text-primary underline">Entre com Google</Link> e seja um dos primeiros membros.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border rounded-2xl border border-border bg-background overflow-y-auto max-h-[70vh]">
          {members
            .filter((m) => {
              const q = searchQuery.trim().toLowerCase();
              if (!q) return true;
              const name = (m.display_name || "").toLowerCase();
              const bio = (m.bio || "").toLowerCase();
              return name.includes(q) || bio.includes(q);
            })
            .map((m) => {
            const name = m.display_name || "Membro";
            const initials = name.split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();
            const total = m.routes_count + m.comments_count;
            return (
              <div
                key={m.id}
                role="button"
                tabIndex={0}
                onClick={() => openMember(m)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openMember(m);
                  }
                }}
                className="flex cursor-pointer items-center gap-3 px-4 py-3 transition-colors hover:bg-secondary/50 focus:outline-none focus-visible:bg-secondary/50 sm:gap-4 sm:px-5 sm:py-4"
              >
                <Avatar className="h-12 w-12 shrink-0 sm:h-14 sm:w-14">
                  <AvatarImage src={m.avatar_url ?? undefined} alt={name} />
                  <AvatarFallback className="text-sm sm:text-base">{initials}</AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="truncate text-sm font-semibold text-foreground sm:text-base">{name}</p>
                    <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-2 py-0.5 text-green-600 font-medium">
                        <RouteIcon className="h-3 w-3" /> {m.routes_count}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2 py-0.5 text-blue-600 font-medium">
                        <MessageSquare className="h-3 w-3" /> {m.comments_count}
                      </span>
                    </div>
                  </div>
                  <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
                    {m.bio ? (
                      <p className="line-clamp-1 min-w-0 flex-1 truncate">{m.bio}</p>
                    ) : m.last_route_title ? (
                      <p className="line-clamp-1 min-w-0 flex-1 truncate inline-flex items-center gap-1">
                        <RouteIcon className="h-3 w-3 shrink-0" />
                        <span className="truncate">{m.last_route_title}</span>
                      </p>
                    ) : (
                      <p className="line-clamp-1 min-w-0 flex-1 truncate italic">Sem descrição</p>
                    )}
                    {total > 0 && (
                      <span className="flex h-5 min-w-[1.25rem] shrink-0 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground sm:h-5.5 sm:text-xs">
                        {total}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          {members.filter((m) => {
            const q = searchQuery.trim().toLowerCase();
            if (!q) return true;
            const name = (m.display_name || "").toLowerCase();
            const bio = (m.bio || "").toLowerCase();
            return name.includes(q) || bio.includes(q);
          }).length === 0 && (
            <div className="px-4 py-10 text-center text-muted-foreground">
              <Search className="mx-auto h-8 w-8 opacity-40" />
              <p className="mt-2 text-sm">Nenhum membro encontrado para "{searchQuery}"</p>
            </div>
          )}
        </div>
      )}

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              {selected && (
                <Avatar className="h-10 w-10">
                  <AvatarImage src={selected.avatar_url ?? undefined} alt={selected.display_name ?? "Membro"} />
                  <AvatarFallback>
                    {(selected.display_name || "M").split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              )}
              <span>Rotas de {selected?.display_name || "Membro"}</span>
            </DialogTitle>
            <DialogDescription>
              {selected?.routes_count ?? 0} rota(s) compartilhada(s) com a comunidade.
            </DialogDescription>
          </DialogHeader>

          {routesLoading ? (
            <p className="text-sm text-muted-foreground">Carregando rotas...</p>
          ) : memberRoutes.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Este membro ainda não compartilhou rotas.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {memberRoutes.map((r) => (
                <li key={r.id}>
                  <Link
                    to="/rotas/$slug"
                    params={{ slug: r.slug }}
                    onClick={() => setSelected(null)}
                    className="block py-3 transition-colors hover:bg-secondary/40"
                  >
                    <p className="font-semibold">{r.title}</p>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      {rideDateFromSlug(r.slug) ? (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {rideDateFromSlug(r.slug)}
                        </span>
                      ) : r.region ? (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {r.region}
                        </span>
                      ) : null}
                      {r.difficulty && <span>{normalizeLevel(r.difficulty) === "Fácil" ? "Fácil" : r.difficulty}</span>}
                      {r.distance_km != null && <span>{Number(r.distance_km).toFixed(1)} km</span>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </DialogContent>
      </Dialog>
      </div>
    </div>
  );
}
