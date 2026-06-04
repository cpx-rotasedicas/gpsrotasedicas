import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MapPin, Upload, Mountain, Route as RouteIcon, Search, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { uniqueSlug } from "@/lib/slug";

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
  created_at: string;
};

type RouteWithImage = RouteRow & { image_url: string | null };

export const Route = createFileRoute("/rotas/")({
  head: () => ({
    meta: [
      { title: "Rotas GPX — Baixe, compartilhe e comente roteiros para GPS" },
      {
        name: "description",
        content:
          "Comunidade de rotas GPX para motociclistas e viajantes. Baixe arquivos para o seu Garmin, envie suas próprias rotas e deixe comentários.",
      },
      { property: "og:title", content: "Rotas GPX — GPS Rotas Dicas Atualizações" },
      {
        property: "og:description",
        content: "Baixe, envie e comente rotas GPX. Inspirado no Wikiloc e Strava.",
      },
    ],
    links: [{ rel: "canonical", href: "/rotas" }],
  }),
  component: RotasPage,
});

function RotasPage() {
  const [routes, setRoutes] = useState<RouteWithImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [openUpload, setOpenUpload] = useState(false);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from("routes")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      toast.error("Erro ao carregar rotas");
    } else {
      const rows = (data ?? []) as RouteRow[];
      const withImgs = await Promise.all(
        rows.map(async (r) => {
          let image_url: string | null = null;
          if (r.image_path) {
            const { data: signed } = await supabase.storage
              .from("gpx-files")
              .createSignedUrl(r.image_path, 60 * 60);
            image_url = signed?.signedUrl ?? null;
          }
          return { ...r, image_url };
        }),
      );
      setRoutes(withImgs);
    }
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  const filtered = routes.filter((r) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      r.title.toLowerCase().includes(q) ||
      (r.region ?? "").toLowerCase().includes(q) ||
      (r.description ?? "").toLowerCase().includes(q)
    );
  });

  async function downloadGpx(path: string, slug: string) {
    const { data, error } = await supabase.storage
      .from("gpx-files")
      .createSignedUrl(path, 60);
    if (error || !data) {
      toast.error("Não foi possível gerar o link de download");
      return;
    }
    const a = document.createElement("a");
    a.href = data.signedUrl;
    a.download = `${slug}.gpx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  return (
    <>
      {/* HERO */}
      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">Comunidade</p>
              <h1 className="mt-2 text-3xl font-bold md:text-5xl">Rotas GPX</h1>
              <p className="mt-3 text-muted-foreground md:text-lg">
                Baixe rotas no formato <strong>.gpx</strong> para o seu GPS, envie seus próprios trajetos
                e comente os roteiros da comunidade. Inspirado no Wikiloc e no Strava.
              </p>
            </div>
            <Dialog open={openUpload} onOpenChange={setOpenUpload}>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Upload className="mr-2 h-4 w-4" /> Enviar rota
                </Button>
              </DialogTrigger>
              <UploadDialog
                onSuccess={() => {
                  setOpenUpload(false);
                  void load();
                }}
              />
            </Dialog>
          </div>
        </div>
      </section>

      {/* LIST */}
      <section className="container mx-auto px-4 py-12">
        <div className="mb-6 flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por título, região..."
              className="pl-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <p className="text-sm text-muted-foreground">{filtered.length} rota(s)</p>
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
              onClick={() => setOpenUpload(true)}
            >
              <Upload className="mr-2 h-4 w-4" /> Enviar a primeira rota
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r) => (
              <Card key={r.id} className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
                {r.image_url ? (
                  <Link to="/rotas/$slug" params={{ slug: r.slug }} className="block">
                    <img
                      src={r.image_url}
                      alt={`Foto da rota ${r.title}`}
                      loading="lazy"
                      className="h-44 w-full object-cover"
                    />
                  </Link>
                ) : (
                  <div className="flex h-44 w-full items-center justify-center bg-secondary/50 text-muted-foreground">
                    <RouteIcon className="h-10 w-10 opacity-40" />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    {r.region && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {r.region}
                      </span>
                    )}
                    {r.difficulty && <Badge variant="secondary">{r.difficulty}</Badge>}
                  </div>
                  <CardTitle className="mt-2 text-lg">
                    <Link to="/rotas/$slug" params={{ slug: r.slug }} className="hover:text-primary">
                      {r.title}
                    </Link>
                  </CardTitle>
                  {r.description && (
                    <CardDescription className="line-clamp-2">{r.description}</CardDescription>
                  )}
                </CardHeader>
                <CardContent className="mt-auto flex items-center justify-between text-sm">
                  <div className="flex gap-4 text-muted-foreground">
                    {r.distance_km != null && (
                      <span className="inline-flex items-center gap-1">
                        <RouteIcon className="h-3.5 w-3.5" /> {r.distance_km} km
                      </span>
                    )}
                    {r.elevation_m != null && (
                      <span className="inline-flex items-center gap-1">
                        <Mountain className="h-3.5 w-3.5" /> {r.elevation_m} m
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => downloadGpx(r.gpx_path, r.slug)}
                      title="Baixar .gpx"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </Button>
                    <span className="text-xs text-muted-foreground">por {r.author_name}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function UploadDialog({ onSuccess }: { onSuccess: () => void }) {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    region: "",
    difficulty: "Moderada",
    distance_km: "",
    elevation_m: "",
    author_name: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      toast.error("Selecione um arquivo .gpx");
      return;
    }
    if (!file.name.toLowerCase().endsWith(".gpx")) {
      toast.error("O arquivo precisa ter extensão .gpx");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Arquivo muito grande (máx. 10MB)");
      return;
    }
    if (!form.title.trim() || !form.author_name.trim()) {
      toast.error("Preencha título e seu nome");
      return;
    }

    if (photo) {
      if (!photo.type.startsWith("image/")) {
        toast.error("A foto precisa ser uma imagem");
        return;
      }
      if (photo.size > 5 * 1024 * 1024) {
        toast.error("Foto muito grande (máx. 5MB)");
        return;
      }
    }

    setSubmitting(true);
    try {
      const slug = uniqueSlug(form.title);
      const path = `${slug}.gpx`;
      const { error: upErr } = await supabase.storage
        .from("gpx-files")
        .upload(path, file, { contentType: "application/gpx+xml" });
      if (upErr) throw upErr;

      let image_path: string | null = null;
      if (photo) {
        const ext = (photo.name.split(".").pop() || "jpg").toLowerCase();
        const imgPath = `photos/${slug}.${ext}`;
        const { error: imgErr } = await supabase.storage
          .from("gpx-files")
          .upload(imgPath, photo, { contentType: photo.type, upsert: true });
        if (imgErr) throw imgErr;
        image_path = imgPath;
      }

      const { error: insErr } = await supabase.from("routes").insert({
        slug,
        title: form.title.trim().slice(0, 200),
        description: form.description.trim().slice(0, 2000) || null,
        region: form.region.trim().slice(0, 120) || null,
        difficulty: form.difficulty || null,
        distance_km: form.distance_km ? Number(form.distance_km) : null,
        elevation_m: form.elevation_m ? Number(form.elevation_m) : null,
        gpx_path: path,
        image_path,
        author_name: form.author_name.trim().slice(0, 80),
      });
      if (insErr) throw insErr;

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
    <DialogContent className="max-w-lg">
      <DialogHeader>
        <DialogTitle>Enviar uma rota GPX</DialogTitle>
      </DialogHeader>
      <form onSubmit={onSubmit} className="space-y-4">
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
            rows={3}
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
              <option>Fácil</option>
              <option>Moderada</option>
              <option>Difícil</option>
              <option>Extrema</option>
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
          <Label htmlFor="author">Seu nome *</Label>
          <Input
            id="author"
            value={form.author_name}
            onChange={(e) => update("author_name", e.target.value)}
            maxLength={80}
            required
          />
        </div>
        <div>
          <Label htmlFor="file">Arquivo .gpx *</Label>
          <Input
            id="file"
            type="file"
            accept=".gpx,application/gpx+xml"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            required
          />
          <p className="mt-1 text-xs text-muted-foreground">Máx. 10MB</p>
        </div>
        <div>
          <Label htmlFor="photo">Foto da rota</Label>
          <Input
            id="photo"
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Aparecerá no card da rota. JPG ou PNG, máx. 5MB.
          </p>
        </div>
        <DialogFooter>
          <Button type="submit" disabled={submitting} className="bg-accent text-accent-foreground hover:bg-accent/90">
            {submitting ? "Enviando..." : "Publicar rota"}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
