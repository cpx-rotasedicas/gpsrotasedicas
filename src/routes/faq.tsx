import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Sparkles, Loader2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { askFaq } from "@/lib/faq.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Roteiros, GPS e Motociclismo | GPS Rotas" },
      {
        name: "description",
        content:
          "Perguntas frequentes sobre roteiros de moto, GPS Garmin, dicas de pilotagem e motociclismo. Pesquise qualquer dúvida e receba resposta por IA.",
      },
      { property: "og:title", content: "FAQ — Roteiros, GPS e Motociclismo" },
      {
        property: "og:description",
        content: "Pergunte qualquer coisa sobre rotas, GPS e motociclismo — resposta com IA.",
      },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
  component: FaqPage,
});

const SUGGESTED = [
  "Qual o melhor GPS Garmin para viagens de moto longa distância?",
  "Como planejar um roteiro de moto pela Serra da Mantiqueira?",
  "Como instalar mapas customizados no Garmin Zumo?",
  "Quais equipamentos essenciais para uma viagem de moto de 3000 km?",
  "Diferença entre arquivos GPX e KML para roteiros?",
  "Dicas de segurança para pilotar na chuva e estradas molhadas.",
];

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
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [askedQuestion, setAskedQuestion] = useState<string | null>(null);

  async function handleAsk(q?: string) {
    const text = (q ?? question).trim();
    if (text.length < 3) {
      toast.info("Digite uma pergunta com pelo menos 3 caracteres");
      return;
    }
    setLoading(true);
    setAnswer(null);
    setAskedQuestion(text);
    if (q) setQuestion(q);
    try {
      const res = await askFaq({ data: { question: text } });
      setAnswer(res.answer);
    } catch (err) {
      console.error(err);
      const msg = err instanceof Error ? err.message : "Erro";
      if (msg.includes("429")) toast.error("Muitas perguntas, tente em instantes.");
      else if (msg.includes("402"))
        toast.error("Créditos de IA esgotados. Adicione créditos no workspace.");
      else toast.error("Não foi possível obter resposta. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-secondary/40 to-background">
        <div className="container mx-auto px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            FAQ com IA
          </p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">
            Pergunte qualquer coisa sobre rotas, GPS e motociclismo
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Roteiros, dicas de viagem, equipamentos, GPS Garmin, manutenção e segurança.
            Faça sua pergunta e a IA responde em segundos.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleAsk();
            }}
            className="mt-6 flex max-w-2xl flex-col gap-2 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ex.: Melhor roteiro de moto em Minas Gerais?"
                className="h-12 pl-10"
                disabled={loading}
              />
            </div>
            <Button type="submit" size="lg" disabled={loading} className="h-12">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Consultando...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" /> Perguntar
                </>
              )}
            </Button>
          </form>

          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTED.map((s) => (
              <button
                key={s}
                onClick={() => void handleAsk(s)}
                disabled={loading}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-foreground/80 transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        {(loading || answer) && (
          <Card className="mb-10 border-primary/30 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="h-4 w-4 text-primary" /> Resposta da IA
              </CardTitle>
              {askedQuestion && (
                <p className="text-sm font-medium text-foreground/80">"{askedQuestion}"</p>
              )}
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" /> Gerando resposta...
                </div>
              ) : (
                <div className="whitespace-pre-line text-sm leading-relaxed text-foreground/90">
                  {answer}
                </div>
              )}
            </CardContent>
          </Card>
        )}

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
