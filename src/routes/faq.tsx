import { createFileRoute } from "@tanstack/react-router";
import { MessageSquare } from "lucide-react";
import { breadcrumbJsonLd, canonicalLink } from "@/lib/seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Roteiros, GPS e Motociclismo | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Perguntas frequentes sobre roteiros de moto, GPS Garmin, dicas de pilotagem e motociclismo.",
      },
      { property: "og:title", content: "FAQ — Roteiros, GPS e Motociclismo" },
      {
        property: "og:description",
        content: "Perguntas frequentes sobre rotas, GPS e motociclismo.",
      },
      { property: "og:url", content: "https://gpsrotasedicas.com.br/faq" },
    ],
    links: [canonicalLink("/faq")],
    scripts: [
      breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "FAQ", path: "/faq" }]),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_LIST.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

const FAQ_LIST = [
  {
    q: "Qual GPS Garmin é o mais recomendado para motociclistas?",
    a: "Os modelos da linha Zumo (XT, XT2, 396, 595) são os mais indicados — possuem tela anti-reflexo, são à prova d'água (IPX7), resistentes a vibração e operáveis com luvas. Para viagens longas, o Zumo XT2 é o mais completo.",
  },
  {
    q: "Como transferir arquivos GPX para o GPS?",
    a: "Conecte o GPS ao computador via USB, abra a pasta do dispositivo e copie o arquivo .gpx para a pasta /Garmin/GPX/. Alternativamente, use o BaseCamp para enviar rotas e trilhas com mais controle.",
  },
  {
    q: "GPX ou KML — qual usar nas rotas?",
    a: "GPX é o formato padrão para GPS Garmin e a maioria dos dispositivos de navegação. KML é melhor para visualização no Google Earth e Google Maps. Para rodar com a moto, use GPX.",
  },
  {
    q: "Como planejar uma viagem de moto longa?",
    a: "Defina o destino, divida em etapas de 300-500 km/dia, reserve hospedagens com antecedência, verifique postos de combustível na rota, leve kit de primeiros socorros, ferramentas básicas, capa de chuva e documentos da moto sempre à mão.",
  },
  {
    q: "Qual a melhor época para rodar em serras e estradas de terra?",
    a: "Entre abril e setembro (estação seca na maior parte do Brasil). Evite janeiro e fevereiro em regiões como Mantiqueira, Serra do Mar e Chapada — chuvas intensas tornam trechos de terra perigosos.",
  },
  {
    q: "Como cuidar dos pneus em viagens longas?",
    a: "Calibre antes de cada etapa (pressão a frio), verifique desgaste e objetos cravados a cada parada. Pneus mistos (on/off) duram 8-15 mil km; pneus de asfalto 15-25 mil km. Leve um kit de reparo tubeless.",
  },
];

function FaqPage() {
  return (
    <>
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-secondary/40 to-background">
        <div className="container mx-auto px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">FAQ</p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">Perguntas Frequentes</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Roteiros, dicas de viagem, equipamentos, GPS Garmin, manutenção e segurança —
            respostas rápidas para as dúvidas mais comuns.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="mb-4 flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" />
          <h2 className="text-2xl font-bold">Perguntas frequentes</h2>
        </div>
        <Accordion type="single" collapsible className="w-full max-w-3xl">
          {FAQ_LIST.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left text-base font-semibold">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
