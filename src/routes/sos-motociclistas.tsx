import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Navigation, Share2, Siren, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SosMotociclistasAnimation } from "@/components/SosMotociclistasAnimation";
import sosShareImg from "@/assets/sos-motociclistas-compartilhamento-v3.jpg.asset.json";
import { SOS_PUBLIC_URL, SOS_WHATSAPP_SHARE_URL } from "@/lib/sosShare";

const PAGE_URL = SOS_PUBLIC_URL;
const IMAGE_URL = `https://www.gpsrotasedicas.com.br${sosShareImg.url}`;

export const Route = createFileRoute("/sos-motociclistas")({
  head: () => ({
    meta: [
      { title: "SOS Motociclistas — Rede de apoio nacional | GPS Rotas & Dicas" },
      {
        name: "description",
        content: "Participe do S.O.S Motociclista BR, grupo de apoio para pedidos de socorro a motociclistas em qualquer cidade do Brasil.",
      },
      { property: "og:title", content: "SOS Motociclistas | Ajuda em todo o Brasil" },
      {
        property: "og:description",
        content: "Compartilhe sua localização e encontre motociclistas próximos que possam ajudar em qualquer cidade do Brasil.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: IMAGE_URL },
      { property: "og:image:secure_url", content: IMAGE_URL },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "SOS Motociclistas, rede nacional para pedir ajuda e compartilhar sua localização",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SOS Motociclistas | Ajuda em todo o Brasil" },
      {
        name: "twitter:description",
        content: "Rede de apoio para pedidos de socorro a motociclistas em todo o Brasil.",
      },
      { name: "twitter:image", content: IMAGE_URL },
      {
        name: "twitter:image:alt",
        content: "SOS Motociclistas, rede nacional para pedir ajuda e compartilhar sua localização",
      },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: SosMotociclistasPage,
});

function SosMotociclistasPage() {
  return (
    <main className="border-y border-border bg-card py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-destructive/25 bg-destructive/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-destructive">
              <Siren className="h-3.5 w-3.5" /> Rede de apoio nacional
            </span>
            <h1 className="mt-5 text-3xl font-extrabold md:text-5xl">SOS Motociclistas</h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
              O grupo S.O.S Motociclista BR foi criado para pedidos de socorro em qualquer cidade do Brasil. Caso precise de ajuda, compartilhe sua localização.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 border-l-4 border-destructive bg-background p-4">
                <Navigation className="mt-0.5 h-5 w-5 flex-shrink-0 text-destructive" />
                <div>
                  <p className="font-bold">Mostre ou fale sua localização</p>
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
              <h2 className="text-xl font-extrabold">Regras do grupo</h2>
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
                <a href="https://chat.whatsapp.com/LmcpY2zxosoIlVAJj4EQSg" target="_blank" rel="noopener noreferrer">
                  Participar do grupo SOS <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Voltar ao início
                </Link>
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
    </main>
  );
}