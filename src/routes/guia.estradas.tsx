import { createFileRoute, Link } from "@tanstack/react-router";
import { CloudSun, ArrowLeft, Mountain, Construction, ExternalLink, LifeBuoy, AlertTriangle } from "lucide-react";
import { andeanPasses, brazilRoads, sosContacts, estradasLastReview } from "@/data/guia/estradas";
import { Badge } from "@/components/ui/badge";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/guia/estradas")({
  head: () => ({
    meta: [
      { title: "Status das estradas e passos andinos | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Condições dos passos fronteiriços andinos, BR-319, Transamazônica e Carretera Austral, com melhor época para viajar e contatos de SOS por país.",
      },
      { property: "og:title", content: "Status das estradas, passos andinos e SOS" },
      {
        property: "og:description",
        content: "Abertura dos passos, obras e bloqueios, melhor temporada e telefones de emergência na América do Sul.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: absoluteUrl("/guia/estradas") },
    ],
    links: [canonicalLink("/guia/estradas")],
    scripts: [breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Guia do Viajante", path: "/guia" }, { name: "Estradas", path: "/guia/estradas" }])],
  }),
  component: EstradasPage,
});

function EstradasPage() {
  return (
    <div className="container mx-auto px-4 py-10 md:py-14">
      <Link to="/guia" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Guia do Viajante
      </Link>

      <header className="mt-4 max-w-3xl">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <CloudSun className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Condições de estrada</p>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">Status das rotas, passos e clima</h1>
        <p className="mt-3 text-muted-foreground md:text-lg">
          Panorama das rotas icônicas que sofrem com o clima, com a melhor época para cada trecho e o link
          oficial para conferir a situação em tempo real antes de sair.
        </p>
      </header>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/5 p-5">
        <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
        <p className="text-sm text-muted-foreground">
          As informações abaixo descrevem o comportamento <strong className="text-foreground">típico</strong> de cada
          trecho. {estradasLastReview}. O status do dia deve sempre ser confirmado no link oficial de cada card.
        </p>
      </div>

      <section className="mt-12">
        <div className="flex items-center gap-2">
          <Mountain className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold">Passos fronteiriços andinos</h2>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {andeanPasses.map((p) => (
            <article key={p.id} className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-lg font-bold leading-tight">{p.name}</h3>
                <Badge variant="secondary">{p.altitude}</Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{p.countries}</p>
              <p className="mt-3 text-sm font-medium text-accent">{p.typicalClosure}</p>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.note}</p>
              <a
                href={p.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Status ao vivo — {p.sourceLabel} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-center gap-2">
          <Construction className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold">Trechos críticos e obras</h2>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {brazilRoads.map((r) => (
            <article key={r.id} className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-lg font-bold leading-tight">{r.name}</h3>
                <Badge variant="outline">{r.region}</Badge>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{r.condition}</p>
              <p className="mt-2 text-sm font-medium text-primary">Melhor época: {r.bestSeason}</p>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{r.note}</p>
              <a
                href={r.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Consultar {r.sourceLabel} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="sos" className="mt-14">
        <div className="flex items-center gap-2">
          <LifeBuoy className="h-5 w-5 text-destructive" />
          <h2 className="text-2xl font-bold">Diretório de SOS e apoio</h2>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Salve estes números no celular e anote em papel — em região remota o aparelho pode ficar sem bateria
          ou sem sinal.
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-secondary text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">País</th>
                <th className="px-4 py-3">Emergência</th>
                <th className="px-4 py-3">Rodovias</th>
                <th className="px-4 py-3">Apoio a motociclistas</th>
              </tr>
            </thead>
            <tbody>
              {sosContacts.map((c) => (
                <tr key={c.country} className="border-t border-border align-top">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold">
                    <span className="mr-1.5">{c.flag}</span>
                    {c.country}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{c.emergency}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.road}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
