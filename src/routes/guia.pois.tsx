import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MapPin, Download, ArrowLeft, Hotel, Wrench, Fuel, ExternalLink } from "lucide-react";
import { pois, poiCategories, poisLastReview, type PoiCategory } from "@/data/guia/pois";
import { poisToGpx, poisToCsv, downloadText } from "@/lib/poiExport";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/guia/pois")({
  head: () => ({
    meta: [
      { title: "POIs para Garmin: hotéis, oficinas e postos | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Baixe pontos de interesse curados para motociclistas em GPX e CSV: hotéis biker-friendly, oficinas de confiança e postos críticos na Ruta 40, Carretera Austral e Patagônia.",
      },
      { property: "og:title", content: "POIs curados para motociclistas — download GPX e CSV" },
      {
        property: "og:description",
        content: "Hotéis com garagem, oficinas de confiança e alertas de combustível para carregar no seu Garmin.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: absoluteUrl("/guia/pois") },
    ],
    links: [canonicalLink("/guia/pois")],
    scripts: [breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Guia do Viajante", path: "/guia" }, { name: "POIs para Garmin", path: "/guia/pois" }])],
  }),
  component: PoisPage,
});

const catIcon: Record<PoiCategory, typeof Hotel> = { hotel: Hotel, oficina: Wrench, combustivel: Fuel };
const catStyle: Record<PoiCategory, string> = {
  hotel: "bg-primary/10 text-primary",
  oficina: "bg-accent/10 text-accent",
  combustivel: "bg-destructive/10 text-destructive",
};

function PoisPage() {
  const [cat, setCat] = useState<PoiCategory | "todos">("todos");
  const [country, setCountry] = useState<string>("todos");

  const countries = useMemo(() => Array.from(new Set(pois.map((p) => p.country))).sort(), []);
  const filtered = useMemo(
    () => pois.filter((p) => (cat === "todos" || p.category === cat) && (country === "todos" || p.country === country)),
    [cat, country],
  );

  const download = (format: "gpx" | "csv", items = filtered, name = "pois-gpsrotas") => {
    if (!items.length) return;
    if (format === "gpx") downloadText(poisToGpx(items, name), `${name}.gpx`, "application/gpx+xml");
    else downloadText(poisToCsv(items), `${name}.csv`, "text/csv");
  };

  return (
    <div className="container mx-auto px-4 py-10 md:py-14">
      <Link to="/guia" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Guia do Viajante
      </Link>

      <header className="mt-4 max-w-3xl">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <MapPin className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Pontos de interesse</p>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">POIs curados para motociclistas</h1>
        <p className="mt-3 text-muted-foreground md:text-lg">
          Pontos de apoio selecionados ao longo das rotas clássicas. Baixe em GPX (waypoints) ou CSV
          para o Garmin POI Loader e tenha tudo na tela do GPS.
        </p>
      </header>

      {/* Coleções */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {poiCategories.map((c) => {
          const Icon = catIcon[c.value];
          const items = pois.filter((p) => p.category === c.value);
          return (
            <div key={c.value} className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${catStyle[c.value]}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-3 font-bold">{c.label}</p>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{c.description}</p>
              <p className="mt-3 text-xs text-muted-foreground">{items.length} pontos</p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 gap-1.5" onClick={() => download("gpx", items, `pois-${c.value}`)}>
                  <Download className="h-3.5 w-3.5" /> GPX
                </Button>
                <Button size="sm" variant="outline" className="flex-1 gap-1.5" onClick={() => download("csv", items, `pois-${c.value}`)}>
                  <Download className="h-3.5 w-3.5" /> CSV
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filtros + lista */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">Todos os pontos</h2>
          <div className="flex gap-2">
            <Button size="sm" className="gap-1.5" onClick={() => download("gpx", pois, "pois-gpsrotas-completo")}>
              <Download className="h-4 w-4" /> Pacote completo GPX
            </Button>
            <Button size="sm" variant="outline" className="gap-1.5" onClick={() => download("csv", pois, "pois-gpsrotas-completo")}>
              <Download className="h-4 w-4" /> CSV
            </Button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {(["todos", ...poiCategories.map((c) => c.value)] as const).map((v) => (
            <button
              key={v}
              onClick={() => setCat(v as PoiCategory | "todos")}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                cat === v ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/50"
              }`}
            >
              {v === "todos" ? "Todas as categorias" : poiCategories.find((c) => c.value === v)?.label}
            </button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {["todos", ...countries].map((c) => (
            <button
              key={c}
              onClick={() => setCountry(c)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                country === c ? "border-accent bg-accent text-accent-foreground" : "border-border bg-card text-muted-foreground hover:border-accent/50"
              }`}
            >
              {c === "todos" ? "Todos os países" : c}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {filtered.map((p) => {
            const Icon = catIcon[p.category];
            return (
              <div key={p.id} className="flex gap-3 rounded-xl border border-border bg-card p-4">
                <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg ${catStyle[p.category]}`}>
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold leading-tight">{p.name}</p>
                    <Badge variant="secondary" className="text-[10px]">{p.country}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{p.note}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{p.region}</span>
                    <a
                      href={`https://www.google.com/maps?q=${p.lat},${p.lon}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                    >
                      {p.lat.toFixed(4)}, {p.lon.toFixed(4)} <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
          {!filtered.length && (
            <p className="text-sm text-muted-foreground">Nenhum ponto para esse filtro.</p>
          )}
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-border bg-secondary/40 p-6 md:p-8">
        <h2 className="text-xl font-bold">Como carregar no seu Garmin</h2>
        <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li><strong className="text-foreground">1.</strong> Baixe o arquivo GPX e conecte o GPS ao computador por USB.</li>
          <li><strong className="text-foreground">2.</strong> Copie o arquivo para a pasta <code>Garmin/GPX</code> do aparelho e reinicie o GPS.</li>
          <li><strong className="text-foreground">3.</strong> Os pontos aparecem em <em>Onde Ir? → Pontos favoritos</em>.</li>
          <li><strong className="text-foreground">4.</strong> Para usar como POI personalizado com alerta de proximidade, baixe o CSV e processe com o Garmin POI Loader.</li>
        </ol>
        <p className="mt-4 text-xs text-muted-foreground">
          {poisLastReview}. Confirme funcionamento e horários no local — estabelecimentos mudam.
        </p>
      </section>
    </div>
  );
}
