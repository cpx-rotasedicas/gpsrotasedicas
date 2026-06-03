import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Download, MapPin, Mountain, Route as RouteIcon, Share2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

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
  author_name: string;
  created_at: string;
};

type Comment = {
  id: string;
  author_name: string;
  content: string;
  created_at: string;
};

export const Route = createFileRoute("/rotas/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `Rota ${params.slug} — GPS Rotas` },
      { name: "description", content: "Detalhes da rota GPX e comentários da comunidade." },
    ],
  }),
  component: RouteDetail,
});

function RouteDetail() {
  const { slug } = Route.useParams();
  const [route, setRoute] = useState<RouteRow | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFoundFlag, setNotFoundFlag] = useState(false);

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
    setRoute(r);
    const { data: cs } = await supabase
      .from("route_comments")
      .select("*")
      .eq("route_id", r.id)
      .order("created_at", { ascending: false });
    setComments(cs ?? []);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, [slug]);

  async function downloadGpx() {
    if (!route) return;
    const { data, error } = await supabase.storage
      .from("gpx-files")
      .createSignedUrl(route.gpx_path, 60);
    if (error || !data) {
      toast.error("Não foi possível gerar o link de download");
      return;
    }
    const a = document.createElement("a");
    a.href = data.signedUrl;
    a.download = `${route.slug}.gpx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function share() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({ title: route?.title, url });
        return;
      } catch {
        /* ignore */
      }
    }
    await navigator.clipboard.writeText(url);
    toast.success("Link copiado!");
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

  return (
    <div className="container mx-auto px-4 py-10">
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link to="/rotas"><ArrowLeft className="mr-1 h-4 w-4" /> Todas as rotas</Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {route.region && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{route.region}</span>}
            {route.difficulty && <Badge variant="secondary">{route.difficulty}</Badge>}
          </div>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">{route.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Enviada por <strong>{route.author_name}</strong> em{" "}
            {new Date(route.created_at).toLocaleDateString("pt-BR")}
          </p>

          {route.description && (
            <p className="mt-6 whitespace-pre-line text-foreground/90">{route.description}</p>
          )}

          <div className="mt-6 flex flex-wrap gap-6 rounded-lg border border-border bg-secondary/30 p-4">
            {route.distance_km != null && (
              <div>
                <p className="text-xs uppercase text-muted-foreground">Distância</p>
                <p className="text-lg font-bold"><RouteIcon className="mr-1 inline h-4 w-4" />{route.distance_km} km</p>
              </div>
            )}
            {route.elevation_m != null && (
              <div>
                <p className="text-xs uppercase text-muted-foreground">Elevação</p>
                <p className="text-lg font-bold"><Mountain className="mr-1 inline h-4 w-4" />{route.elevation_m} m</p>
              </div>
            )}
          </div>

          {/* Comments */}
          <section className="mt-10">
            <h2 className="flex items-center gap-2 text-2xl font-bold">
              <MessageSquare className="h-5 w-5" /> Comentários ({comments.length})
            </h2>
            <CommentForm routeId={route.id} onSent={load} />
            <div className="mt-6 space-y-4">
              {comments.length === 0 && (
                <p className="text-sm text-muted-foreground">Seja o primeiro a comentar.</p>
              )}
              {comments.map((c) => (
                <Card key={c.id}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{c.author_name}</CardTitle>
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
          <Button onClick={downloadGpx} size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
            <Download className="mr-2 h-4 w-4" /> Baixar .gpx
          </Button>
          <Button onClick={share} size="lg" variant="outline" className="w-full">
            <Share2 className="mr-2 h-4 w-4" /> Compartilhar
          </Button>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Como usar</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Importe o arquivo <code>.gpx</code> no seu Garmin (Zumo, Navigator V/VI etc.) usando o BaseCamp ou copiando para a pasta <code>GPX</code> do dispositivo.
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function CommentForm({ routeId, onSent }: { routeId: string; onSent: () => void }) {
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !content.trim()) {
      toast.error("Preencha nome e comentário");
      return;
    }
    setSending(true);
    const { error } = await supabase.from("route_comments").insert({
      route_id: routeId,
      author_name: name.trim().slice(0, 80),
      content: content.trim().slice(0, 1000),
    });
    setSending(false);
    if (error) {
      toast.error("Erro ao enviar comentário");
      return;
    }
    setContent("");
    toast.success("Comentário publicado");
    onSent();
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-3 rounded-lg border border-border bg-secondary/20 p-4">
      <div>
        <Label htmlFor="name">Seu nome</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
      </div>
      <div>
        <Label htmlFor="content">Comentário</Label>
        <Textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} maxLength={1000} rows={3} />
      </div>
      <Button type="submit" disabled={sending}>
        {sending ? "Enviando..." : "Comentar"}
      </Button>
    </form>
  );
}
