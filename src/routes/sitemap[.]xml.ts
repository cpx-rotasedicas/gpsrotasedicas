import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { posts } from "@/data/posts";

import { SITE_ORIGIN } from "@/lib/siteOrigin";
import { getPublicRoutePaths } from "@/lib/sitemap.server";

const MAX_URLS = 50_000;

const staticPaths = [
  "/",
  "/mapas",
  "/poi-radar",
  "/rotas",
  "/dicas",
  "/faq",
  "/expedicao",
  "/mototurismo",
  "/guia",
  "/guia/documentos",
  "/guia/pois",
  "/guia/checklists",
  "/guia/estradas",
  "/guia/rota-em-grupo",
  "/comunidade",
  "/sos-motociclistas",
  "/curso-off-road",
  "/suporte",
  "/contato",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const corePaths = [
          ...staticPaths,
          ...posts.map(({ slug }) => `/dicas/${encodeURIComponent(slug)}`),
        ];
        try {
          const routes = await getPublicRoutePaths(MAX_URLS - corePaths.length);
          const urls = [...new Set([...corePaths, ...routes])]
            .map((path) => `  <url><loc>${SITE_ORIGIN}${path}</loc></url>`)
            .join("\n");
          const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
          return new Response(xml, {
            headers: {
              "Content-Type": "application/xml; charset=utf-8",
              "Cache-Control": "public, max-age=900",
            },
          });
        } catch (error) {
          // Ask crawlers to retry rather than publishing an incomplete route list as current.
          console.error("Could not generate sitemap", error);
          return new Response("Sitemap temporariamente indisponível.", {
            status: 503,
            headers: {
              "Content-Type": "text/plain; charset=utf-8",
              "Cache-Control": "no-store",
              "Retry-After": "300",
            },
          });
        }
      },
    },
  },
});
