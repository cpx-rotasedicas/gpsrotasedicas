import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Wrench, ShieldCheck, Route as RouteIcon, Download, Upload, MessageSquare, Globe, FileText, ListChecks, CloudSun, Compass, Bike, Users, Siren, Navigation, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SosMotociclistasAnimation } from "@/components/SosMotociclistasAnimation";
import heroImg from "@/assets/hero.jpg";
import heroVideo from "@/assets/hero-bg.mp4.asset.json";
import imgGps from "@/assets/img_gps.png.asset.json";
import tracksourceImg from "@/assets/projeto-tracksource.png.asset.json";
import grupoHeroImage from "@/assets/grupo-hero.jpg";
import ridingOffRoadImage from "@/assets/big-trail-grupo.jpg";
import ridingOnRoadImage from "@/assets/big-trail-rodovias.jpg";
import { SOS_WHATSAPP_SHARE_URL } from "@/lib/sosShare";
import { RIDING_GROUP_INVITE_URL } from "@/lib/ridingGroupShare";
import { NewRouteBanner } from "@/components/NewRouteBanner";
import { SITE_NAME, absoluteUrl, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${SITE_NAME} — Mapas Garmin e tutoriais` },
      {
        name: "description",
        content:
          "Mapas Garmin atualizados para América do Sul, Central, Norte e Europa, blog com dicas e suporte para Navigator V, VI, Zumo XT e mais.",
      },
      { property: "og:title", content: `${SITE_NAME} — Mapas Garmin e tutoriais` },
      {
        property: "og:description",
        content: "Mapas Garmin atualizados para América do Sul, Central, Norte e Europa, blog com dicas e suporte para Navigator V, VI, Zumo XT e mais.",
      },
      { property: "og:url", content: absoluteUrl("/") },
    ],
    links: [canonicalLink("/")],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${absoluteUrl("/")}#organization`,
              name: SITE_NAME,
              url: absoluteUrl("/"),
              logo: absoluteUrl("/icon-512.png"),
            },
            {
              "@type": "WebSite",
              "@id": `${absoluteUrl("/")}#website`,
              name: SITE_NAME,
              description: "Mapas e suporte para GPS Garmin.",
              url: absoluteUrl("/"),
              inLanguage: "pt-BR",
              publisher: { "@id": `${absoluteUrl("/")}#organization` },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* HERO + HIGHLIGHTS com fundo fixo (reveal / parallax) */}
      <div className="section-reveal section-reveal--media">
        <div className="section-reveal__media">
          <video
            src={heroVideo.url}
            poster={heroImg}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* HERO */}
        <section className="relative">
          <div className="container relative mx-auto px-4 py-24 md:py-36">
            <div className="max-w-3xl">
              <NewRouteBanner />
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Mapas Garmin 2027 disponíveis
              </span>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white md:text-6xl">
                GPS Rotas & Dicas&nbsp;
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-white/85 md:text-xl">
                Rotas planejadas, dicas de pilotagem e tudo o que você precisa para viajar de moto com mais segurança e
                tranquilidade em qualquer estrada.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-success text-success-foreground hover:bg-success/90 shadow-[var(--shadow-glow)]"
                >
                  <Link to="/mapas">
                    Atualizar meu GPS <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
                >
                  <Link to="/dicas">Ver Tutoriais</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="relative border-t border-white/15">
          <div className="container mx-auto grid gap-4 px-4 py-12 md:grid-cols-3 md:gap-6">
            {[
              {
                icon: MapPin,
                title: "Mapas atualizados",
                text: "Cobertura para América e Europa, sempre na versão mais recente.",
              },
              {
                icon: Wrench,
                title: "Tutoriais práticos",
                text: "Resolva problemas comuns e atualize sem dor de cabeça.",
              },
              {
                icon: ShieldCheck,
                title: "Atualização de Firmware",
                text: "Mantenha seu GPS Garmin sempre atualizado com a última versão do firmware.",
              },
            ].map((b) => (
              <div
                key={b.title}
                className="flex items-start gap-4 rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                  <b.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">{b.title}</p>
                  <p className="text-sm text-white/80">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="bg-background">
          <section
            id="grupo-whatsapp"
            aria-labelledby="grupo-whatsapp-titulo"
            className="scroll-mt-28 bg-secondary/35 py-8 md:py-14"
          >
            <div className="container mx-auto px-4">
              <div className="grid overflow-hidden rounded-3xl bg-[#10283a] text-white shadow-[var(--shadow-elegant)] lg:grid-cols-[1.02fr_1fr]">
                <div className="grid grid-cols-2 gap-0.5 overflow-hidden bg-[#25455a] lg:order-last">
                  {[
                    { label: "ON ROAD", image: ridingOnRoadImage, alt: "Motociclista em rodovia asfaltada", position: "46% 54%" },
                    { label: "OFF ROAD", image: ridingOffRoadImage, alt: "Motociclistas em uma estrada de terra na serra", position: "42% 53%" },
                  ].map(({ label, image, alt, position }) => (
                    <figure key={label} className="relative min-h-48 overflow-hidden sm:min-h-64 lg:min-h-full">
                      <img
                        src={image}
                        alt={alt}
                        width={1536}
                        height={1024}
                        loading="lazy"
                        style={{ objectPosition: position }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#10283a] to-transparent" />
                      <figcaption className="absolute bottom-3 left-3 rounded-full bg-[#10283a] px-3 py-1 text-[11px] font-bold tracking-wider text-white sm:bottom-5 sm:left-5 sm:text-xs">
                        {label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <div className="px-5 py-7 sm:px-9 sm:py-9 lg:px-11 lg:py-12">
                  <p className="inline-flex items-center gap-2 rounded-full border border-[#83edba]/35 bg-[#83edba]/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#a6f3ce]">
                    <Users aria-hidden="true" className="h-3.5 w-3.5" /> Grupo GPS Rotas &amp; Dicas
                  </p>
                  <h2 id="grupo-whatsapp-titulo" className="mt-4 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                    Seu próximo rolê começa aqui
                  </h2>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-200 sm:text-lg">
                    Encontre gente que curte viajar de moto, troque arquivos GPX e descubra novas estradas para o fim de semana. Você vai encontrar roteiros para o seu GPS e celular.
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-100">
                    <li className="flex items-center gap-1.5"><RouteIcon aria-hidden="true" className="h-4 w-4 text-[#a6f3ce]" /> Rotas em GPX</li>
                    <li className="flex items-center gap-1.5"><Compass aria-hidden="true" className="h-4 w-4 text-[#a6f3ce]" /> Dicas de viagem</li>
                    <li className="flex items-center gap-1.5"><Users aria-hidden="true" className="h-4 w-4 text-[#a6f3ce]" /> Companhia para rodar</li>
                  </ul>
                  <Button asChild size="lg" className="mt-7 h-auto min-h-12 w-full gap-2 whitespace-normal bg-[#40df91] px-3 py-3 text-[#08291d] hover:bg-[#7cf0b9] focus-visible:ring-white sm:w-fit sm:px-5">
                    <a href={RIDING_GROUP_INVITE_URL} target="_blank" rel="noopener noreferrer">
                      <MessageSquare aria-hidden="true" className="h-5 w-5 shrink-0" /> Entrar no grupo do WhatsApp <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* GUIA DO VIAJANTE DESTAQUE — dentro do parallax */}
        <section className="relative border-t border-white/15 py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  <Compass className="h-3.5 w-3.5" /> Prepare a viagem
                </span>
                <h2 className="mt-4 text-3xl font-extrabold text-white md:text-5xl">Guia do Viajante</h2>
                <p className="mt-3 text-lg text-white/85 md:text-xl">
                  Documentação de fronteira, POIs para Garmin, checklists de equipamento e status das estradas — tudo o que você precisa antes de cruzar a América do Sul.
                </p>
              </div>
              <Button asChild size="lg" variant="secondary" className="shrink-0 gap-2">
                <Link to="/guia">
                  Acessar o Guia <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  to: "/guia/documentos",
                  icon: FileText,
                  title: "Documentos e burocracia",
                  text: "Carta Verde, SOAT, entrada temporária da moto e regras país a país.",
                },
                {
                  to: "/guia/pois",
                  icon: MapPin,
                  title: "POIs para o Garmin",
                  text: "Hotéis, oficinas e postos críticos — baixe em GPX ou CSV.",
                },
                {
                  to: "/guia/checklists",
                  icon: ListChecks,
                  title: "Checklists de preparação",
                  text: "O que levar em viagem on-road e off-road, com barra de progresso.",
                },
                {
                  to: "/guia/estradas",
                  icon: CloudSun,
                  title: "Status das estradas",
                  text: "Passos andinos, estradas críticas e contatos de SOS por país.",
                },
              ].map((b) => (
                <Link
                  key={b.to}
                  to={b.to}
                  className="group flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm transition-all hover:-translate-y-1 hover:bg-white/15 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/15 text-white transition-colors group-hover:bg-white/25">
                    <b.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{b.title}</h3>
                  <p className="text-sm leading-relaxed text-white/80">{b.text}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-white transition-all group-hover:gap-2.5">
                    Acessar <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* CHAMADA ROTAS GPS E CELULAR */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-border bg-[image:var(--gradient-primary)] p-6 text-primary-foreground shadow-[var(--shadow-elegant)] md:flex-row md:items-center md:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/15">
              <RouteIcon aria-hidden="true" className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-bold md:text-xl">Rotas GPS e Celular</p>
              <p className="mt-1 text-sm text-primary-foreground/85">
                Baixe roteiros prontos da comunidade para o seu GPS e celular, ou envie os seus.
              </p>
            </div>
          </div>
          <Button asChild size="lg" className="shrink-0 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link to="/rotas">
              Explorar rotas <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* SOS MOTOCICLISTAS */}
      <section id="sos-motociclistas" className="scroll-mt-28 border-y border-border bg-card py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-destructive/25 bg-destructive/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-destructive">
                <Siren className="h-3.5 w-3.5" /> Rede de apoio nacional
              </span>
              <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">SOS Motociclistas</h2>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
                O grupo S.O.S Motociclista BR foi criado para pedidos de socorro em qualquer cidade do Brasil. Caso precise de ajuda, compartilhe sua localização.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3 border-l-4 border-destructive bg-background p-4">
                  <Navigation className="mt-0.5 h-5 w-5 flex-shrink-0 text-destructive" />
                  <div>
                    <p className="font-bold">Mostre sua coordenada</p>
                    <p className="mt-1 text-sm text-muted-foreground">Motociclistas próximos poderão localizar você e oferecer ajuda.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-l-4 border-primary bg-background p-4">
                  <Users className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <div>
                    <p className="font-bold">Ajuda entre irmãos</p>
                    <p className="mt-1 text-sm text-muted-foreground">Uma rede colaborativa para apoiar motociclistas na estrada.</p>
                  </div>
                </div>
              </div>
              <p className="mt-6 font-extrabold uppercase text-destructive">Não é necessário se apresentar.</p>
              <div className="mt-6 border border-border bg-background p-5 md:p-6">
                <h3 className="text-xl font-extrabold">Regras do grupo</h3>
                <div className="mt-4 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="font-bold">Ao pedir ajuda, informe:</p>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      <li>• Modelo da moto</li>
                      <li>• Cidade e estado</li>
                      <li>• Ponto de referência</li>
                      <li>• Breve descrição da ocorrência</li>
                    </ul>
                    <p className="mt-4 text-sm text-muted-foreground">
                      Pedidos de apoio para pernoite são permitidos, sempre usando o bom senso.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-destructive">É proibido:</p>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      <li>🔴 Pornografia</li>
                      <li>🔴 Mensagens de “bom dia”</li>
                      <li>🔴 Vídeos e fotos de qualquer tipo</li>
                    </ul>
                  </div>
                </div>
                <p className="mt-5 border-l-4 border-destructive pl-4 text-sm font-extrabold uppercase">
                  Não respondam nem comentem nada além de pedidos de socorro. O grupo é exclusivamente uma central de ajuda.
                </p>
                <p className="mt-4 text-sm font-semibold text-muted-foreground">Vinicius Bessa — Ribeirão Preto/SP</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg" className="gap-2">
                  <a
                    href="https://chat.whatsapp.com/LmcpY2zxosoIlVAJj4EQSg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Participar do grupo SOS <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={SOS_WHATSAPP_SHARE_URL} target="_blank" rel="noopener noreferrer">
                    <Share2 className="mr-2 h-4 w-4" /> Compartilhar SOS
                  </a>
                </Button>
              </div>
            </div>
            <SosMotociclistasAnimation />
          </div>
        </div>
      </section>

      {/* TEASER ROTA EM GRUPO */}
      <section
        id="rota-em-grupo"
        className="section-reveal py-16 md:py-24"
        style={{ "--reveal-bg": `url(${grupoHeroImage})` } as React.CSSProperties}
      >
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              <Users className="h-3.5 w-3.5" /> Rota em Grupo
            </span>
            <h2 className="mt-5 text-3xl font-extrabold text-white md:text-5xl">
              Sua próxima grande rota começa em boa companhia
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85 md:text-xl">
              Encontre motociclistas com o mesmo estilo de pilotagem, entre em viagens já organizadas ou crie a
              sua: destino, datas, ritmo, paradas, pontos de reagrupamento e checklist do grupo.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-[var(--shadow-glow)] gap-2"
              >
                <Link to="/guia/rota-em-grupo" search={{ q: "", mes: "", estilo: "" }}>
                  Encontrar meu grupo <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* GPX ROUTES SECTION */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Comunidade</p>
            <h2 className="mt-1 text-3xl font-bold md:text-4xl">Rotas GPX para o seu GPS e celular</h2>
            <p className="mt-3 text-muted-foreground md:text-lg">
              Uma plataforma colaborativa inspirada no <strong>Wikiloc</strong> e no <strong>Strava</strong>:
              baixe rotas no formato <code>.gpx</code> para o seu Garmin, envie seus próprios trajetos
              e comente os roteiros da comunidade. Tudo direto pelo navegador, sem cadastro.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Download className="mt-0.5 h-5 w-5 text-primary" />
                <span><strong>Baixe</strong> arquivos .gpx prontos para Zumo, Navigator e outros GPS.</span>
              </li>
              <li className="flex items-start gap-3">
                <Upload className="mt-0.5 h-5 w-5 text-primary" />
                <span><strong>Envie</strong> suas rotas e compartilhe com outros viajantes.</span>
              </li>
              <li className="flex items-start gap-3">
                <MessageSquare className="mt-0.5 h-5 w-5 text-primary" />
                <span><strong>Comente</strong> e troque experiências sobre cada roteiro.</span>
              </li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link to="/rotas">
                  Explorar rotas <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/rotas">
                  <Upload className="mr-2 h-4 w-4" /> Enviar minha rota
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-border bg-[image:var(--gradient-primary)] p-8 text-primary-foreground shadow-[var(--shadow-elegant)] md:p-10">
            <RouteIcon className="h-12 w-12" />
            <p className="mt-4 text-2xl font-bold">Compartilhe sua aventura</p>
            <p className="mt-2 text-primary-foreground/85">
              Cada rota pode receber comentários, ser baixada por outros usuários
              e compartilhada por link direto. Simples assim.
            </p>
          </div>
        </div>
      </section>

      {/* TRACKSOURCE */}
      <section className="container mx-auto px-4 py-16">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow md:p-12">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/5" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-accent/5" />
          <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Globe className="h-8 w-8" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">Projeto colaborativo</p>
              <h2 className="mt-1 text-2xl font-bold md:text-3xl">Conheça o Tracksource</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground md:text-base">
                O <strong>Tracksource</strong> é um dos maiores projetos colaborativos de mapas do mundo. Desde 2002, milhares de voluntários levantam informações que são transformadas em mapas gratuitos do Brasil para GPS Garmin, smartphones, tablets e computadores com navegadores compatíveis.
              </p>
              <p className="mt-2 max-w-2xl text-muted-foreground md:text-base">
                Os mapas são atualizados periodicamente pela comunidade e disponibilizados para download gratuito. É uma excelente alternativa para quem precisa de cobertura detalhada do território brasileiro.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild variant="outline" className="gap-2">
                  <a href="https://www.tracksource.org.br" target="_blank" rel="noopener noreferrer">
                    Acessar Tracksource <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild variant="ghost" className="text-primary">
                  <a href="https://www.tracksource.org.br/download/" target="_blank" rel="noopener noreferrer">
                    Baixar mapas do Brasil
                  </a>
                </Button>
              </div>
            </div>
          </div>
          <img
            src={tracksourceImg.url}
            alt="Cartografia 2027: cobertura global com precisão local — América do Sul, Norte & Europa e Projeto Tracksource"
            loading="lazy"
            className="relative mt-8 w-full rounded-xl border border-border shadow"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <div className="overflow-hidden rounded-2xl bg-[image:var(--gradient-primary)] p-10 text-primary-foreground shadow-[var(--shadow-elegant)] md:p-16">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <MapPin className="mb-4 h-10 w-10" />
              <h2 className="text-2xl font-bold md:text-3xl">Não sabe por onde começar?</h2>
              <p className="mt-2 text-primary-foreground/85">
                Veja os mapas disponíveis ou fale com a gente — respondemos rápido.
              </p>
            </div>
            <div className="flex gap-3">
              <Button asChild size="lg" variant="secondary">
                <Link to="/mapas">Ver mapas</Link>
              </Button>
              <Button asChild size="lg" className="bg-green-600 text-white hover:bg-green-700">
                <a
                  href="https://wa.me/5531992636979?text=Ol%C3%A1%21%20Vi%20no%20site%20e%20gostaria%20de%20tirar%20d%C3%BAvidas%20sobre%20mapas%20e%20atualiza%C3%A7%C3%B5es%20de%20GPS."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Falar no WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
