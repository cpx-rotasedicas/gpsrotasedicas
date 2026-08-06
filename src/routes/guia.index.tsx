import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, MapPin, ListChecks, CloudSun, ArrowRight, Compass } from "lucide-react";

export const Route = createFileRoute("/guia/")({
  head: () => ({
    meta: [
      { title: "Guia do Viajante — documentos, POIs e estradas | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Tudo o que o motociclista precisa antes de cruzar a América do Sul: documentos e seguros, POIs para Garmin, checklists de preparação e status de estradas e passos andinos.",
      },
      { property: "og:title", content: "Guia do Viajante — GPS Rotas & Dicas" },
      {
        property: "og:description",
        content: "Documentos, POIs para Garmin, checklists e status das estradas para viagens de moto na América do Sul.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GuiaIndex,
});

const blocks = [
  {
    to: "/guia/documentos",
    icon: FileText,
    title: "Documentos e burocracia",
    text: "Carta Verde, SOAT, validade do RG, passaporte e entrada temporária da moto país a país.",
  },
  {
    to: "/guia/pois",
    icon: MapPin,
    title: "POIs para o Garmin",
    text: "Hotéis biker-friendly, oficinas de confiança e postos críticos — download em GPX e CSV.",
  },
  {
    to: "/guia/checklists",
    icon: ListChecks,
    title: "Checklists de preparação",
    text: "O que levar em viagem on-road e off-road: ferramentas, camadas de roupa e primeiros socorros.",
  },
  {
    to: "/guia/estradas",
    icon: CloudSun,
    title: "Status das estradas",
    text: "Passos andinos, BR-319, Transamazônica e o diretório de contatos de SOS por país.",
  },
] as const;

function GuiaIndex() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
          <Compass className="h-3.5 w-3.5" /> Guia do Viajante
        </span>
        <h1 className="mt-4 text-3xl font-extrabold md:text-5xl">
          Prepare a viagem antes de girar o acelerador
        </h1>
        <p className="mt-4 text-muted-foreground md:text-lg">
          Reunimos o que mais trava viajante na estrada: documentação de fronteira, pontos de apoio para
          carregar no GPS, listas de equipamento e a situação das rotas icônicas da América do Sul.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {blocks.map((b) => (
          <Link
            key={b.to}
            to={b.to}
            className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg md:p-8"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <b.icon className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold">{b.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{b.text}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary transition-all group-hover:gap-2.5">
              Acessar <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-12 overflow-hidden rounded-2xl bg-[image:var(--gradient-primary)] p-8 text-primary-foreground shadow-[var(--shadow-elegant)] md:p-12">
        <h2 className="text-2xl font-bold md:text-3xl">Já sabe para onde vai?</h2>
        <p className="mt-2 max-w-2xl text-primary-foreground/85">
          Filtre as rotas GPX por nível de dificuldade e baixe o traçado pronto para o seu Garmin.
        </p>
        <Link
          to="/rotas"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-background px-5 py-3 text-sm font-semibold text-primary transition-transform hover:scale-[1.02]"
        >
          Ver rotas GPX <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
