import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Lightbulb, ArrowLeft } from "lucide-react";
import { dicaDoDia } from "@/data/dicaDoDia";
import { Button } from "@/components/ui/button";
import { canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/dica-do-dia")({
  head: () => ({
    meta: [
      { title: `Dica do Dia — ${dicaDoDia.title} | GPS Rotas & Dicas` },
      { name: "description", content: dicaDoDia.excerpt },
      { property: "og:title", content: `Dica do Dia — ${dicaDoDia.title}` },
      { property: "og:description", content: dicaDoDia.excerpt },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://gpsrotasedicas.com.br/dica-do-dia" },
    ],
    links: [canonicalLink("/dica-do-dia")],
  }),
  component: DicaDoDiaPage,
});

function DicaDoDiaPage() {
  const d = dicaDoDia;
  const dateLabel = new Date(d.date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <section className="border-b border-border bg-gradient-to-br from-primary/10 via-secondary/40 to-background">
        <div className="container mx-auto px-4 py-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <Lightbulb className="h-3.5 w-3.5" /> Dica do Dia
          </div>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight md:text-4xl">
            {d.title}
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground md:text-lg">{d.subtitle}</p>
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4" /> Publicado em {dateLabel}
          </div>
        </div>
      </section>

      <article className="container mx-auto max-w-3xl px-4 py-12">
        <p className="text-base leading-relaxed text-foreground/90 md:text-lg">
          {d.excerpt}
        </p>

        <div className="mt-10 space-y-10">
          {d.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-xl font-bold text-foreground md:text-2xl">{s.heading}</h2>
              {s.paragraphs?.map((p, i) => (
                <p key={i} className="mt-3 text-sm leading-relaxed text-foreground/85 md:text-base">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-4 space-y-3">
                  {s.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="rounded-lg border border-border bg-card p-4 text-sm leading-relaxed md:text-base"
                    >
                      {b.title && (
                        <p className="font-semibold text-foreground">{b.title}</p>
                      )}
                      <p className={b.title ? "mt-1 text-muted-foreground" : "text-foreground/85"}>
                        {b.text}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-3 border-t border-border pt-8">
          <Button asChild variant="outline">
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" /> Voltar à Home
            </Link>
          </Button>
          <Button asChild>
            <Link to="/dicas">Ver todas as dicas</Link>
          </Button>
        </div>
      </article>
    </>
  );
}
