import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Wrench, ShieldCheck, Route as RouteIcon, Download, Upload, MessageSquare, Globe, FileText, ListChecks, CloudSun, Compass, Bike, Users, Check, AlertCircle, Siren, Navigation, Share2 } from "lucide-react";
import radaresPoiImg from "@/assets/radares-poi-novos.png.asset.json";
import { Button } from "@/components/ui/button";
import { SosMotociclistasAnimation } from "@/components/SosMotociclistasAnimation";
import heroImg from "@/assets/hero.jpg";
import heroVideo from "@/assets/hero-bg.mp4.asset.json";
import imgGps from "@/assets/img_gps.png.asset.json";
import tracksourceImg from "@/assets/projeto-tracksource.png.asset.json";
import grupoHeroImage from "@/assets/grupo-hero.jpg";
import { SOS_WHATSAPP_SHARE_URL } from "@/lib/sosShare";
import { NewRouteBanner } from "@/components/NewRouteBanner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GPS Rotas Dicas Atualizações — Mapas Garmin e tutoriais" },
      {
        name: "description",
        content:
          "Mapas Garmin atualizados para América do Sul, Central, Norte e Europa, blog com dicas e suporte para Navigator V, VI, Zumo XT e mais.",
      },
      { property: "og:title", content: "GPS Rotas Dicas Atualizações — Mapas Garmin e tutoriais" },
      {
        property: "og:description",
        content: "Mapas Garmin atualizados para América do Sul, Central, Norte e Europa, blog com dicas e suporte para Navigator V, VI, Zumo XT e mais.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "GPS Rotas Dicas Atualizações",
          description: "Mapas e suporte para GPS Garmin.",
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

      {/* RADARES / VELOCIDADE MÉDIA */}
      <section id="radares" className="relative overflow-hidden bg-[image:var(--gradient-primary)] py-16 text-primary-foreground md:py-24">
        <div className="container relative mx-auto px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                <AlertCircle className="h-3.5 w-3.5" /> Novidade no GPS
              </span>
              <h2 className="mt-5 text-3xl font-extrabold text-white md:text-5xl">
                Não tome mais multa por radar
              </h2>
              <p className="mt-4 max-w-xl text-lg text-primary-foreground/90 md:text-xl">
                Agora nossos POIs de radares também identificam os trechos de Velocidade Média, com aviso de início e fim da medição. Você pilota. O GPS avisa.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                <li className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="font-medium text-white">Mais informação</span>
                </li>
                <li className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="font-medium text-white">Mais segurança</span>
                </li>
                <li className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="font-medium text-white">Menos multas</span>
                </li>
                <li className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="font-medium text-white">Radares de todo o Brasil</span>
                </li>
              </ul>
              <div className="mt-8 flex items-start gap-3 rounded-xl border-2 border-[#22C55E] bg-[#22C55E]/15 p-4 backdrop-blur-sm">
                <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                  <Download className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-base font-bold text-white md:text-lg">
                    POI Gratuito para membros da comunidade.
                  </p>
                  <p className="mt-1 text-sm text-primary-foreground/85">
                    Faça login e baixe o arquivo de radares direto na área de membros.
                  </p>
                  <Button
                    asChild
                    size="sm"
                    className="mt-3 gap-2 bg-white text-primary hover:bg-white/90"
                  >
                    <Link to="/poi-radar">
                      Baixar POI grátis <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="gap-2 bg-[#22C55E] text-white hover:bg-[#16A34A] shadow-lg"
                >
                  <a
                    href="https://wa.me/5531992636979?text=Ol%C3%A1%21%20Vi%20no%20site%20a%20novidade%20dos%20POIs%20de%20radar%20com%20alerta%20de%20velocidade%20m%C3%A9dia.%20Quero%20atualizar%20meu%20GPS."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004c-1.21 0-2.399-.305-3.459-.883l-.247-.146-2.554.67 1.831-1.684-.191-.303c-1.836-2.931-1.704-6.69.462-9.469 2.165-2.779 5.744-3.96 9.051-3.066 3.308.895 5.723 3.617 6.356 6.986.633 3.369-.596 6.809-3.214 9.079-2.05 1.78-4.793 2.816-7.091 2.816m11.162-11.617c-.75-3.45-3.345-6.553-6.764-7.629-3.419-1.076-7.181-.136-9.851 2.469-2.671 2.605-3.834 6.316-3.066 9.94l-2.546 7.344 7.493-1.998c3.419 1.83 7.522 1.41 10.519-1.079 2.998-2.489 4.359-6.45 3.215-10.047z" />
                    </svg>
                    Quero meu POIs de Radar
                  </a>
                </Button>
              </div>
              <p className="mt-4 text-sm text-primary-foreground/75">
                 Arquivo POI com radares de todo o Brasil.  
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-[#22C55E]/25 blur-3xl" />
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/5 p-2 shadow-[var(--shadow-elegant)] backdrop-blur-sm">
                <img
                  src={radaresPoiImg.url}
                  alt="Arte com os novos POIs de radares de Velocidade Média para GPS Garmin, com aviso de início e fim do trecho"
                  loading="lazy"
                  className="w-full rounded-2xl"
                />
                <div className="pointer-events-none absolute inset-x-2 bottom-2 rounded-b-2xl bg-gradient-to-t from-black/70 to-transparent p-4 pt-10">
                  <p className="text-sm font-semibold text-white">
                    Novos POIs de Velocidade Média — início e fim do trecho
                  </p>
                </div>
              </div>
              <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-[#22C55E] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-lg">
                <Download className="h-3.5 w-3.5" /> Grátis para membros
              </span>
            </div>
          </div>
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
            <h2 className="mt-1 text-3xl font-bold md:text-4xl">Rotas GPX para o seu GPS</h2>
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
