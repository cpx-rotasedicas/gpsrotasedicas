import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, LifeBuoy, Mail, MessageSquare } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faq } from "@/data/faq";
import { absoluteUrl, breadcrumbJsonLd, canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/suporte")({
  head: () => ({
    meta: [
      { title: "Suporte e FAQ — GPS Rotas & Dicas" },
      {
        name: "description",
        content: "Perguntas frequentes sobre GPS Garmin: Ghost Touch, atualização, backup de mapas, cartão de memória e mais.",
      },
      { property: "og:title", content: "Suporte e FAQ — GPS Rotas & Dicas" },
      { property: "og:description", content: "Respostas para os problemas mais comuns." },
      { property: "og:url", content: absoluteUrl("/suporte") },
    ],
    links: [canonicalLink("/suporte")],
    scripts: [
      breadcrumbJsonLd([{ name: "Início", path: "/" }, { name: "Suporte", path: "/suporte" }]),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: SuportePage,
});

function SuportePage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto px-4 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">Ajuda</p>
          <h1 className="mt-2 text-4xl font-bold md:text-5xl">Suporte & Perguntas Frequentes</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Encontre respostas rápidas para os problemas mais comuns ou fale diretamente com nossa equipe.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="mb-6 text-2xl font-bold">Perguntas frequentes</h2>
            <Accordion type="single" collapsible className="w-full">
              {faq.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left text-base font-semibold">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <LifeBuoy className="h-5 w-5" />
              </div>
              <h3 className="font-bold">Precisa de mais ajuda?</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Nossa equipe responde dúvidas técnicas em até 24h.
              </p>
              <Button asChild className="mt-4 w-full bg-green-600 text-white hover:bg-green-700">
                <a
                  href="https://wa.me/5531992636979?text=Ol%C3%A1%21%20Preciso%20de%20ajuda%20t%C3%A9cnica%20com%20meu%20GPS."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="mr-2 h-4 w-4" /> Falar no WhatsApp
                </a>
              </Button>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <h3 className="font-bold">Links úteis</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href="https://support.garmin.com/en-US/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:underline"
                  >
                    Suporte oficial Garmin <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.aliexpress.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:underline"
                  >
                    Peças e telas LCD (AliExpress) <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
