import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Cpu, Check, X, Lightbulb, Loader2, Calendar, Banknote, MapIcon, Battery, Droplets, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

type ModelInfo = {
  name: string;
  found: boolean;
  category?: string;
  year?: string;
  summary?: string;
  screen?: string;
  battery?: string;
  waterproof?: string;
  connectivity?: string[];
  specs?: string[];
  compatibleMaps?: string;
  averagePriceBRL?: string;
  averagePriceUSD?: string;
  pros?: string[];
  cons?: string[];
  tip?: string;
  similar?: Array<{ name: string; reason: string; approxPrice?: string }>;
};

const SUGGESTIONS = [
  "Garmin Zumo XT2",
  "Garmin Navigator VI",
  "Garmin Zumo XT",
  "Garmin GPSMAP 67",
  "Garmin Edge 1040",
  "Garmin DriveSmart 76",
];

export const Route = createFileRoute("/modelos")({
  head: () => ({
    meta: [
      { title: "Modelos de GPS — Pesquise qualquer Garmin com IA" },
      {
        name: "description",
        content:
          "Digite o modelo do seu GPS e veja especificações completas, preços médios de mercado e comparativos com modelos similares.",
      },
      { property: "og:title", content: "Modelos de GPS — GPS Rotas" },
      { property: "og:description", content: "Pesquisa inteligente de modelos de GPS." },
      { property: "og:url", content: "/modelos" },
    ],
    links: [{ rel: "canonical", href: "/modelos" }],
  }),
  component: ModelosPage,
});

function ModelosPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState<ModelInfo | null>(null);

  async function search(q?: string) {
    const term = (q ?? query).trim();
    if (!term) {
      toast.error("Digite o modelo do GPS");
      return;
    }
    setQuery(term);
    setLoading(true);
    setInfo(null);
    try {
      const res = await fetch("/api/gps-model", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: term }),
      });
      if (!res.ok) {
        toast.error("Falha na busca");
        return;
      }
      const data = (await res.json()) as ModelInfo;
      setInfo(data);
    } catch (e) {
      console.error(e);
      toast.error("Erro ao consultar a IA");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Hardware</p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">Modelos de GPS</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Digite o modelo do seu GPS e descubra especificações, preços médios de mercado e
            comparativos com modelos similares. Consulta inteligente por IA.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void search();
            }}
            className="mt-6 flex max-w-2xl gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Ex: Garmin Zumo XT2, Navigator VI, Edge 1040..."
                className="h-11 pl-9 text-base"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Button type="submit" size="lg" disabled={loading} className="bg-accent text-accent-foreground hover:bg-accent/90">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Pesquisar"}
            </Button>
          </form>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground">Sugestões:</span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => void search(s)}
                className="text-xs rounded-full border border-border bg-background px-3 py-1 hover:bg-accent/10 hover:border-accent"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
            <p className="mt-3 text-sm">Consultando informações do modelo...</p>
          </div>
        )}

        {!loading && !info && (
          <div className="rounded-xl border border-dashed border-border bg-secondary/30 p-12 text-center">
            <Cpu className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-4 font-semibold">Comece digitando o nome do seu GPS</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Funciona com modelos Garmin, TomTom e outras marcas. Inclui preço médio e comparativos.
            </p>
          </div>
        )}

        {!loading && info && info.found === false && (
          <div className="rounded-xl border border-border bg-card p-8 text-center">
            <p className="font-semibold">Modelo não encontrado</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {info.summary || "Tente reescrever o nome do modelo, por exemplo: 'Garmin Zumo XT2'."}
            </p>
          </div>
        )}

        {!loading && info && info.found !== false && (
          <ModelResult info={info} onCompare={(name) => void search(name)} />
        )}
      </section>
    </>
  );
}

function ModelResult({ info, onCompare }: { info: ModelInfo; onCompare: (n: string) => void }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2">
              {info.category && <Badge variant="secondary">{info.category}</Badge>}
              {info.year && (
                <Badge variant="outline" className="gap-1">
                  <Calendar className="h-3 w-3" /> {info.year}
                </Badge>
              )}
            </div>
            <CardTitle className="mt-2 flex items-center gap-2 text-2xl">
              <Cpu className="h-6 w-6 text-primary" /> {info.name}
            </CardTitle>
            {info.summary && <CardDescription className="text-base">{info.summary}</CardDescription>}
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {info.screen && <SpecItem icon={<MapIcon className="h-4 w-4" />} label="Tela" value={info.screen} />}
            {info.battery && <SpecItem icon={<Battery className="h-4 w-4" />} label="Bateria" value={info.battery} />}
            {info.waterproof && <SpecItem icon={<Droplets className="h-4 w-4" />} label="Resistência" value={info.waterproof} />}
            {info.connectivity && info.connectivity.length > 0 && (
              <SpecItem icon={<Wifi className="h-4 w-4" />} label="Conectividade" value={info.connectivity.join(", ")} />
            )}
          </CardContent>
        </Card>

        {info.specs && info.specs.length > 0 && (
          <Card>
            <CardHeader><CardTitle className="text-lg">Especificações</CardTitle></CardHeader>
            <CardContent>
              <ul className="grid gap-2 sm:grid-cols-2">
                {info.specs.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /> {s}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {(info.pros?.length || info.cons?.length) && (
          <div className="grid gap-4 sm:grid-cols-2">
            {info.pros && info.pros.length > 0 && (
              <Card>
                <CardHeader><CardTitle className="text-base text-primary">Pontos fortes</CardTitle></CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {info.pros.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" /> {p}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
            {info.cons && info.cons.length > 0 && (
              <Card>
                <CardHeader><CardTitle className="text-base text-destructive">Pontos fracos</CardTitle></CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {info.cons.map((c) => (
                      <li key={c} className="flex items-start gap-2 text-sm">
                        <X className="mt-0.5 h-4 w-4 flex-shrink-0 text-destructive" /> {c}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {info.similar && info.similar.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Comparativo com modelos similares</CardTitle>
              <CardDescription>Clique para pesquisar detalhes do modelo similar.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {info.similar.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => onCompare(s.name)}
                  className="block w-full rounded-lg border border-border bg-secondary/30 p-4 text-left transition-colors hover:border-accent hover:bg-accent/10"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold">{s.name}</p>
                    {s.approxPrice && <span className="text-sm text-accent">{s.approxPrice}</span>}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{s.reason}</p>
                </button>
              ))}
            </CardContent>
          </Card>
        )}
      </div>

      <aside className="space-y-4">
        {(info.averagePriceBRL || info.averagePriceUSD) && (
          <Card className="border-accent/40 bg-accent/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Banknote className="h-5 w-5 text-accent" /> Preço médio de mercado
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {info.averagePriceBRL && (
                <div>
                  <p className="text-xs uppercase text-muted-foreground">Brasil</p>
                  <p className="text-xl font-bold">{info.averagePriceBRL}</p>
                </div>
              )}
              {info.averagePriceUSD && (
                <div>
                  <p className="text-xs uppercase text-muted-foreground">Internacional</p>
                  <p className="text-lg font-semibold">{info.averagePriceUSD}</p>
                </div>
              )}
              <p className="pt-2 text-xs text-muted-foreground">
                Valores aproximados estimados por IA — confirme em lojas oficiais.
              </p>
            </CardContent>
          </Card>
        )}

        {info.compatibleMaps && (
          <Card>
            <CardHeader><CardTitle className="text-base">Mapas compatíveis</CardTitle></CardHeader>
            <CardContent className="text-sm text-foreground/80">{info.compatibleMaps}</CardContent>
          </Card>
        )}

        {info.tip && (
          <Card className="border-accent/30 bg-accent/10">
            <CardContent className="flex items-start gap-2 pt-6 text-sm">
              <Lightbulb className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
              <span>{info.tip}</span>
            </CardContent>
          </Card>
        )}
      </aside>
    </div>
  );
}

function SpecItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-secondary/30 p-3">
      <p className="flex items-center gap-1 text-xs uppercase text-muted-foreground">{icon} {label}</p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  );
}
