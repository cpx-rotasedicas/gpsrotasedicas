import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { MapCard } from "@/components/MapCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { maps, regionFilters } from "@/data/maps";
import aventuraImg from "@/assets/aventura.png.asset.json";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/mapas")({
  head: () => ({
    meta: [
      { title: "Mapas para Download — GPS Rotas & Dicas" },
      {
        name: "description",
        content: "Mapas Garmin 2027 para América do Sul, Central, Norte e Europa. Downloads gratuitos por região.",
      },
      { property: "og:title", content: "Mapas para Download — GPS Rotas & Dicas" },
      { property: "og:description", content: "Mapas Garmin 2027 prontos para download." },
      { property: "og:url", content: absoluteUrl("/mapas") },
    ],
    links: [canonicalLink("/mapas")],
    scripts: [breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Mapas", path: "/mapas" }])],
  }),
  component: MapasPage,
});

function MapasPage() {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState<string>("Todas");

  const filtered = useMemo(() => {
    return maps.filter((m) => {
      const matchQ = (m.name + " " + m.countries).toLowerCase().includes(q.toLowerCase());
      const matchR = region === "Todas" || m.region === region;
      return matchQ && matchR;
    });
  }, [q, region]);

  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Mapas</p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">Mapas Garmin</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Selecione sua região e veja os detalhes. Todos compatíveis com os principais modelos
            Garmin. Entre em contato para consultar valores e instalação.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por país ou região..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger className="sm:w-64"><SelectValue /></SelectTrigger>
            <SelectContent>
              {regionFilters.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {filtered.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">Nenhum mapa encontrado.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((m) => <MapCard key={m.id} map={m} />)}
          </div>
        )}
      </section>

      <section className="container mx-auto px-4 pb-16">
        <img
          src={aventuraImg.url}
          alt="Sua próxima aventura começa aqui — prepare seu aparelho, revise o equipamento e boa viagem"
          loading="lazy"
          className="w-full rounded-2xl border border-border shadow"
        />
      </section>
    </>
  );
}
