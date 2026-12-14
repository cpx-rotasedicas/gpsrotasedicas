import { createFileRoute } from "@tanstack/react-router";
import { PostCard } from "@/components/PostCard";
import { posts } from "@/data/posts";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/dicas/")({
  head: () => ({
    meta: [
      { title: "Blog — Dicas e Tutoriais para GPS Garmin | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Artigos sobre manutenção, instalação de mapas, viagens de moto e resolução de problemas em GPS Garmin.",
      },
      { property: "og:title", content: "Blog — Dicas & Tutoriais" },
      {
        property: "og:description",
        content: "Conteúdo prático sobre GPS Garmin: manutenção, viagens e problemas comuns.",
      },
      { property: "og:url", content: absoluteUrl("/dicas") },
    ],
    links: [canonicalLink("/dicas")],
    scripts: [breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Dicas e Tutoriais", path: "/dicas" }])],
  }),
  component: DicasPage,
});

function DicasPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Blog</p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">Dicas & Tutoriais</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Artigos completos para você cuidar do seu GPS, resolver problemas comuns e tirar o
            máximo dele em qualquer viagem.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
