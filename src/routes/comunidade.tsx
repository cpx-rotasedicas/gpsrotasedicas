import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Users, Route as RouteIcon, MessageSquare, MessageCircle, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
};

export const Route = createFileRoute("/comunidade")({
  head: () => ({
    meta: [
      { title: "Comunidade GPS Rotas — Motociclistas e viajantes" },
      {
        name: "description",
        content:
          "Conheça os membros da comunidade GPS Rotas: motociclistas e viajantes compartilhando rotas, dicas e experiências.",
      },
    ],
    links: [{ rel: "canonical", href: "/comunidade" }],
  }),
  component: ComunidadePage,
});

function ComunidadePage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Member | null>(null);
  const [memberRoutes, setMemberRoutes] = useState<MemberRoute[]>([]);
  const [routesLoading, setRoutesLoading] = useState(false);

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
      const { data } = await supabase
        .from("profiles")
        .select("id, display_name, avatar_url, bio")
        .order("created_at", { ascending: false });

      const profiles = (data ?? []) as Array<{
        id: string;
        display_name: string | null;
        avatar_url: string | null;
        bio: string | null;
      }>;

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
          <Users className="mr-2 inline h-7 w-7" /> Membros do GPS Rotas
        </h1>
        <p className="mt-2 text-muted-foreground">
          Motociclistas e viajantes que compartilham rotas GPX, dicas e experiências de estrada.
        </p>
      </header>

      {/* WhatsApp group invite */}
      <section className="mb-10 overflow-hidden rounded-2xl border border-green-600/30 bg-gradient-to-br from-green-600/10 via-green-500/5 to-transparent p-6 md:p-8">
        <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white shadow-md">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold md:text-2xl">Entre no nosso grupo do WhatsApp</h2>
              <p className="mt-1 text-sm text-muted-foreground md:text-base">
                Troque rotas, tire dúvidas sobre mapas e GPS e converse com outros motociclistas em tempo real.
              </p>
            </div>
          </div>
          <Button
            asChild
            size="lg"
            className="bg-green-600 text-white hover:bg-green-700"
          >
            <a
              href="https://chat.whatsapp.com/Hbm4QKKeHgtFbwAqKogvAs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-5 w-5" /> Entrar no grupo
            </a>
          </Button>
        </div>
      </section>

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
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m) => {
            const name = m.display_name || "Membro";
            const initials = name.split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();
            return (
              <Card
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
                className="cursor-pointer transition-shadow hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <CardHeader className="flex flex-row items-center gap-3 pb-2 sm:pb-6">
                  <Avatar className="hidden h-12 w-12 sm:flex">
                    <AvatarImage src={m.avatar_url ?? undefined} alt={name} />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <CardTitle className="text-sm sm:text-base truncate">{name}</CardTitle>
                    <div className="mt-0.5 flex gap-3 text-xs text-muted-foreground sm:hidden">
                      <span className="inline-flex items-center gap-1">
                        <RouteIcon className="h-3 w-3" /> {m.routes_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MessageSquare className="h-3 w-3" /> {m.comments_count}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="hidden space-y-2 text-sm sm:block">
                  {m.bio && <p className="line-clamp-2 text-muted-foreground">{m.bio}</p>}
                  <div className="flex gap-4 text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <RouteIcon className="h-3.5 w-3.5" /> {m.routes_count} rota(s)
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageSquare className="h-3.5 w-3.5" /> {m.comments_count}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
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
                      {r.region && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {r.region}
                        </span>
                      )}
                      {r.difficulty && <span>{r.difficulty}</span>}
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
  );
}
