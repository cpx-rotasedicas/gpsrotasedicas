import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Wrench, ShieldCheck, Route as RouteIcon, Download, Upload, MessageSquare, Globe, FileText, ListChecks, CloudSun, Compass, Bike, FileDown, MapPinned, Anchor, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero.jpg";
import heroVideo from "@/assets/hero-bg.mp4.asset.json";
import imgGps from "@/assets/img_gps.png.asset.json";
import tracksourceImg from "@/assets/projeto-tracksource.png.asset.json";
import expedicaoBg from "@/assets/expedicao-bg.jpg.asset.json";
import expedicaoSul from "@/assets/expedicao-sul.jpg.asset.json";
import expedicaoDarien from "@/assets/expedicao-darien.jpg.asset.json";
import expedicaoCentral from "@/assets/expedicao-central.jpg.asset.json";
import expedicaoCanada from "@/assets/expedicao-canada.jpg.asset.json";
import expedicaoPdf from "@/assets/expedicao-pan-americana.pdf.asset.json";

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
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Mapas Garmin 2027 disponíveis
              </span>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white md:text-6xl">
                GPS Rotas & Dicas&nbsp;
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-white/85 md:text-xl">
                Mapas Garmin atualizados, tutoriais práticos e suporte para manter o seu GPS sempre em dia — América,
                Europa e muito mais.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-[var(--shadow-glow)]"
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



      {/* EXPEDIÇÃO PAN-AMERICANA */}
      <section
        id="expedicao"
        className="section-reveal py-20 md:py-28"
        style={{ "--reveal-bg": `url(${expedicaoBg.url})` } as React.CSSProperties}
      >
        <div className="container relative mx-auto px-4">
          {/* Cabeçalho */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              <Bike className="h-3.5 w-3.5" /> Expedição
            </span>
            <h2 className="mt-5 text-3xl font-extrabold text-white md:text-5xl">
              Pan-Americana Brasil–Canadá de Motocicleta
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85 md:text-xl">
              Uma expedição terrestre realista partindo de São Paulo, atravessando a América do Sul, a América Central e os Estados Unidos, até Calgary, no Canadá — com extensão opcional ao Parque Nacional de Banff.
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-base text-white/75">
              O percurso segue a Rodovia Pan-Americana sempre que possível, mas exige o transporte marítimo da motocicleta entre a Colômbia e o Panamá, pois não há ligação rodoviária contínua através do Darién.
            </p>
          </div>

          {/* Cards dos trechos */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                image: expedicaoSul.url,
                icon: MapPinned,
                title: "América do Sul",
                text: "São Paulo, Andes, Amazônia e estradas de terra até a fronteira com o Darién.",
              },
              {
                image: expedicaoDarien.url,
                icon: Anchor,
                title: "Travessia do Darién",
                text: "Transporte marítimo da moto entre Colômbia e Panamá, contornando a selva intransitável.",
              },
              {
                image: expedicaoCentral.url,
                icon: Compass,
                title: "América Central + EUA",
                text: "Panamá, América Central, México e estradas dos EUA rumo ao norte.",
              },
              {
                image: expedicaoCanada.url,
                icon: Mountain,
                title: "Calgary e Banff",
                text: "Chegada em Calgary, Alberta, com extensão opcional às Montanhas Rochosas de Banff.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-2xl border border-white/15 bg-cover bg-center p-5 shadow-lg md:min-h-[300px] md:p-6"
                style={{ backgroundImage: `url(${card.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/20" />
                <div className="relative z-10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-white md:text-xl">{card.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/85 md:text-base">{card.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Saiba mais + PDF */}
          <div className="mt-12 rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm md:p-10">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h3 className="text-xl font-bold text-white md:text-2xl">Saiba mais</h3>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/85">
                  A expedição foi dimensionada para 50 dias, aproximadamente 22.000 km de pilotagem, uma motocicleta de uso próprio e um participante viajando sozinho. O orçamento-base estimado é de US$ 23.355, sem incluir a compra da motocicleta, financiamento, salários perdidos, equipamentos já adquiridos, alterações mecânicas de grande porte ou despesas decorrentes de atrasos extraordinários.
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-[var(--shadow-glow)] gap-2 whitespace-nowrap"
              >
                <a href={expedicaoPdf.url} target="_blank" rel="noopener noreferrer" download>
                  <FileDown className="h-5 w-5" /> Baixar PDF da expedição
                </a>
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
                <a href="https://wa.me/5531992636979" target="_blank" rel="noopener noreferrer">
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
