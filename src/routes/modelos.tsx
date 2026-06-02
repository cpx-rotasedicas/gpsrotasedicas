import { createFileRoute } from "@tanstack/react-router";
import { ModelCard } from "@/components/ModelCard";
import { models } from "@/data/models";

export const Route = createFileRoute("/modelos")({
  head: () => ({
    meta: [
      { title: "Modelos de GPS — GPS Rotas" },
      {
        name: "description",
        content: "Comparativo dos principais GPS Garmin: Navigator V, VI, Zumo XT e Zumo XT2. Specs, dicas e mapas compatíveis.",
      },
      { property: "og:title", content: "Modelos de GPS — GPS Rotas" },
      { property: "og:description", content: "Tudo sobre os principais modelos Garmin." },
      { property: "og:url", content: "/modelos" },
    ],
    links: [{ rel: "canonical", href: "/modelos" }],
  }),
  component: ModelosPage,
});

function ModelosPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Hardware</p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">Modelos de GPS</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Conheça os principais modelos Garmin, suas especificações e dicas específicas para cada um.
          </p>
        </div>
      </section>
      <section className="container mx-auto px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {models.map((m) => <ModelCard key={m.id} model={m} />)}
        </div>
      </section>
    </>
  );
}
