import { createFileRoute, Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { Compass, Route as RouteIcon, Users, Mountain, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/guia-hero.jpg.asset.json";
import guiaImg from "@/assets/guia-documentos.jpg.asset.json";
import rotasImg from "@/assets/expedicao-sul.jpg.asset.json";
import comunidadeImg from "@/assets/projeto-tracksource.png.asset.json";
import { breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

const ogImage = `https://gpsrotasedicas.com.br${heroImg.url}`;

export const Route = createFileRoute("/mototurismo")({
  head: () => ({
    meta: [
      { title: "Mototurismo — Roteiros, dicas e comunidade | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Tudo para quem viaja de moto: roteiros GPX, guia do viajante, expedições e uma comunidade de motociclistas. Planeje sua próxima aventura sobre duas rodas.",
      },
      { property: "og:title", content: "Mototurismo — GPS Rotas & Dicas" },
      {
        property: "og:description",
        content:
          "Roteiros, guia do viajante, expedições e comunidade para motociclistas.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gpsrotasedicas.com.br/mototurismo" },
      { property: "og:image", content: ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: ogImage },
    ],
    links: [canonicalLink("/mototurismo")],
    scripts: [
      breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Mototurismo", path: "/mototurismo" }]),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Mototurismo — GPS Rotas & Dicas",
          description: "Roteiros, guia do viajante, expedições e comunidade para motociclistas.",
          url: "https://gpsrotasedicas.com.br/mototurismo",
        }),
      },
    ],
  }),
  component: MototurismoPage,
});

interface Block {
  to: string;
  icon: LucideIcon;
  title: string;
  text: string;
  image: string;
}

const blocks: Block[] = [
  {
    to: "/guia",
    icon: Compass,
    title: "Guia do Viajante",
    text: "Documentos, POIs para Garmin, checklists e status das estradas para viajar tranquilo.",
    image: guiaImg.url,
  },
  {
    to: "/rotas",
    icon: RouteIcon,
    title: "Rotas GPX",
    text: "Baixe traçados prontos para o seu GPS e descubra estradas incríveis para moto.",
    image: rotasImg.url,
  },
  {
    to: "/comunidade",
    icon: Users,
    title: "Comunidade",
    text: "Conecte-se com outros motociclistas, compartilhe rotas e encontre companheiros de viagem.",
    image: comunidadeImg.url,
  },
  {
    to: "/expedicao",
    icon: Mountain,
    title: "Expedição Pan-Americana",
    text: "O projeto completo de São Paulo a Calgary: roteiro, orçamento e PDF para download.",
    image: heroImg.url,
  },
];

function MototurismoPage() {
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
            <MapPin className="h-3.5 w-3.5" /> Mototurismo
          </span>
          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-extrabold text-white md:text-6xl">
            Mototurismo: roteiros, guia do viajante e comunidade
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85 md:text-xl">
            Reunimos roteiros, guias, expedições e uma comunidade de motociclistas para quem vive sobre duas rodas.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8 gap-2">
            <Link to="/guia">
              Explorar o Guia do Viajante <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* CARDS GRID */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {blocks.map((b) => (
            <Link
              key={b.to}
              to={b.to}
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
                  Acessar <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
