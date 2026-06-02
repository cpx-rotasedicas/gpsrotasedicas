import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { posts } from "@/data/posts";

export const Route = createFileRoute("/dicas/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    const post = loaderData?.post;
    const title = post ? `${post.title} — GPS Rotas` : "Artigo — GPS Rotas";
    const description = post?.description ?? "";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `/dicas/${params.slug}` },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href: `/dicas/${params.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Artigo não encontrado</h1>
      <p className="mt-3 text-muted-foreground">O conteúdo que você procura não existe ou foi movido.</p>
      <Button asChild className="mt-6">
        <Link to="/dicas">Voltar para o blog</Link>
      </Button>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Ops, algo deu errado</h1>
      <Button onClick={reset} className="mt-6">Tentar novamente</Button>
    </div>
  ),
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="container mx-auto max-w-3xl px-4 py-16">
          <Button asChild variant="ghost" size="sm" className="mb-6 -ml-3">
            <Link to="/dicas">
              <ArrowLeft className="mr-2 h-4 w-4" /> Voltar ao blog
            </Link>
          </Button>
          <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
            {post.category}
          </Badge>
          <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">{post.title}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{post.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {post.readingTime} de leitura
            </span>
          </div>
        </div>
      </section>

      <article className="container mx-auto max-w-3xl px-4 py-12">
        <div
          className="prose prose-slate max-w-none dark:prose-invert
            prose-headings:font-bold prose-headings:text-foreground
            prose-h2:mt-10 prose-h2:text-2xl
            prose-p:text-foreground/90 prose-p:leading-relaxed
            prose-li:text-foreground/90
            prose-strong:text-foreground
            prose-a:text-primary prose-a:no-underline hover:prose-a:underline
            prose-code:rounded prose-code:bg-secondary prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:before:content-none prose-code:after:content-none"
          dangerouslySetInnerHTML={{ __html: post.body }}
        />

        <div className="mt-12 rounded-xl bg-[image:var(--gradient-primary)] p-8 text-primary-foreground">
          <h2 className="text-xl font-bold">Precisa de ajuda com seu GPS?</h2>
          <p className="mt-2 text-primary-foreground/90">
            Fale com a gente — respondemos dúvidas sobre mapas, atualizações e suporte técnico.
          </p>
          <Button asChild variant="secondary" className="mt-4">
            <Link to="/contato">Falar com suporte <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border bg-secondary/30 py-16">
          <div className="container mx-auto max-w-5xl px-4">
            <h2 className="mb-8 text-2xl font-bold">Continue lendo</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to="/dicas/$slug"
                  params={{ slug: p.slug }}
                  className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]"
                >
                  <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
                    {p.category}
                  </Badge>
                  <h3 className="mt-3 font-bold text-foreground">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                    Ler <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
