import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { posts } from "@/data/posts";
import { ArticleVideo } from "@/components/ArticleVideo";
import { ArticleShareButton } from "@/components/ArticleShareButton";
import { articleShareUrl } from "@/lib/articleShare";
import { SITE_NAME, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

/** "10 de Maio, 2026" → "2026-05-10" (para o schema Article). */
function postDateIso(date: string): string | null {
  const months: Record<string, string> = {
    janeiro: "01", fevereiro: "02", "março": "03", abril: "04", maio: "05",
    junho: "06", julho: "07", agosto: "08", setembro: "09", outubro: "10",
    novembro: "11", dezembro: "12",
  };
  const m = date.trim().toLowerCase().match(/^(\d{1,2}) de ([a-zç]+),? (\d{4})$/);
  if (!m || !months[m[2]]) return null;
  return `${m[3]}-${months[m[2]]}-${m[1].padStart(2, "0")}`;
}

export const Route = createFileRoute("/dicas/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    // The React icon in the catalog data is not serializable by SSR.
    const { slug, title, description, image, imageAlt, hideArticleImage, category, date, readingTime, body, video } = post;
    return { post: { slug, title, description, image, imageAlt, hideArticleImage, category, date, readingTime, body, video } };
  },
  head: ({ params, loaderData }) => {
    const post = loaderData?.post;
    const title = post ? `${post.title} — ${SITE_NAME}` : `Artigo — ${SITE_NAME}`;
    const description = post?.description ?? "";
    const articleUrl = articleShareUrl(params.slug);
    const imageUrl = post ? absoluteUrl(post.image) : null;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: articleUrl },
        { property: "og:type", content: "article" },
        ...(imageUrl ? [{ property: "og:image", content: imageUrl }] : []),
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        ...(imageUrl ? [{ name: "twitter:image", content: imageUrl }] : []),
      ],
      links: [{ rel: "canonical", href: articleUrl }],
      scripts: post
        ? [
            breadcrumbJsonLd([
              { name: "Início", path: "/" },
              { name: "Dicas e Tutoriais", path: "/dicas" },
              { name: post.title, path: `/dicas/${post.slug}` },
            ]),
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: post.title,
                description: post.description,
                image: absoluteUrl(post.image),
                articleSection: post.category,
                inLanguage: "pt-BR",
                mainEntityOfPage: articleUrl,
                ...(postDateIso(post.date)
                  ? { datePublished: postDateIso(post.date) }
                  : {}),
                author: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
                publisher: {
                  "@type": "Organization",
                  name: SITE_NAME,
                  logo: { "@type": "ImageObject", url: absoluteUrl("/icon-512.png") },
                },
              }),
            },
          ]
        : [],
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
          <ArticleShareButton slug={post.slug} title={post.title} />
        </div>
      </section>

      <article className="container mx-auto max-w-3xl px-4 py-12">
        {!post.hideArticleImage && (
          <img
            src={post.image}
            alt={post.imageAlt ?? post.title}
            width={1280}
            height={720}
            className="mb-8 aspect-[16/9] w-full rounded-xl object-cover shadow-[var(--shadow-card)]"
          />
        )}
        {post.video && <ArticleVideo video={post.video} />}
        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: post.body }}
        />

        <div className="mt-12 rounded-xl bg-[image:var(--gradient-primary)] p-8 text-primary-foreground">
          <h2 className="text-xl font-bold">Precisa de ajuda com seu GPS?</h2>
          <p className="mt-2 text-primary-foreground/90">
            Fale com a gente — respondemos dúvidas sobre mapas, atualizações e suporte técnico.
          </p>
          <Button asChild variant="secondary" className="mt-4 bg-green-600 text-white hover:bg-green-700">
            <a
              href="https://wa.me/5531992636979?text=Ol%C3%A1%21%20Li%20o%20artigo%20no%20site%20e%20tenho%20d%C3%BAvidas%20sobre%20meu%20GPS."
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp <ArrowRight className="ml-2 h-4 w-4" />
            </a>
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
