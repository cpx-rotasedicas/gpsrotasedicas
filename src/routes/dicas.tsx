import { createFileRoute } from "@tanstack/react-router";
import { TipCard } from "@/components/TipCard";
import { tips } from "@/data/tips";

export const Route = createFileRoute("/dicas")({
  head: () => ({
    meta: [
      { title: "Dicas & Tutoriais — GPS Rotas" },
      {
        name: "description",
        content: "Tutoriais práticos: como atualizar GPS, resolver Ghost Touch, manutenção e mais.",
      },
      { property: "og:title", content: "Dicas & Tutoriais — GPS Rotas" },
      { property: "og:description", content: "Guias práticos para o seu GPS Garmin." },
      { property: "og:url", content: "/dicas" },
    ],
    links: [{ rel: "canonical", href: "/dicas" }],
  }),
  component: DicasPage,
});

function DicasPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Conhecimento</p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">Dicas & Tutoriais</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Guias passo a passo para você tirar o máximo do seu GPS — da primeira atualização à
            resolução de problemas avançados.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tips.map((t) => <TipCard key={t.id} tip={t} />)}
        </div>
      </section>
    </>
  );
}
