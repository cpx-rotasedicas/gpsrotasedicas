import { SITE_ORIGIN } from "@/lib/siteOrigin";

/** Nome oficial da marca, usado de forma consistente em titles e schema. */
export const SITE_NAME = "GPS Rotas & Dicas";

/** URL absoluta a partir de um caminho interno ("/mapas" → domínio + /mapas). */
export function absoluteUrl(path: string): string {
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Link canonical absoluto e autorreferente para o head() da rota. */
export function canonicalLink(path: string) {
  return { rel: "canonical" as const, href: absoluteUrl(path) };
}

/**
 * Script BreadcrumbList (schema.org) para o head() de páginas internas.
 * `items` vai da home até a página atual, com caminhos internos reais.
 */
export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    type: "application/ld+json" as const,
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      })),
    }),
  };
}
