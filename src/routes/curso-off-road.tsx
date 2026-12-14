import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerCourseInterest } from "@/lib/courseInterest.functions";
import { CURSO_OFF_ROAD_CAMPAIGN_URL, CURSO_OFF_ROAD_PUBLIC_URL, CURSO_OFF_ROAD_WHATSAPP_SHARE_URL, courseInterestWhatsAppUrl } from "@/lib/cursoOffRoadShare";
import shareImage from "@/assets/kssim-offroad-foto-link-v2.jpg.asset.json";
import subidaImage from "@/assets/big-trail-subidas.jpg";
import travessiaImage from "@/assets/big-trail-travessias.jpg";
import socialImage from "@/assets/curso-terrenos-social-v4.jpg.asset.json";
import posterImage from "@/assets/curso-big-trail-inscricao-kssim.png.asset.json";
import grupoImage from "@/assets/big-trail-grupo.jpg";
import rodoviaImage from "@/assets/big-trail-rodovias.jpg";
import gpsImage from "@/assets/big-trail-gps.jpg";
import primeirosSocorrosImage from "@/assets/big-trail-primeiros-socorros.jpg";

const SHARE_IMAGE_URL = `https://gpsrotasedicas.com.br${socialImage.url}`;

export const Route = createFileRoute("/curso-off-road")({
  head: () => ({
    meta: [
      { title: "Curso Off-Road — Kssim Off-Road Academy | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Conheça o curso Kssim Off-Road Academy: pilotagem, segurança, preparação da moto e técnicas para superar obstáculos. Em breve.",
      },
      { property: "og:title", content: "Curso Big Trail Sem Medo — Kssim On/Off-Road | Em breve" },
      {
        property: "og:description",
        content: "Domine o On/Off Road: equilíbrio, postura, frenagem e superação de obstáculos. Do iniciante ao avançado. Em breve.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CURSO_OFF_ROAD_PUBLIC_URL },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Big-trails em travessia de água, trilha rochosa e areia — Técnica para qualquer terreno" },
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
    image: subidaImage,
    alt: "Piloto equipado em moto big-trail subindo uma trilha rochosa",
    title: "Subidas técnicas",
    text: "Embreagem, tração e posicionamento para vencer inclinações com equilíbrio.",
  },
  {
    image: travessiaImage,
    alt: "Moto big-trail atravessando um trecho raso com água e lama",
    title: "Travessias de rios e areias",
    text: "Leitura de profundidade, direção e inércia para atravessar terrenos úmidos e areno",
  },
  {
    image: grupoImage,
    alt: "Pilotos em motos big-trail percorrendo uma trilha em grupo com distância segura",
    title: "Passeios em grupo",
    text: "Distância segura, sinalização de obstáculos e boas práticas com os companheiros.",
  },
  {
    image: rodoviaImage,
    alt: "Piloto em moto big-trail com bagagem viajando por uma rodovia asfaltada",
    title: "Longas viagens por rodovias",
    text: "Planejamento de etapas, postura, ritmo e paradas para viajar por rodovias com conforto e segurança.",
  },
  {
    image: gpsImage,
    alt: "Piloto de big-trail consultando o GPS entre uma rodovia e uma estrada de terra",
    title: "Navegação On/off road por GPS",
    text: "Planejamento de rotas, leitura de mapas e orientação por GPS para passeios no asfalto e fora dele.",
  },
  {
    image: primeirosSocorrosImage,
    alt: "Motociclistas com kit de primeiros socorros ao lado de motos big-trail",
    title: "Primeiros socorros",
    text: "Segurança no local, acionamento de resgate e cuidados iniciais para prestar apoio em situações de emergência durante o passeio.",
  },
];

function CursoOffRoadPage() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [confirmedUrl, setConfirmedUrl] = useState("");
  const register = useServerFn(registerCourseInterest);

  async function submitInterest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const digits = phone.replace(/\D/g, "");
    const normalized = digits.startsWith("55") && (digits.length === 12 || digits.length === 13) ? digits : `55${digits}`;
    if (!/^55[0-9]{10,11}$/.test(normalized)) {
      setFormError("Informe um WhatsApp brasileiro com DDD.");
      return;
    }
    if (!consent) {
      setFormError("Autorize o contato sobre o curso para continuar.");
      return;
    }
    setFormError("");
    setSubmitting(true);
    try {
      const campaignParam = new URLSearchParams(window.location.search).get("campanha") ?? "curso-off-road";
      const campaign = /^[a-zA-Z0-9_-]{1,80}$/.test(campaignParam) ? campaignParam : "curso-off-road";
      const result = await register({ data: { name: name.trim(), phone: normalized, email: email.trim(), consent: true, campaign, website } });
      if (!result.ok) throw new Error("Cadastro não confirmado");
      const url = courseInterestWhatsAppUrl(name.trim());
      setConfirmedUrl(url);
      window.open(url, "_blank", "noopener,noreferrer");
    } catch {
      setFormError("Não foi possível salvar seu interesse. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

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
          src={shareImage.url}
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
              Kssim&nbsp; On/Off Road
            </h1>
            <p className="mt-4 max-w-2xl text-xl font-bold text-accent md:text-2xl">
              // Curso Big Trail Sem Medo 
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-background/85 md:text-lg">
              Um método prático para transformar insegurança em técnica, controle e confiança sobre duas rodas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="#interesse-curso">Quero receber novidades</a>
              </Button>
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

      <section id="interesse-curso" className="border-b border-border bg-secondary py-14 md:py-20">
        <div className="container mx-auto grid items-start gap-8 px-4 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <div>
            <p className="font-bold uppercase text-accent">CURSO BIG TRAIL SEM MEDO</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Saiba quando o curso chegar</h2>
            <img src={posterImage.url} alt="Curso de pilotagem Big Trail Kssim — Domine qualquer terreno, em breve" width={1264} height={848} className="mt-6 block h-auto w-full rounded-md" loading="lazy" />
            <p className="mt-4 max-w-lg text-muted-foreground">Deixe seus dados para receber novidades sobre o Curso KSSIM ON/OFF-ROAD CURSO BIG TRAIL SEM MEDO</p>
          </div>
          {confirmedUrl ? (
            <div className="self-center" role="status" aria-live="polite">
              <CheckCircle2 className="h-9 w-9 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-2xl font-bold">Interesse registrado!</h3>
              <p className="mt-2 text-muted-foreground">Se a conversa não abriu automaticamente, continue pelo botão abaixo.</p>
              <Button asChild className="mt-5" size="lg">
                <a href={confirmedUrl} target="_blank" rel="noopener noreferrer">Abrir conversa no WhatsApp</a>
              </Button>
            </div>
          ) : (
            <form onSubmit={(event) => void submitInterest(event)} className="grid min-w-0 gap-5 lg:pt-2" aria-label="Receber novidades do curso">
              <div className="grid gap-2">
                <Label htmlFor="interest-name">Nome</Label>
                <Input id="interest-name" autoComplete="name" required minLength={2} maxLength={100} value={name} onChange={(event) => setName(event.target.value)} placeholder="Seu nome" />
              </div>
              <div className="grid gap-5">
                <div className="grid gap-2">
                  <Label htmlFor="interest-phone">WhatsApp com DDD</Label>
                  <Input id="interest-phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={20} value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="(31) 99999-9999" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="interest-email">E-mail</Label>
                  <Input id="interest-email" type="email" autoComplete="email" required maxLength={255} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@exemplo.com" />
                </div>
              </div>
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="interest-website">Site</label>
                <input id="interest-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
              </div>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required className="mt-1 h-4 w-4 accent-primary" />
                Autorizo o GPS Rotas & Dicas a entrar em contato comigo por WhatsApp e e-mail sobre o Curso Off-Road Kssim.
              </label>
              {formError && <p role="alert" className="text-sm text-destructive">{formError}</p>}
              <Button type="submit" size="lg" disabled={submitting} className="w-full">
                {submitting ? "Registrando…" : "Tenho interesse"}
              </Button>
            </form>
          )}
        </div>
      </section>

      <section className="border-b border-border py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <p className="font-bold uppercase text-accent">Da insegurança à maestria</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">O guia definitivo da pilotagem On/Off-road sem medo</h2>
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
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {terrains.map((item) => (
              <article key={item.title} className="overflow-hidden rounded-md border border-border bg-card shadow-[var(--shadow-card)]">
                <img src={item.image} alt={item.alt} width={1536} height={1024} loading="lazy" className="aspect-[3/2] w-full object-cover" />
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
            <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">Segurança começa antes do passeio</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-background/75">
              Ajustes de suspensão e comandos, pressão dos pneus, proteções, equipamentos do piloto e um checklist para sair preparado.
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
          <p className="text-sm font-bold uppercase">KSSIM ON/OFF-ROAD CURSO BIG TRAIL SEM MEDO</p>
          <h2 className="mt-2 text-4xl font-extrabold uppercase md:text-6xl">Em breve</h2>
          <p className="mx-auto mt-4 max-w-xl text-base font-medium md:text-lg">
            {"Na sequência o curso AVANÇADO\nInscreva-se e garanta a sua vaga!"}
          </p>
          <Button asChild size="lg" className="mt-6 font-bold">
            <a href="#interesse-curso">Quero me inscrever</a>
          </Button>
        </div>
      </section>
    </div>
  );
}