import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ListChecks, ArrowLeft, Printer, RotateCcw, Download } from "lucide-react";
import { checklists } from "@/data/guia/checklists";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { downloadText } from "@/lib/poiExport";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/guia/checklists")({
  head: () => ({
    meta: [
      { title: "Checklist de viagem de moto: on-road e off-road | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Checklist prático do que levar na viagem de moto: ferramentas essenciais, camadas de roupa por clima, primeiros socorros e documentos. Marque, imprima e baixe.",
      },
      { property: "og:title", content: "Checklists de preparação para viagem de moto" },
      {
        property: "og:description",
        content: "Ferramentas, equipamento de proteção e primeiros socorros divididos por tipo de viagem.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: absoluteUrl("/guia/checklists") },
    ],
    links: [canonicalLink("/guia/checklists")],
    scripts: [breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Guia do Viajante", path: "/guia" }, { name: "Checklists", path: "/guia/checklists" }])],
  }),
  component: ChecklistsPage,
});

const STORAGE_KEY = "gpsrotas:checklists";

function ChecklistsPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setChecked(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked, hydrated]);

  const toggle = (key: string) => setChecked((c) => ({ ...c, [key]: !c[key] }));

  return (
    <div className="container mx-auto px-4 py-10 md:py-14">
      <Link to="/guia" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary print:hidden">
        <ArrowLeft className="h-4 w-4" /> Guia do Viajante
      </Link>

      <header className="mt-4 max-w-3xl">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ListChecks className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Preparação</p>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">Checklists de viagem</h1>
        <p className="mt-3 text-muted-foreground md:text-lg">
          Marque os itens conforme separa a bagagem — o progresso fica salvo neste navegador. Imprima ou
          baixe a lista para levar junto.
        </p>
      </header>

      <Tabs defaultValue="onroad" className="mt-8">
        <TabsList className="print:hidden">
          {checklists.map((t) => (
            <TabsTrigger key={t.id} value={t.id}>{t.label}</TabsTrigger>
          ))}
        </TabsList>

        {checklists.map((trip) => {
          const all = trip.groups.flatMap((g) => g.items.map((i) => `${trip.id}:${g.id}:${i.id}`));
          const done = all.filter((k) => checked[k]).length;
          const pct = all.length ? Math.round((done / all.length) * 100) : 0;

          const asText = () =>
            [
              `Checklist ${trip.label} — GPS Rotas & Dicas`,
              "",
              ...trip.groups.flatMap((g) => [g.title.toUpperCase(), ...g.items.map((i) => `[ ] ${i.label}`), ""]),
            ].join("\n");

          return (
            <TabsContent key={trip.id} value={trip.id} className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
                <div className="min-w-[240px] flex-1">
                  <p className="text-sm text-muted-foreground">{trip.summary}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <Progress value={pct} className="h-2 flex-1" />
                    <span className="text-sm font-semibold text-primary">{done}/{all.length}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 print:hidden">
                  <Button size="sm" variant="outline" className="gap-1.5" onClick={() => window.print()}>
                    <Printer className="h-4 w-4" /> Imprimir / PDF
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="gap-1.5"
                    onClick={() => downloadText(asText(), `checklist-${trip.id}.txt`, "text/plain")}
                  >
                    <Download className="h-4 w-4" /> Baixar .txt
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="gap-1.5 text-muted-foreground"
                    onClick={() =>
                      setChecked((c) => {
                        const next = { ...c };
                        all.forEach((k) => delete next[k]);
                        return next;
                      })
                    }
                  >
                    <RotateCcw className="h-4 w-4" /> Limpar
                  </Button>
                </div>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {trip.groups.map((g) => (
                  <section key={g.id} className="rounded-2xl border border-border bg-card p-5">
                    <h2 className="text-lg font-bold">{g.title}</h2>
                    <ul className="mt-3 space-y-2.5">
                      {g.items.map((item) => {
                        const key = `${trip.id}:${g.id}:${item.id}`;
                        const isOn = !!checked[key];
                        return (
                          <li key={item.id}>
                            <label className="flex cursor-pointer items-start gap-3 text-sm">
                              <input
                                type="checkbox"
                                checked={isOn}
                                onChange={() => toggle(key)}
                                className="mt-0.5 h-4 w-4 flex-shrink-0 accent-[hsl(var(--primary))]"
                              />
                              <span className={isOn ? "text-muted-foreground line-through" : "text-foreground"}>
                                {item.label}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
