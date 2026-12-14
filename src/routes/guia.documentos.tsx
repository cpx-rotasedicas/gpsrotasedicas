import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, ShieldCheck, IdCard, Landmark, AlertTriangle, ArrowLeft } from "lucide-react";
import { docSections, countryRules, docsLastReview } from "@/data/guia/documentos";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/guia/documentos")({
  head: () => ({
    meta: [
      { title: "Documentos para viajar de moto pela América do Sul | GPS Rotas & Dicas" },
      {
        name: "description",
        content:
          "Carta Verde, SOAT, validade do RG, passaporte, PID e entrada temporária da moto: o que cada país exige para você não ser barrado na fronteira.",
      },
      { property: "og:title", content: "Documentos e burocracia para viajar de moto" },
      {
        property: "og:description",
        content: "Seguros obrigatórios, identificação e aduana país a país na América do Sul.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: absoluteUrl("/guia/documentos") },
    ],
    links: [canonicalLink("/guia/documentos")],
    scripts: [breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Guia do Viajante", path: "/guia" }, { name: "Documentos", path: "/guia/documentos" }])],
  }),
  component: DocumentosPage,
});

const icons = { seguros: ShieldCheck, identificacao: IdCard, aduana: Landmark } as const;

function DocumentosPage() {
  return (
    <div className="container mx-auto px-4 py-10 md:py-14">
      <Link to="/guia" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Guia do Viajante
      </Link>

      <header className="mt-4 max-w-3xl">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <FileText className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Documentação</p>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">Documentos e burocracia de fronteira</h1>
        <p className="mt-3 text-muted-foreground md:text-lg">
          O que separa uma travessia tranquila de um dia perdido na aduana é papel. Confira antes de sair.
        </p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {docSections.map((s) => {
            const Icon = icons[s.id as keyof typeof icons] ?? FileText;
            return (
              <section key={s.id} id={s.id} className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-bold md:text-2xl">{s.title}</h2>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{s.intro}</p>
                <Accordion type="single" collapsible className="mt-4">
                  {s.items.map((item, i) => (
                    <AccordionItem key={item.title} value={`${s.id}-${i}`}>
                      <AccordionTrigger className="text-left text-base font-semibold">{item.title}</AccordionTrigger>
                      <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                        {item.text}
                        {item.link && (
                          <a
                            href={item.link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 block font-medium text-primary hover:underline"
                          >
                            {item.link.label} →
                          </a>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            );
          })}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-2xl border border-accent/30 bg-accent/5 p-5">
            <div className="flex items-center gap-2 text-accent">
              <AlertTriangle className="h-5 w-5" />
              <p className="text-sm font-semibold">Regras mudam sem aviso</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Sempre confirme nas fontes oficiais antes de viajar. {docsLastReview}.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="text-sm font-semibold">Leve impresso</p>
            <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
              <li>• CRLV e CNH (+ PID)</li>
              <li>• RG recente ou passaporte</li>
              <li>• Carta Verde / SOAT</li>
              <li>• Cópias separadas da carteira</li>
            </ul>
            <Link to="/guia/checklists" className="mt-3 inline-block text-sm font-semibold text-primary hover:underline">
              Ver checklist completo →
            </Link>
          </div>
        </aside>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">O que cada país exige</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-secondary text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">País</th>
                <th className="px-4 py-3">Identificação</th>
                <th className="px-4 py-3">Seguro</th>
                <th className="px-4 py-3">Veículo</th>
                <th className="px-4 py-3">Atenção</th>
              </tr>
            </thead>
            <tbody>
              {countryRules.map((c) => (
                <tr key={c.country} className="border-t border-border align-top">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold">
                    <span className="mr-1.5">{c.flag}</span>
                    {c.country}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{c.id}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.insurance}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.vehicle}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
