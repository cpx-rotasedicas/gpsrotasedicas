import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Award,
  Bike,
  CheckCircle2,
  Check,
  Copy,
  Gauge,
  Headphones,
  Infinity as InfinityIcon,
  Mountain,
  Share2,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CURSO_OFF_ROAD_CAMPAIGN_URL, CURSO_OFF_ROAD_PUBLIC_URL, CURSO_OFF_ROAD_WHATSAPP_SHARE_URL } from "@/lib/cursoOffRoadShare";
import heroImage from "@/assets/kssim-offroad-hero.jpg.asset.json";
import shareImage from "@/assets/kssim-offroad-compartilhamento-v1.jpg.asset.json";
import subidaImage from "@/assets/kssim-offroad-subida.jpg.asset.json";
import travessiaImage from "@/assets/kssim-offroad-travessia.jpg.asset.json";
import grupoImage from "@/assets/kssim-offroad-grupo.jpg.asset.json";

const SHARE_IMAGE_URL = `https://gpsrotasedicas.com.br${shareImage.url}`;

export const Route = createFileRoute("/curso-off-road")({
  head: () => ({
    meta: [
      { title: "Curso Off-Road — Kssim Off-Road Academy | Em breve" },
      {
        name: "description",
        content:
          "Conheça o curso Kssim Off-Road Academy: pilotagem, segurança, preparação da moto e técnicas para superar obstáculos. Em breve.",
      },
      { property: "og:title", content: "Kssim Off-Road Academy — Em breve" },
      {
        property: "og:description",
        content: "Domine o off-road e acelere a sua paixão. Curso completo de pilotagem com Kssim, em breve.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CURSO_OFF_ROAD_PUBLIC_URL },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Kssim Off-Road Academy — Curso Off-Road em breve" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: CURSO_OFF_ROAD_PUBLIC_URL }],
  }),
  component: CursoOffRoadPage,
});

const foundations = [
  {
    icon: Bike,
    title: "Postura e equilíbrio",
    text: "Controle a moto em inclinações e terrenos variados usando o corpo e as pedaleiras a seu favor.",
  },
  {
    icon: Gauge,
    title: "Frenagem e controle",
    text: "Module os freios em superfícies escorregadias e mantenha o controle em descidas técnicas.",
  },
  {
    icon: Mountain,
    title: "Leitura de terreno",
    text: "Antecipe obstáculos, escolha a melhor trajetória e construa confiança de forma gradual.",
  },
  {
    icon: Wrench,
    title: "Preparação e mecânica",
    text: "Prepare moto e equipamentos e aprenda a resolver imprevistos essenciais durante a trilha.",
  },
];

const terrains = [
  {
    image: subidaImage.url,
    title: "Subidas técnicas",
    text: "Embreagem, tração e posicionamento para vencer inclinações com equilíbrio.",
  },
  {
    image: travessiaImage.url,
    title: "Travessias e lama",
    text: "Leitura de profundidade, direção e inércia para atravessar terrenos úmidos.",
  },
  {
    image: grupoImage.url,
    title: "Trilhas em grupo",
    text: "Distância segura, sinalização de obstáculos e boas práticas com os companheiros.",
  },
];

function CursoOffRoadPage() {
  const [copied, setCopied] = useState(false);

  async function copyShareLink() {
    try {
      await navigator.clipboard.writeText(CURSO_OFF_ROAD_CAMPAIGN_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copie o link do curso:", CURSO_OFF_ROAD_CAMPAIGN_URL);
    }
  }

  return (
    <div className="bg-background text-foreground">
      <section className="relative isolate min-h-[calc(100svh-6rem)] overflow-hidden bg-foreground md:min-h-[calc(100svh-7rem)]">
        <img
          src={heroImage.url}
          alt="Piloto de motocicleta em terreno off-road"
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/85 to-foreground/20" />
        <div className="container relative mx-auto flex min-h-[calc(100svh-6rem)] items-center px-4 py-12 md:min-h-[calc(100svh-7rem)] md:py-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-lg font-extrabold uppercase text-accent-foreground shadow-lg md:text-2xl">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent-foreground motion-reduce:animate-none" />
              Em breve
            </div>
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold text-background md:text-6xl">
              Kssim Off-Road Academy
            </h1>
            <p className="mt-4 max-w-2xl text-xl font-bold text-accent md:text-2xl">
              Domine o Off-Road e acelere a sua paixão
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-background/85 md:text-lg">
              Um método prático para transformar insegurança em técnica, controle e confiança sobre duas rodas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="secondary" size="lg">
                <a href={CURSO_OFF_ROAD_WHATSAPP_SHARE_URL} target="_blank" rel="noopener noreferrer">
                  <Share2 aria-hidden="true" /> Compartilhar no WhatsApp
                </a>
              </Button>
              <Button type="button" variant="outline" size="lg" onClick={() => void copyShareLink()} className="border-background/60 bg-transparent text-background hover:bg-background hover:text-foreground">
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                {copied ? "Link copiado" : "Copiar link para redes sociais"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <p className="font-bold uppercase text-accent">Da insegurança à maestria</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">O guia definitivo da pilotagem off-road</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Uma evolução completa, do nível iniciante ao avançado, organizada para você aprender os fundamentos certos e praticar com propósito.
            </p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {foundations.map(({ icon: Icon, title, text }) => (
              <article key={title} className="bg-background p-6 md:p-8">
                <Icon className="h-8 w-8 text-accent" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-bold uppercase text-accent">Superando obstáculos</p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">Técnica para qualquer terreno</h2>
            </div>
            <p className="max-w-lg text-muted-foreground">
              Fundamentos aplicados a desafios reais para pilotar com mais fluidez e segurança.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {terrains.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-md border border-border bg-card shadow-[var(--shadow-card)]">
                <img src={item.image} alt={item.title} className="aspect-[16/9] w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-foreground py-16 text-background md:py-24">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <ShieldCheck className="h-10 w-10 text-accent" aria-hidden="true" />
            <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">Segurança começa antes da trilha</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-background/75">
              Ajustes de suspensão e comandos, pressão dos pneus, proteções, equipamentos do piloto e um checklist pré-trilha para sair preparado.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Preparação da moto", "Equipamentos de proteção", "Mecânica em campo", "Prevenção de quedas"].map((item) => (
                <li key={item} className="flex items-center gap-3 font-semibold">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-px overflow-hidden rounded-md border border-background/15 bg-background/15">
            {[
              { icon: InfinityIcon, title: "Acesso vitalício", text: "Assista no seu ritmo e acompanhe as atualizações previstas." },
              { icon: Headphones, title: "Suporte direto", text: "Espaço para tirar dúvidas durante a sua evolução." },
              { icon: Award, title: "Certificado oficial", text: "Certificação Kssim Off-Road ao concluir os módulos." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 bg-foreground p-6">
                <Icon className="h-7 w-7 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-background/70">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b-4 border-accent bg-accent py-14 text-accent-foreground">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-bold uppercase">Kssim Off-Road Academy</p>
          <h2 className="mt-2 text-4xl font-extrabold uppercase md:text-6xl">Em breve</h2>
          <p className="mx-auto mt-4 max-w-xl text-base font-medium md:text-lg">
            Novidades sobre o lançamento serão divulgadas aqui no GPS Rotas & Dicas.
          </p>
        </div>
      </section>
    </div>
  );
}