import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, MapPin, ListChecks, CloudSun, ArrowRight, Compass, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/guia-hero.jpg.asset.json";
import documentosImg from "@/assets/guia-documentos.jpg.asset.json";
import poisImg from "@/assets/guia-pois.jpg.asset.json";
import checklistsImg from "@/assets/guia-checklists.jpg.asset.json";
import estradasImg from "@/assets/guia-estradas.jpg.asset.json";
import rotaEmGrupoImg from "@/assets/guia-rota-em-grupo.jpg";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

const ogImage = absoluteUrl(heroImg.url);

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
      { property: "og:image", content: ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: ogImage },
      { property: "og:url", content: absoluteUrl("/guia") },
    ],
    links: [canonicalLink("/guia")],
    scripts: [breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Guia do Viajante", path: "/guia" }])],
  }),
  component: GuiaIndex,
});

const blocks = [
  {
    to: "/guia/documentos",
    icon: FileText,
    title: "Documentos e burocracia",
    text: "Carta Verde, SOAT, validade do RG, passaporte e entrada temporária da moto país a país.",
    image: documentosImg.url,
  },
  {
    to: "/guia/pois",
    icon: MapPin,
    title: "POIs para o Garmin",
    text: "Hotéis biker-friendly, oficinas de confiança e postos críticos — download em GPX e CSV.",
    image: poisImg.url,
  },
  {
    to: "/guia/checklists",
    icon: ListChecks,
    title: "Checklists de preparação",
    text: "O que levar em viagem on-road e off-road: ferramentas, camadas de roupa e primeiros socorros.",
    image: checklistsImg.url,
  },
  {
    to: "/guia/estradas",
    icon: CloudSun,
    title: "Status das estradas",
    text: "Passos andinos, BR-319, Transamazônica e o diretório de contatos de SOS por país.",
    image: estradasImg.url,
  },
  {
    to: "/guia/rota-em-grupo",
    icon: Users,
    title: "Rota em Grupo",
    text: "Encontre companheiros de estrada, entre em viagens já organizadas ou crie o seu próprio grupo.",
    image: rotaEmGrupoImg,
    cta: "Encontrar meu grupo",
    search: { q: "", mes: "", estilo: "" },
  },
] as const;

function GuiaIndex() {
  return (
    <div className="relative">
      {/* HERO */}
      <section
        className="relative flex min-h-[420px] items-center justify-center bg-cover bg-center md:min-h-[520px]"
        style={{ backgroundImage: `url(${heroImg.url})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="relative z-10 container mx-auto px-4 py-20 text-center md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            <Compass className="h-3.5 w-3.5" /> Guia do Viajante
          </span>
          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold text-white md:text-6xl">
            Guia do Viajante: documentos, POIs e estradas para viajar de moto
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85 md:text-xl">
            Reunimos o que mais trava viajante na estrada: documentação de fronteira, pontos de apoio para
            carregar no GPS, listas de equipamento e a situação das rotas icônicas da América do Sul.
          </p>
        </div>
      </section>

      {/* CARDS GRID */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {blocks.map((b) => (
            <Link
              key={b.to}
              to={b.to}
              search={"search" in b ? b.search : undefined}
              className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-2xl border border-white/15 bg-cover bg-center p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:min-h-[300px] md:p-8"
              style={{ backgroundImage: `url(${b.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20 transition-opacity duration-300 group-hover:opacity-90" />
              <div className="relative z-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  <b.icon className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-white md:text-2xl">{b.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/85 md:text-base">{b.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-all group-hover:gap-2.5">
                  {"cta" in b ? b.cta : "Acessar"} <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 overflow-hidden rounded-2xl bg-[image:var(--gradient-primary)] p-8 text-primary-foreground shadow-[var(--shadow-elegant)] md:p-12">
          <h2 className="text-2xl font-bold md:text-3xl">Já sabe para onde vai?</h2>
          <p className="mt-2 max-w-2xl text-primary-foreground/85">
            Filtre as rotas GPX por nível de dificuldade e baixe o traçado pronto para o seu Garmin.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-6 gap-2">
            <Link to="/rotas">
              Ver rotas GPX <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
