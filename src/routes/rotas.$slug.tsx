import { signRouteFile } from "@/lib/routeFiles.functions";
import { getRouteShareMeta } from "@/lib/routeShare.functions";
import { breadcrumbJsonLd, canonicalLink } from "@/lib/seo";
import { PHOTO_MAX_MB, uploadRouteMedia, validateImage, validateVideo, validateYouTube, youTubeId } from "@/lib/routeMedia";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Download,
  MapPin,
  Route as RouteIcon,
  Share2,
  MessageSquare,
  Pencil,
  Trash2,
  Users,
  Map as MapIcon,
  X,

} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/useAuth";
import { downloadRouteAs } from "@/lib/routeDownload";
import { parseRouteFile, type GpxStats } from "@/lib/gpx";
import { buildRouteShareText } from "@/lib/shareRouteText";
import { RIDING_GROUP_INVITE_URL } from "@/lib/ridingGroupShare";
import { normalizeLevel } from "@/lib/routeLevel";
import { uploadRouteShareCard } from "@/lib/routeShareCard";
import { StarRating } from "@/components/StarRating";
import {
  CompanionPicker,
  MAX_COMPANIONS,
  toWhatsAppNumber,
  type Companion,
} from "@/components/CompanionPicker";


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
  image2_path: string | null;
  video_path: string | null;
  youtube_url: string | null;
  author_name: string;
  user_id: string | null;
  created_at: string;
};

type CompanionView = {
  id: string;
  name: string;
  phone: string | null;
  avatar_path?: string | null;
  avatar_url?: string | null;
};

type Comment = {
  id: string;
  author_name: string;
  content: string;
  created_at: string;
  rating: number | null;
};

export const Route = createFileRoute("/rotas/$slug")({
  loader: async ({ params }) => {
    try {
      return await getRouteShareMeta({ data: { slug: params.slug } });
    } catch {
      return null;
    }
  },
  head: ({ params, loaderData }) => {
    const title = loaderData?.title ?? `Rota ${params.slug}`;
    const fallbackDescription = "Detalhes da rota GPX e comentários da comunidade.";
    const description =
      loaderData?.description?.replace(/\s+/g, " ").trim().slice(0, 200) || fallbackDescription;
    const fullTitle = `${title} — GPS Rotas & Dicas`;
    return {
      meta: [
        { title: fullTitle },
        { name: "description", content: description },
        { property: "og:title", content: fullTitle },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: fullTitle },
        { name: "twitter:description", content: description },
        ...(loaderData?.imageUrl
          ? [
              { property: "og:image", content: loaderData.imageUrl },
              { name: "twitter:image", content: loaderData.imageUrl },
            ]
          : []),
      ],
      links: [canonicalLink(`/rotas/${params.slug}`)],
      scripts: [
        breadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Rotas GPX", path: "/rotas" },
          { name: title, path: `/rotas/${params.slug}` },
        ]),
      ],
    };
  },
  component: RouteDetail,
});

function RouteDetail() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();
  const { user, signInGoogle } = useAuth();
  const [route, setRoute] = useState<RouteRow | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [image2Url, setImage2Url] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [companions, setCompanions] = useState<CompanionView[]>([]);

  const [loading, setLoading] = useState(true);
  const [notFoundFlag, setNotFoundFlag] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function load() {
    setLoading(true);
    const { data: r, error } = await supabase
      .from("routes")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error || !r) {
      setNotFoundFlag(true);
      setLoading(false);
      return;
    }
    setRoute(r as RouteRow);
    if ((r as RouteRow).image_path) {
      try {
        const signed = await signRouteFile({ data: { path: (r as RouteRow).image_path!, expiresIn: 3600 } });
        setImageUrl(signed.signedUrl);
      } catch {
        setImageUrl(null);
      }
    }
    const sign = async (path: string | null) => {
      if (!path) return null;
      try {
        return (await signRouteFile({ data: { path, expiresIn: 3600 } })).signedUrl;
      } catch {
        return null;
      }
    };
    const rr = r as RouteRow;
    setImage2Url(await sign(rr.image2_path));
    setVideoUrl(await sign(rr.video_path));
    const { data: cs } = await supabase
      .from("route_comments")
      .select("*")
      .eq("route_id", (r as RouteRow).id)
      .order("created_at", { ascending: false });
    setComments((cs as Comment[]) ?? []);
    const { data: comps } = await supabase
      .rpc("get_route_companion_names", { _route_id: (r as RouteRow).id });
    let list: CompanionView[] = (comps ?? []).map((c) => ({
      id: c.id,
      name: c.name,
      phone: null,
      avatar_path: c.avatar_path,
    }));
    // Telefones só ficam disponíveis para o dono da rota.
    if (user && (r as RouteRow).user_id === user.id) {
      const { data: priv } = await (
        supabase as unknown as {
          rpc: (
            fn: string,
            args: Record<string, unknown>,
          ) => Promise<{
            data: CompanionView[] | null;
          }>;
        }
      ).rpc("get_route_companions_private", { _route_id: (r as RouteRow).id });
      if (priv) list = priv;
    }
    list = await Promise.all(
      list.map(async (c) => ({ ...c, avatar_url: await sign(c.avatar_path ?? null) })),
    );
    setCompanions(list);

    setLoading(false);

  }

  useEffect(() => {
    void load();
  }, [slug, user?.id]);


  function requireAuth(action: string): boolean {
    if (user) return true;
    toast.info(`Entre com Google para ${action}`, {
      action: { label: "Entrar", onClick: () => void signInGoogle() },
    });
    return false;
  }

  async function download(fmt: "gpx" | "kml") {
    if (!route) return;
    await downloadRouteAs(route.gpx_path, route.slug, fmt);
    // Também baixa a foto da rota, se houver.
    if (imageUrl) {
      try {
        const res = await fetch(imageUrl);
        const blob = await res.blob();
        const ext = (blob.type.split("/")[1] || "jpg").split("+")[0];
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${route.slug}.${ext}`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
      } catch (e) {
        console.warn("Falha ao baixar foto da rota:", e);
      }
    }
  }

  async function deleteRoute() {
    if (!route || !user || route.user_id !== user.id) return;
    setDeleting(true);
    try {
      // Best-effort cleanup of storage objects (RLS for owner).
      const toRemove = [route.gpx_path];
      if (route.image_path && route.image_path.startsWith("photos/")) {
        toRemove.push(route.image_path);
      }
      await supabase.storage.from("gpx-files").remove(toRemove);
      const { error } = await supabase.from("routes").delete().eq("id", route.id);
      if (error) throw error;
      toast.success("Rota excluída");
      void navigate({ to: "/rotas" });
    } catch (err) {
      console.error(err);
      toast.error("Não foi possível excluir");
    } finally {
      setDeleting(false);
    }
  }

  async function shareWhatsApp() {
    if (!route) return;
    const url = typeof window !== "undefined" ? window.location.href : "";
    const title = route.title;

    const rated = comments.filter((c) => c.rating != null);
    const avgRating =
      rated.length > 0
        ? rated.reduce((s, c) => s + (c.rating ?? 0), 0) / rated.length
        : null;

    const base = {
      title,
      url,
      region: route.region,
      distanceKm: route.distance_km,
      elevationM: route.elevation_m,
      difficulty: route.difficulty,
      rating: avgRating,
      ratingCount: rated.length,
      vehicle: (route as RouteRow & { vehicle?: string | null }).vehicle ?? null,
      companions: companions.map((c) => c.name),
    };
    const text = buildRouteShareText(base);

    // Gera/atualiza o cartão de preview (mapa em cima, dados embaixo) que o
    // endpoint /api/rota-share-image serve como og:image. Só o autor consegue
    // gravar no Storage; uma falha aqui nunca impede o compartilhamento.
    if (user && route.user_id === user.id) {
      await uploadRouteShareCard({
        userId: route.user_id,
        routeId: route.id,
        slug: route.slug,
        title,
        region: route.region,
        distanceKm: route.distance_km,
        elevationM: route.elevation_m,
        difficulty: route.difficulty,
        rating: avgRating,
        ratingCount: rated.length,
        imageUrl,
      });
    }

    // Compartilha o LINK em texto (sem imagem anexa): o WhatsApp lê as tags
    // og:* da página e monta o preview com o mapa, título e descrição da
    // rota. Anexar imagem transforma a mensagem em foto com legenda, e o
    // WhatsApp não gera preview de link em legendas.
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({
          title: `Rota GPS – ${title}`,
          text,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
        console.warn("Web Share falhou, abrindo WhatsApp web:", err);
      }
    }

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
    );
  }

  if (loading) {
    return <div className="container mx-auto px-4 py-16">Carregando...</div>;
  }
  if (notFoundFlag || !route) {
    return (
      <div className="container mx-auto px-4 py-16">
        <p className="text-muted-foreground">Rota não encontrada.</p>
        <Button asChild variant="link"><Link to="/rotas">Voltar para Rotas</Link></Button>
      </div>
    );
  }

  const isOwner = !!user && route.user_id === user.id;

  return (
    <div className="container mx-auto px-4 py-10">
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link to="/rotas"><ArrowLeft className="mr-1 h-4 w-4" /> Todas as rotas</Link>
      </Button>

      <div className="grid gap-8 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          {(imageUrl || image2Url) && (
            <div className={`mb-6 grid items-start gap-3 ${imageUrl && image2Url ? "sm:grid-cols-2" : ""}`}>
              {[
                { src: imageUrl, label: "Foto 1 (mapa)" },
                { src: image2Url, label: "Foto 2 (roteiro)" },
              ]
                .filter((g) => g.src)
                .map((g) => (
                  <button
                    key={g.label}
                    type="button"
                    onClick={() => {
                      setLightboxSrc(g.src);
                      setLightbox(true);
                    }}
                    className="block w-full overflow-hidden rounded-xl border border-border"
                  >
                    <img
                      src={g.src!}
                      alt={`${route.title} — ${g.label}`}
                      className="h-auto w-full cursor-zoom-in object-cover transition-opacity hover:opacity-90"
                    />
                  </button>
                ))}
            </div>
          )}
          {(videoUrl || youTubeId(route.youtube_url)) && (
            <div className="mb-6 overflow-hidden rounded-xl border border-border bg-black">
              {videoUrl ? (
                <video src={videoUrl} controls playsInline preload="metadata" className="aspect-video w-full" />
              ) : (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${youTubeId(route.youtube_url)}`}
                  title={`Vídeo da rota ${route.title}`}
                  className="aspect-video w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {route.region && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {route.region}
              </span>
            )}
            {route.difficulty && <Badge variant="secondary">{normalizeLevel(route.difficulty) ?? route.difficulty}</Badge>}
          </div>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="hidden sm:block sm:flex-1" />
            <h1 className="min-w-0 break-words text-center text-xl font-bold leading-tight sm:flex-1 sm:text-2xl md:text-3xl lg:text-4xl" title={route.title}>{route.title}</h1>
            <div className="flex flex-wrap justify-center gap-2 sm:flex-1 sm:justify-end">
              <Button
                asChild
                size="sm"
                variant="outline"
                className="border-sky-600/40 text-sky-700 hover:bg-sky-600/10 hover:text-sky-700"
              >
                <Link to="/rotas/$slug/mapa" params={{ slug: route.slug }} title="Ver mapa da rota">
                  <MapIcon className="mr-1 h-4 w-4" /> Ver mapa
                </Link>
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={shareWhatsApp}
                title="Compartilhar no WhatsApp"
                aria-label="Compartilhar no WhatsApp"
                className="border-green-600/40 text-green-700 hover:bg-green-600/10 hover:text-green-700"
              >
                <Share2 className="h-4 w-4" />
              </Button>
              {isOwner && (
                <>
                  <Button size="sm" variant="outline" onClick={() => setEditOpen(true)}>
                    <Pencil className="mr-1 h-4 w-4" /> Editar
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button size="sm" variant="destructive">
                        <Trash2 className="mr-1 h-4 w-4" /> Excluir
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Excluir rota?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Esta ação é permanente. O arquivo, a imagem e os comentários serão removidos.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => void deleteRoute()}
                          disabled={deleting}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          {deleting ? "Excluindo..." : "Excluir definitivamente"}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </>
              )}
            </div>
          </div>
          <p className="mt-1 text-center text-sm text-muted-foreground">
            Enviada por <strong>{route.author_name}</strong> em{" "}
            {new Date(route.created_at).toLocaleDateString("pt-BR")}
          </p>

          <div className="mt-4 flex justify-center">
            <Button
              asChild
              size="lg"
              className="h-auto min-h-11 w-full whitespace-normal bg-[#40df91] px-4 py-2.5 text-center text-[#08291d] hover:bg-[#7cf0b9] sm:w-auto"
            >
              <a href={RIDING_GROUP_INVITE_URL} target="_blank" rel="noopener noreferrer">
                <Users aria-hidden="true" className="h-4 w-4 shrink-0" /> Entrar no grupo do WhatsApp
              </a>
            </Button>
          </div>

          {route.description && (
            <p className="mt-6 whitespace-pre-line text-foreground/90">{route.description}</p>
          )}

          <div className="mt-6 flex flex-wrap gap-6 rounded-lg border border-border bg-secondary/30 p-4">
            {route.distance_km != null && (
              <div>
                <p className="text-xs uppercase text-muted-foreground">Distância</p>
                <p className="text-lg font-bold">
                  <RouteIcon className="mr-1 inline h-4 w-4" />
                  {route.distance_km} km
                </p>
              </div>
            )}
            {route.elevation_m != null && (
              <div>
                <p className="text-xs uppercase text-muted-foreground">Elevação</p>
                <p className="text-lg font-bold">↑ {route.elevation_m} m</p>
              </div>
            )}
            <div>
              <p className="text-xs uppercase text-muted-foreground">Publicada em</p>
              <p className="text-lg font-bold">
                {new Date(route.created_at).toLocaleDateString("pt-BR")}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase text-muted-foreground">Comentários</p>
              <p className="text-lg font-bold">
                <MessageSquare className="mr-1 inline h-4 w-4" />
                {comments.length}
              </p>
            </div>
          </div>

          {companions.length > 0 && (
            <section className="mt-6 rounded-xl border-2 border-accent/40 bg-accent/5 p-4 sm:p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-accent">
                <Users className="h-5 w-5 shrink-0" /> Participantes do passeio
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {companions.map((c) => {
                  const wa = toWhatsAppNumber(c.phone);
                  const chip = (
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/15 py-1 pl-1 pr-4 text-base font-semibold text-accent">
                      {c.avatar_url ? (
                        <img src={c.avatar_url} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover" />
                      ) : (
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/20 text-sm">
                          {c.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                      {c.name}
                    </span>
                  );
                  return wa ? (
                    <a
                      key={c.id}
                      href={`https://wa.me/${wa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Conversar com ${c.name} no WhatsApp`}
                    >
                      {chip}
                    </a>
                  ) : (
                    <span key={c.id}>{chip}</span>
                  );
                })}
              </div>
            </section>
          )}




          {/* Comments */}
          <section id="comentarios" className="mt-10 scroll-mt-20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-2xl font-bold">
                <MessageSquare className="h-5 w-5" /> Comentários ({comments.length})
              </h2>
              {(() => {
                const rated = comments.filter((c) => c.rating != null);
                if (rated.length === 0) return null;
                const avg = rated.reduce((s, c) => s + (c.rating ?? 0), 0) / rated.length;
                return (
                  <div className="flex items-center gap-2">
                    <StarRating value={avg} readOnly size="md" />
                    <span className="text-sm font-semibold">{avg.toFixed(1)}</span>
                    <span className="text-xs text-muted-foreground">({rated.length})</span>
                  </div>
                );
              })()}
            </div>
            {user ? (
              <CommentForm routeId={route.id} onSent={load} />
            ) : (
              <div className="mt-4 rounded-md border border-border bg-secondary/40 p-4 text-sm">
                <Button onClick={() => void signInGoogle()} size="sm">
                  Entre com Google
                </Button>{" "}
                para comentar.
              </div>
            )}
            <div className="mt-6 space-y-4">
              {comments.length === 0 && (
                <p className="text-sm text-muted-foreground">Seja o primeiro a comentar.</p>
              )}
              {comments.map((c) => (
                <Card key={c.id}>
                  <CardHeader className="pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <CardTitle className="text-base">{c.author_name}</CardTitle>
                      {c.rating != null && <StarRating value={c.rating} readOnly size="sm" />}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {new Date(c.created_at).toLocaleString("pt-BR")}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="whitespace-pre-line text-sm">{c.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-3">
          <Button
            onClick={() => void download("kml")}
            size="lg"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Download className="mr-2 h-4 w-4" /> Baixar para o celular (.KML)
          </Button>
          <Button
            onClick={() => void download("gpx")}
            size="lg"
            variant="outline"
            className="w-full"
          >
            <Download className="mr-2 h-4 w-4" /> Baixar para o GPS (.GPX)
          </Button>
          <Button
            onClick={shareWhatsApp}
            size="lg"
            variant="outline"
            className="w-full border-green-600/40 text-green-700 hover:bg-green-600/10 hover:text-green-700"
          >
            <Share2 className="mr-2 h-4 w-4" /> Compartilhar no WhatsApp
          </Button>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Como usar</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <strong>No celular:</strong> baixe o arquivo <code>.kml</code> e abra direto no app Google Earth (Android ou iPhone) para ver o roteiro no mapa. <strong>No GPS Garmin</strong> (Zumo, Navigator V/VI etc.): baixe o <code>.gpx</code> e importe pelo BaseCamp ou copie para a pasta <code>GPX</code> do aparelho.
            </CardContent>
          </Card>
        </aside>
      </div>

      {/* Edit dialog */}
      {isOwner && (
        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <EditDialog route={route} initialCompanions={companions.map((c) => ({ name: c.name, phone: c.phone, avatar_path: c.avatar_path ?? null, avatar_url: c.avatar_url ?? null }))} onSaved={() => { setEditOpen(false); void load(); }} />
        </Dialog>
      )}

      {/* Lightbox */}
      {lightbox && (lightboxSrc ?? imageUrl) && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(false);
            }}
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={(lightboxSrc ?? imageUrl)!}
            alt={route.title}
            className="max-h-[90vh] max-w-[95vw] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

function CommentForm({ routeId, onSent }: { routeId: string; onSent: () => void }) {
  const { user, profile } = useAuth();
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(0);
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    if (!content.trim()) {
      toast.error("Escreva um comentário");
      return;
    }
    if (rating < 1) {
      toast.error("Dê uma nota de 1 a 5 estrelas");
      return;
    }
    setSending(true);
    const name =
      profile?.display_name ||
      (user.user_metadata?.full_name as string | undefined) ||
      (user.user_metadata?.name as string | undefined) ||
      user.email ||
      "Usuário";
    const { error } = await supabase.from("route_comments").insert({
      route_id: routeId,
      author_name: name.slice(0, 80),
      content: content.trim().slice(0, 1000),
      user_id: user.id,
      rating,
    });
    setSending(false);
    if (error) {
      toast.error("Erro ao enviar comentário");
      return;
    }
    setContent("");
    setRating(0);
    toast.success("Comentário publicado");
    onSent();
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-3 rounded-lg border border-border bg-secondary/20 p-4">
      <div>
        <Label>Sua nota</Label>
        <div className="mt-1 flex items-center gap-2">
          <StarRating value={rating} onChange={setRating} size="lg" />
          <span className="text-sm text-muted-foreground">
            {rating > 0 ? `${rating}/5` : "Selecione de 1 a 5"}
          </span>
        </div>
      </div>
      <div>
        <Label htmlFor="content">Comentário</Label>
        <Textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={1000}
          rows={3}
        />
      </div>
      <Button type="submit" size="lg" disabled={sending} className="w-full text-base font-semibold sm:w-auto">
        {sending ? "Enviando..." : "Enviar comentário"}
      </Button>
    </form>
  );
}

function EditDialog({
  route,
  initialCompanions,
  onSaved,
}: {
  route: RouteRow;
  initialCompanions: Companion[];
  onSaved: () => void;
}) {
  const [form, setForm] = useState({
    title: route.title,
    description: route.description ?? "",
    region: route.region ?? "",
    difficulty: route.difficulty ?? "Moderada",
    distance_km: route.distance_km != null ? String(route.distance_km) : "",
    elevation_m: route.elevation_m != null ? String(route.elevation_m) : "",
  });
  const [companions, setCompanions] = useState<Companion[]>(initialCompanions);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photo2, setPhoto2] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);
  const [youtube, setYoutube] = useState(route.youtube_url ?? "");
  const [removeVideo, setRemoveVideo] = useState(false);
  const [track, setTrack] = useState<{ file: File; stats: GpxStats } | null>(null);
  const [trackError, setTrackError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);


  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function pickTrack(file: File | null) {
    setTrack(null);
    setTrackError(null);
    if (!file) return;
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    if (ext !== "gpx" && ext !== "kml") {
      setTrackError("Use um arquivo .gpx ou .kml");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setTrackError("Arquivo muito grande (máx. 20MB)");
      return;
    }
    try {
      const stats = parseRouteFile(await file.text(), ext);
      if (!stats) {
        setTrackError("Não foi possível ler os pontos deste arquivo");
        return;
      }
      setTrack({ file, stats });
      update("distance_km", String(stats.distance_km));
      update("elevation_m", String(stats.elevation_m));
    } catch (err) {
      console.error(err);
      setTrackError("Falha ao processar o arquivo");
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Título obrigatório");
      return;
    }
    if (trackError) {
      toast.error(trackError);
      return;
    }
    setSaving(true);
    try {
      const errs = [
        photo ? validateImage(photo, PHOTO_MAX_MB, "Foto 1") : null,
        photo2 ? validateImage(photo2, PHOTO_MAX_MB, "Foto 2") : null,
        video ? validateVideo(video) : null,
        validateYouTube(youtube),
      ].filter(Boolean);
      if (errs.length) {
        toast.error(errs[0] as string);
        setSaving(false);
        return;
      }
      const owner = route.user_id!;
      const image_path = photo ? await uploadRouteMedia(owner, "photos", `${route.slug}-1`, photo) : route.image_path;
      const image2_path = photo2 ? await uploadRouteMedia(owner, "photos", `${route.slug}-2`, photo2) : route.image2_path;
      const video_path = video
        ? await uploadRouteMedia(owner, "videos", route.slug, video)
        : removeVideo
          ? null
          : route.video_path;

      // Substituição opcional do arquivo da rota (GPX/KML)
      const oldPath = route.gpx_path;
      let gpx_path = oldPath;
      if (track) {
        const ext = (track.file.name.split(".").pop() || "gpx").toLowerCase();
        const newPath = `${route.user_id}/${route.slug}-${Date.now()}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("gpx-files")
          .upload(newPath, track.file, {
            contentType: ext === "kml" ? "application/vnd.google-earth.kml+xml" : "application/gpx+xml",
            upsert: true,
          });
        if (upErr) throw upErr;
        gpx_path = newPath;
      }

      const { error } = await supabase
        .from("routes")
        .update({
          title: form.title.trim().slice(0, 200),
          description: form.description.trim().slice(0, 2000) || null,
          region: form.region.trim().slice(0, 120) || null,
          difficulty: form.difficulty || null,
          distance_km: form.distance_km ? Number(form.distance_km) : null,
          elevation_m: form.elevation_m ? Number(form.elevation_m) : null,
          image_path,
          image2_path,
          video_path,
          youtube_url: youtube.trim() || null,
          gpx_path,
        })
        .eq("id", route.id);
      if (error) throw error;

      if (track && gpx_path !== oldPath) {
        await supabase.storage.from("gpx-files").remove([oldPath]);
      }

      // Sincroniza os companheiros marcados
      const { error: delErr } = await supabase
        .from("route_companions")
        .delete()
        .eq("route_id", route.id);
      if (delErr) throw delErr;
      if (companions.length > 0) {
        const rows = await Promise.all(
          companions.slice(0, MAX_COMPANIONS).map(async (c, i) => ({
            route_id: route.id,
            name: c.name.slice(0, 80),
            phone: c.phone ? c.phone.slice(0, 20) : null,
            avatar_path: c.avatar_file
              ? await uploadRouteMedia(owner, "avatars", `${route.slug}-${i}`, c.avatar_file)
              : (c.avatar_path ?? null),
          })),
        );
        const { error: compErr } = await supabase.from("route_companions").insert(rows);
        if (compErr) throw compErr;
      }

      toast.success("Rota atualizada!");
      onSaved();
    } catch (err) {
      console.error(err);
      toast.error("Não foi possível salvar");
    } finally {
      setSaving(false);
    }
  }

  return (
    <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Editar rota</DialogTitle>
      </DialogHeader>
      <form onSubmit={save} className="space-y-4">
        <div>
          <Label htmlFor="e-title">Título</Label>
          <Input id="e-title" value={form.title} onChange={(e) => update("title", e.target.value)} maxLength={200} />
        </div>
        <div>
          <Label htmlFor="e-desc">Descrição</Label>
          <Textarea
            id="e-desc"
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            maxLength={2000}
            rows={4}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="e-region">Região</Label>
            <Input id="e-region" value={form.region} onChange={(e) => update("region", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="e-diff">Dificuldade</Label>
            <select
              id="e-diff"
              value={form.difficulty}
              onChange={(e) => update("difficulty", e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
            >
              <option>Fácil</option>
              <option>Moderada</option>
              <option>Difícil</option>
              <option>Extrema</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="e-dist">Distância (km)</Label>
            <Input id="e-dist" type="number" step="0.1" value={form.distance_km} onChange={(e) => update("distance_km", e.target.value)} />
          </div>
          <div>
            <Label htmlFor="e-elev">Elevação (m)</Label>
            <Input id="e-elev" type="number" step="1" value={form.elevation_m} onChange={(e) => update("elevation_m", e.target.value)} />
          </div>
        </div>
        <div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="min-w-0">
              <Label htmlFor="e-photo">Trocar Foto 1 (mapa)</Label>
              <Input id="e-photo" type="file" accept="image/jpeg,image/png" onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} />
            </div>
            <div className="min-w-0">
              <Label htmlFor="e-photo2">{route.image2_path ? "Trocar" : "Adicionar"} Foto 2 (roteiro)</Label>
              <Input id="e-photo2" type="file" accept="image/jpeg,image/png" onChange={(e) => setPhoto2(e.target.files?.[0] ?? null)} />
            </div>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">JPG ou PNG, máx. 8MB cada.</p>
        </div>
        <div>
          <Label htmlFor="e-video">{route.video_path ? "Trocar vídeo" : "Vídeo (opcional)"}</Label>
          <Input id="e-video" type="file" accept="video/mp4" onChange={(e) => setVideo(e.target.files?.[0] ?? null)} />
          {route.video_path && !video && (
            <label className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
              <input type="checkbox" checked={removeVideo} onChange={(e) => setRemoveVideo(e.target.checked)} />
              Remover vídeo atual
            </label>
          )}
          <p className="mt-1 text-xs text-muted-foreground">MP4, máx. 50MB — ou informe um link do YouTube.</p>
          <Input className="mt-2" type="url" value={youtube} onChange={(e) => setYoutube(e.target.value)} placeholder="https://youtube.com/watch?v=..." maxLength={300} />
        </div>
        <div>
          <Label htmlFor="e-track">Substituir arquivo GPX/KML (opcional)</Label>
          <Input
            id="e-track"
            type="file"
            accept=".gpx,.kml"
            onChange={(e) => void pickTrack(e.target.files?.[0] ?? null)}
          />
          {trackError && <p className="mt-1 text-sm text-destructive">{trackError}</p>}
          {track && (
            <p className="mt-1 text-sm text-muted-foreground">
              {track.file.name} — {track.stats.points.length.toLocaleString("pt-BR")} pontos,{" "}
              {track.stats.distance_km} km, ↑ {track.stats.elevation_m} m
            </p>
          )}
        </div>
        <CompanionPicker companions={companions} onChange={setCompanions} />
        <DialogFooter>
          <Button type="submit" disabled={saving}>
            {saving ? "Salvando..." : "Salvar alterações"}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
