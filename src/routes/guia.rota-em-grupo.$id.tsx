import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Gauge,
  Loader2,
  MapPin,
  Route as RouteIcon,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { canonicalLink } from "@/lib/seo";
import { useAuth } from "@/lib/useAuth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { DISCLAIMER, formatDateBR, tripDuration, tripImage } from "@/data/grupo";

export const Route = createFileRoute("/guia/rota-em-grupo/$id")({
  head: ({ params }) => ({
    meta: [
      { title: "Viagem em grupo — Rota em Grupo | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Detalhes da viagem em grupo: organizador, participantes, datas, roteiro, paradas, pontos de reagrupamento e regras.",
      },
      { property: "og:title", content: "Viagem em grupo — Rota em Grupo" },
      {
        property: "og:description",
        content:
          "Detalhes da viagem em grupo: organizador, participantes, datas, roteiro, paradas e regras.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink(`/guia/rota-em-grupo/${params.id}`)],
  }),
  component: TripDetailPage,
  errorComponent: ({ error }) => (
    <div role="alert" className="container mx-auto px-4 py-16 text-center text-muted-foreground">
      Não foi possível carregar a viagem: {error instanceof Error ? error.message : String(error)}
    </div>
  ),
  notFoundComponent: () => (
    <div className="container mx-auto px-4 py-16 text-center text-muted-foreground">
      Viagem não encontrada.
    </div>
  ),
});

function initials(name?: string | null) {
  const n = (name ?? "Motociclista").trim();
  return n
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

function TripDetailPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { user, profile, signInGoogle } = useAuth();
  const queryClient = useQueryClient();

  const tripQuery = useQuery({
    queryKey: ["group-trip", id],
    queryFn: async () => {
      const { data, error } = await supabase.from("trips").select("*").eq("id", id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const participantsQuery = useQuery({
    queryKey: ["group-trip-participants", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("trip_participants")
        .select("id, user_id, display_name, role, created_at")
        .eq("trip_id", id)
        .order("created_at", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });

  const stopsQuery = useQuery({
    queryKey: ["group-trip-stops", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("trip_stops")
        .select("id, kind, name, description, position")
        .eq("trip_id", id)
        .order("position", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });

  const trip = tripQuery.data;
  const isOrganizer = !!user && !!trip?.organizer_id && user.id === trip.organizer_id;

  const requestsQuery = useQuery({
    queryKey: ["group-trip-requests", id, user?.id ?? "anon"],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("trip_join_requests")
        .select("id, user_id, display_name, message, status, created_at")
        .eq("trip_id", id)
        .order("created_at", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });

  const participants = participantsQuery.data ?? [];
  const requests = requestsQuery.data ?? [];
  const myRequest = requests.find((r) => r.user_id === user?.id);
  const isParticipant = participants.some((p) => p.user_id === user?.id);
  const seed = trip?.seed_participants ?? 0;
  const confirmed = seed + participants.length;
  const vacancies = Math.max((trip?.max_participants ?? 0) - confirmed, 0);

  function refresh() {
    void queryClient.invalidateQueries({ queryKey: ["group-trip-participants", id] });
    void queryClient.invalidateQueries({ queryKey: ["group-trip-requests", id] });
    void queryClient.invalidateQueries({ queryKey: ["group-trip-counts"] });
  }

  async function requestJoin() {
    if (!user) {
      toast.info("Entre com a sua conta para solicitar participação", {
        action: { label: "Entrar", onClick: () => void signInGoogle() },
      });
      return;
    }
    const { error } = await supabase.from("trip_join_requests").insert({
      trip_id: id,
      user_id: user.id,
      display_name: profile?.display_name ?? user.email ?? null,
    });
    if (error) {
      toast.error("Não foi possível enviar a solicitação.");
      return;
    }
    toast.success("Solicitação enviada ao organizador.");
    refresh();
  }

  async function decide(reqId: string, reqUserId: string, name: string | null, accept: boolean) {
    const { error } = await supabase
      .from("trip_join_requests")
      .update({ status: accept ? "accepted" : "rejected" })
      .eq("id", reqId);
    if (error) {
      toast.error("Não foi possível atualizar a solicitação.");
      return;
    }
    if (accept) {
      await supabase.from("trip_participants").insert({
        trip_id: id,
        user_id: reqUserId,
        display_name: name,
      });
    }
    toast.success(accept ? "Participante confirmado." : "Solicitação recusada.");
    refresh();
  }

  async function removeParticipant(participantId: string) {
    const { error } = await supabase.from("trip_participants").delete().eq("id", participantId);
    if (error) {
      toast.error("Não foi possível remover o participante.");
      return;
    }
    toast.success("Participante removido.");
    refresh();
  }

  async function setStatus(status: string) {
    const { error } = await supabase.from("trips").update({ status }).eq("id", id);
    if (error) {
      toast.error("Não foi possível atualizar a viagem.");
      return;
    }
    toast.success(status === "closed" ? "Inscrições encerradas." : "Viagem cancelada.");
    void queryClient.invalidateQueries({ queryKey: ["group-trip", id] });
    void queryClient.invalidateQueries({ queryKey: ["group-trips"] });
  }

  async function deleteTrip() {
    const { error } = await supabase.from("trips").delete().eq("id", id);
    if (error) {
      toast.error("Não foi possível excluir a viagem.");
      return;
    }
    toast.success("Viagem excluída.");
    void queryClient.invalidateQueries({ queryKey: ["group-trips"] });
    void navigate({ to: "/guia/rota-em-grupo", search: { q: "", mes: "", estilo: "" } });
  }

  if (tripQuery.isLoading) {
    return (
      <div className="container mx-auto flex items-center justify-center px-4 py-24">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <p className="text-muted-foreground">Viagem não encontrada.</p>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/guia/rota-em-grupo" search={{ q: "", mes: "", estilo: "" }}>Voltar para Rota em Grupo</Link>
        </Button>
      </div>
    );
  }

  const days = tripDuration(trip.start_date, trip.end_date);
  const pending = requests.filter((r) => r.status === "pending");

  return (
    <main className="pb-16">
      <section className="relative">
        <img
          src={tripImage(trip.slug)}
          alt={`Foto do destino ${trip.destination}`}
          className="h-[38vh] min-h-[240px] w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        <div className="container relative mx-auto -mt-24 px-4">
          <Button asChild variant="ghost" size="sm" className="mb-3">
            <Link to="/guia/rota-em-grupo" search={{ q: "", mes: "", estilo: "" }}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Rota em Grupo
            </Link>
          </Button>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{trip.riding_style}</Badge>
            {trip.terrain ? <Badge variant="outline">{trip.terrain}</Badge> : null}
            {trip.status !== "open" ? (
              <Badge variant="destructive">
                {trip.status === "closed" ? "Inscrições encerradas" : "Cancelada"}
              </Badge>
            ) : null}
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{trip.title}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4" /> {trip.destination}
              {trip.region ? ` · ${trip.region}` : ""}
            </span>
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-4 w-4" /> {formatDateBR(trip.start_date)}
              {trip.end_date ? ` a ${formatDateBR(trip.end_date)}` : ""}
              {days ? ` · ${days} dia${days > 1 ? "s" : ""}` : ""}
            </span>
            {trip.distance_km ? (
              <span className="inline-flex items-center gap-1">
                <RouteIcon className="h-4 w-4" /> {Number(trip.distance_km).toLocaleString("pt-BR")} km
              </span>
            ) : null}
            {trip.pace ? (
              <span className="inline-flex items-center gap-1">
                <Gauge className="h-4 w-4" /> {trip.pace}
              </span>
            ) : null}
          </p>
        </div>
      </section>

      <section className="container mx-auto mt-8 grid gap-8 px-4 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {trip.description ? (
            <div>
              <h2 className="text-xl font-semibold">Sobre a viagem</h2>
              <p className="mt-2 whitespace-pre-line text-muted-foreground">{trip.description}</p>
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Saída", [trip.origin_city, trip.origin_state].filter(Boolean).join(" / ") || "—"],
              ["Moto recomendada", trip.bike_recommendation || "—"],
              ["Experiência sugerida", trip.experience_level || "—"],
              ["Pontos de reagrupamento", trip.regroup_points || "—"],
              ["Abastecimento", trip.fuel_plan || "—"],
              ["Hospedagem", trip.lodging || "—"],
            ].map(([label, value]) => (
              <div key={label as string} className="rounded-lg border bg-card p-4">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
                <p className="mt-1 whitespace-pre-line text-sm">{value}</p>
              </div>
            ))}
          </div>

          {trip.rules ? (
            <div>
              <h2 className="text-xl font-semibold">Regras do grupo</h2>
              <p className="mt-2 whitespace-pre-line text-muted-foreground">{trip.rules}</p>
            </div>
          ) : null}

          {stopsQuery.data && stopsQuery.data.length > 0 ? (
            <div>
              <h2 className="text-xl font-semibold">Roteiro e paradas</h2>
              <ol className="mt-3 space-y-3">
                {stopsQuery.data.map((s) => (
                  <li key={s.id} className="rounded-lg border bg-card p-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{s.kind}</Badge>
                      <span className="font-medium">{s.name}</span>
                    </div>
                    {s.description ? (
                      <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {trip.notes ? (
            <div>
              <h2 className="text-xl font-semibold">Observações</h2>
              <p className="mt-2 whitespace-pre-line text-muted-foreground">{trip.notes}</p>
            </div>
          ) : null}

          <p className="flex items-start gap-2 rounded-lg border bg-muted/40 p-4 text-xs text-muted-foreground">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {DISCLAIMER} Esta área é destinada a motociclistas legalmente habilitados.
            </span>
          </p>
        </div>

        <aside className="space-y-6">
          <div className="rounded-xl border bg-card p-5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Organizador</p>
            <div className="mt-2 flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{initials(trip.organizer_name)}</AvatarFallback>
              </Avatar>
              <span className="font-medium">{trip.organizer_name ?? "Equipe GPS Rotas & Dicas"}</span>
            </div>

            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <Users className="h-4 w-4" /> {confirmed} de {trip.max_participants}
              </span>
              <span className="text-muted-foreground">
                {vacancies} vaga{vacancies === 1 ? "" : "s"}
              </span>
            </div>

            {!isOrganizer ? (
              <Button
                className="mt-4 w-full"
                disabled={isParticipant || myRequest?.status === "pending" || trip.status !== "open" || vacancies === 0}
                onClick={() => void requestJoin()}
              >
                {isParticipant
                  ? "Você está no grupo"
                  : myRequest?.status === "pending"
                    ? "Solicitação enviada"
                    : trip.status !== "open"
                      ? "Inscrições encerradas"
                      : vacancies === 0
                        ? "Sem vagas"
                        : "Solicitar participação"}
              </Button>
            ) : null}
          </div>

          <div className="rounded-xl border bg-card p-5">
            <p className="text-sm font-semibold">Participantes confirmados</p>
            {seed > 0 ? (
              <p className="mt-1 text-xs text-muted-foreground">
                + {seed} motociclista{seed > 1 ? "s" : ""} já confirmado{seed > 1 ? "s" : ""}
              </p>
            ) : null}
            <ul className="mt-3 space-y-2">
              {participants.length === 0 ? (
                <li className="text-sm text-muted-foreground">Ainda não há participantes na lista.</li>
              ) : (
                participants.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm">
                      <Avatar className="h-7 w-7">
                        <AvatarFallback className="text-[10px]">{initials(p.display_name)}</AvatarFallback>
                      </Avatar>
                      {p.display_name ?? "Motociclista"}
                    </span>
                    {isOrganizer ? (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" aria-label="Remover participante">
                            <X className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Remover participante?</AlertDialogTitle>
                            <AlertDialogDescription>
                              {p.display_name ?? "O motociclista"} deixará de fazer parte deste grupo.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction onClick={() => void removeParticipant(p.id)}>
                              Remover
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    ) : null}
                  </li>
                ))
              )}
            </ul>
          </div>

          {isOrganizer ? (
            <div className="rounded-xl border bg-card p-5">
              <p className="text-sm font-semibold">Solicitações pendentes</p>
              <ul className="mt-3 space-y-3">
                {pending.length === 0 ? (
                  <li className="text-sm text-muted-foreground">Nenhuma solicitação pendente.</li>
                ) : (
                  pending.map((r) => (
                    <li key={r.id} className="rounded-lg border p-3">
                      <p className="text-sm font-medium">{r.display_name ?? "Motociclista"}</p>
                      {r.message ? (
                        <p className="mt-1 text-xs text-muted-foreground">{r.message}</p>
                      ) : null}
                      <div className="mt-2 flex gap-2">
                        <Button size="sm" onClick={() => void decide(r.id, r.user_id, r.display_name, true)}>
                          <Check className="mr-1 h-4 w-4" /> Aceitar
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => void decide(r.id, r.user_id, r.display_name, false)}
                        >
                          <X className="mr-1 h-4 w-4" /> Recusar
                        </Button>
                      </div>
                    </li>
                  ))
                )}
              </ul>

              <div className="mt-5 space-y-2 border-t pt-4">
                {trip.status === "open" ? (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" className="w-full">
                        Encerrar inscrições
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Encerrar as inscrições?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Novos motociclistas não poderão mais solicitar participação.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Voltar</AlertDialogCancel>
                        <AlertDialogAction onClick={() => void setStatus("closed")}>
                          Encerrar
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                ) : null}

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full">
                      Cancelar viagem
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Cancelar esta viagem?</AlertDialogTitle>
                      <AlertDialogDescription>
                        A viagem ficará marcada como cancelada para todos os participantes.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Voltar</AlertDialogCancel>
                      <AlertDialogAction onClick={() => void setStatus("cancelled")}>
                        Cancelar viagem
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" className="w-full text-destructive">
                      Excluir definitivamente
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Excluir a viagem?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Esta ação não pode ser desfeita e remove participantes e solicitações.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Voltar</AlertDialogCancel>
                      <AlertDialogAction onClick={() => void deleteTrip()}>Excluir</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ) : null}
        </aside>
      </section>
    </main>
  );
}
