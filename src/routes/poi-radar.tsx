import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  AlertCircle,
  AlertTriangle,
  Check,
  Download,
  Loader2,
  Lock,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/useAuth";
import {
  getPoiRadarInfo,
  signPoiRadarFile,
  type PoiRadarVariant,
} from "@/lib/poiFiles.functions";
import radaresPoiImg from "@/assets/radares-poi-novos.png.asset.json";
import poiRadarShareImg from "@/assets/poi-radar-compartilhamento-v1.jpg.asset.json";
import {
  POI_RADAR_PUBLIC_URL,
  POI_RADAR_WHATSAPP_SHARE_URL,
} from "@/lib/poiRadarShare";

const TITLE = "POI de Radares grátis para membros — GPS Rotas & Dicas";
const DESCRIPTION =
  "Baixe gratuitamente o arquivo POI com radares de todo o Brasil, incluindo trechos de Velocidade Média com aviso de início e fim da medição. Exclusivo para membros da comunidade.";
const SHARE_TITLE = "POI de Radares do Brasil grátis para membros";
const SHARE_DESCRIPTION =
  "Radares de todo o Brasil, alertas de início e fim da Velocidade Média e arquivos compatíveis com GPS Garmin.";
const SHARE_IMAGE_URL = `https://gpsrotasedicas.com.br${poiRadarShareImg.url}`;

export const Route = createFileRoute("/poi-radar")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: SHARE_TITLE },
      { property: "og:description", content: SHARE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: POI_RADAR_PUBLIC_URL },
      { property: "og:image", content: SHARE_IMAGE_URL },
      { property: "og:image:secure_url", content: SHARE_IMAGE_URL },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Novos POIs de radares com alerta de Velocidade Média para GPS de motociclistas",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SHARE_TITLE },
      { name: "twitter:description", content: SHARE_DESCRIPTION },
      { name: "twitter:image", content: SHARE_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: POI_RADAR_PUBLIC_URL }],
  }),
  loader: () => getPoiRadarInfo(),
  component: PoiRadarPage,
});

const BENEFITS = [
  "Mais segurança, menos multas",
  "Trechos de Velocidade Média com aviso de início (VM I) e fim (VM F)",
  "Compatível com GPS Garmin (arquivo .gpi)",
  "Base revisada e atualizada periodicamente",
];

const STEPS = [
  "Escolha e baixe uma das duas opções de arquivo .gpi nesta página.",
  "Conecte o GPS Garmin ao computador com o cabo USB.",
  "Abra a unidade do GPS e localize (ou crie) a pasta POI.",
  "Copie o arquivo .gpi para dentro da pasta POI.",
  "Desconecte com segurança e ligue o GPS: os alertas aparecem em Pontos de Interesse Personalizados.",
];

const OPTIONS: {
  variant: PoiRadarVariant;
  title: string;
  subtitle: string;
  fileName: string;
}[] = [
  {
    variant: "72px",
    title: "Radares com ícones grandes",
    subtitle: "Para GPS modernos da linha XT e XT2",
    fileName: "Radar_72px.gpi",
  },
  {
    variant: "24px",
    title: "Radares com ícones pequenos",
    subtitle: "Para GPS mais antigos",
    fileName: "Radar_24px.gpi",
  },
];

function formatSize(bytes: number | null) {
  if (!bytes) return null;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string | null) {
  if (!iso) return null;
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return null;
  const [, year, month, day] = match;
  return `${day}/${month}/${year}`;
}

function PoiRadarPage() {
  const info = Route.useLoaderData();
  const { user, loading, signInGoogle } = useAuth();
  const sign = useServerFn(signPoiRadarFile);
  const [downloading, setDownloading] = useState<PoiRadarVariant | null>(null);

  async function handleDownload(variant: PoiRadarVariant) {
    if (downloading) return;
    setDownloading(variant);
    try {
      const { signedUrl } = await sign({ data: { variant } });
      window.location.href = signedUrl;
    } catch {
      toast.error("Não foi possível gerar o download. Faça login novamente e tente de novo.");
    } finally {
      setDownloading(null);
    }
  }

  return (
    <main className="pb-20">
      <section className="bg-[image:var(--gradient-primary)] py-14 text-primary-foreground md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5" /> Área de membros
              </span>
              <h1 className="mt-5 text-3xl font-extrabold text-white md:text-5xl">
                POI de Radares do Brasil — grátis para membros
              </h1>
              <p className="mt-4 max-w-xl text-lg text-primary-foreground/90">{DESCRIPTION}</p>

              <Button asChild variant="secondary" className="mt-6 gap-2">
                <a href={POI_RADAR_WHATSAPP_SHARE_URL} target="_blank" rel="noopener noreferrer">
                  <Share2 className="h-4 w-4" /> Compartilhar no WhatsApp
                </a>
              </Button>

              <ul className="mt-8 grid gap-3">
                {BENEFITS.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 rounded-lg bg-white/10 px-4 py-3 backdrop-blur-sm"
                  >
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="font-medium text-white">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#22C55E]/25 blur-3xl" />
              <img
                src={radaresPoiImg.url}
                alt="Novos POIs de radares de Velocidade Média para GPS Garmin, com aviso de início e fim do trecho"
                className="relative w-full rounded-3xl border border-white/20 shadow-[var(--shadow-elegant)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-bold md:text-3xl">
            Escolha o arquivo certo para o seu GPS
          </h2>

          <div className="mt-6 flex items-start gap-3 rounded-xl border-2 border-accent bg-accent/10 p-4">
            <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
            <p className="text-sm text-foreground">
              <strong>AVISO:</strong> os GPS mais antigos não aceitam os arquivos com ícone grande.
              Já os mais novos e modernos, tipo da linha XT, aceitam formatos maiores.{" "}
              <strong>Só é permitido um único download por vez.</strong>
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {OPTIONS.map((opt) => {
              const meta = info[opt.variant];
              const size = formatSize(meta.size);
              const date = formatDate(meta.updatedAt);
              const isBusy = downloading === opt.variant;
              return (
                <div
                  key={opt.variant}
                  className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-elegant)]"
                >
                  <h3 className="text-lg font-bold">{opt.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{opt.subtitle}</p>
                  <p className="mt-3 font-mono text-sm text-primary">{opt.fileName}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {size ? `${size} · ` : ""}
                    Última atualização: {date ?? "—"}
                  </p>

                  <div className="mt-5 pt-1">
                    {loading ? (
                      <p className="text-sm text-muted-foreground">Verificando sua conta…</p>
                    ) : user ? (
                      <Button
                        onClick={() => void handleDownload(opt.variant)}
                        disabled={downloading !== null}
                        className="w-full gap-2 bg-[#22C55E] text-white hover:bg-[#16A34A]"
                      >
                        {isBusy ? (
                          <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                          <Download className="h-5 w-5" />
                        )}
                        Baixar este arquivo
                      </Button>
                    ) : (
                      <Button
                        onClick={() => void signInGoogle("/poi-radar")}
                        className="w-full gap-2"
                      >
                        <Lock className="h-4 w-4" /> Entrar para baixar
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {!user && !loading && (
            <p className="mt-5 text-center text-sm text-muted-foreground">
              Cadastre-se grátis e faça parte da comunidade GPS Rotas & Dicas para liberar o download — além
              de enviar suas rotas GPX e comentar nos roteiros.
            </p>
          )}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-4">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold md:text-3xl">Como instalar no seu Garmin</h2>
          <ol className="mt-6 space-y-4">
            {STEPS.map((s, i) => (
              <li key={s} className="flex gap-4 rounded-xl border border-border bg-card p-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="text-muted-foreground">{s}</span>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-accent/40 bg-accent/10 p-4">
            <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
            <p className="text-sm text-muted-foreground">
              Os alertas são informativos e não substituem a sinalização da via. Respeite sempre os
              limites de velocidade.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-border bg-card p-6 text-center">
            <p className="font-semibold">Precisa de ajuda para instalar?</p>
            <Button asChild className="mt-4 gap-2 bg-[#22C55E] text-white hover:bg-[#16A34A]">
              <a
                href="https://wa.me/5531992636979?text=Ol%C3%A1%21%20Baixei%20o%20POI%20de%20radares%20no%20site%20e%20preciso%20de%20ajuda%20para%20instalar%20no%20meu%20GPS."
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
