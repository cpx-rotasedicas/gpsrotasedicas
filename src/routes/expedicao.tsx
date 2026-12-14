import { createFileRoute, Link } from "@tanstack/react-router";
import { Bike, FileDown, MapPinned, Anchor, Compass, Mountain, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import expedicaoBg from "@/assets/expedicao-bg.jpg.asset.json";
import expedicaoSul from "@/assets/expedicao-sul.jpg.asset.json";
import expedicaoDarien from "@/assets/expedicao-darien.jpg.asset.json";
import expedicaoCentral from "@/assets/expedicao-central.jpg.asset.json";
import expedicaoCanada from "@/assets/expedicao-canada.jpg.asset.json";
import expedicaoPdf from "@/assets/expedicao-pan-americana.pdf.asset.json";
import { breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/expedicao")({
  head: () => ({
    meta: [
      { title: "Expedição Pan-Americana Brasil–Canadá de Motocicleta — GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Expedição terrestre de motocicleta partindo de São Paulo, atravessando a América do Sul, Central e os EUA, até Calgary, no Canadá. Baixe o PDF completo com roteiro, orçamento e detalhes.",
      },
      {
        property: "og:title",
        content: "Expedição Pan-Americana Brasil–Canadá de Motocicleta",
      },
      {
        property: "og:description",
        content:
          "Uma expedição realista de 50 dias e cerca de 22.000 km pela Rodovia Pan-Americana, de São Paulo a Calgary. Veja o roteiro completo e baixe o PDF.",
      },
      { property: "og:url", content: "https://gpsrotasedicas.com.br/expedicao" },
      { property: "og:type", content: "article" },
      { property: "og:image", content: expedicaoBg.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: expedicaoBg.url },
    ],
    links: [canonicalLink("/expedicao")],
    scripts: [
      breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Expedição Pan-Americana", path: "/expedicao" }]),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Expedição Pan-Americana Brasil–Canadá de Motocicleta",
          description:
            "Expedição terrestre de motocicleta partindo de São Paulo, atravessando a América do Sul, Central e os EUA, até Calgary, no Canadá.",
          image: expedicaoBg.url,
          url: "https://gpsrotasedicas.com.br/expedicao",
          author: {
            "@type": "Organization",
            name: "GPS Rotas & Dicas",
          },
          publisher: {
            "@type": "Organization",
            name: "GPS Rotas & Dicas",
          },
        }),
      },
    ],
  }),
  component: ExpedicaoPage,
});

function ExpedicaoPage() {
  return (
    <main>
      {/* Hero / Introdução */}
      <section
        className="section-reveal py-20 md:py-28"
        style={{ "--reveal-bg": `url(${expedicaoBg.url})` } as React.CSSProperties}
      >
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
              <Bike className="h-3.5 w-3.5" /> Expedição
            </span>
            <h1 className="mt-5 text-3xl font-extrabold text-white md:text-5xl">
              Pan-Americana Brasil–Canadá de Motocicleta
            </h1>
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
                <h2 className="text-xl font-bold text-white md:text-2xl">Saiba mais</h2>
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

      {/* CTA para Rotas GPX */}
      <section className="container mx-auto px-4 py-16">
        <div className="rounded-2xl border border-border bg-muted/30 p-8 text-center md:p-12">
          <h2 className="text-2xl font-bold md:text-3xl">Quer planejar sua própria aventura?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground md:text-lg">
            Explore rotas GPX enviadas pela comunidade, baixe trajetos para o seu GPS e prepare o próximo roteiro com quem já rodou a estrada.
          </p>
          <Button asChild size="lg" className="mt-6 gap-2">
            <Link to="/rotas">
              Ver Rotas GPX <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
