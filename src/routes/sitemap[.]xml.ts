import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { posts } from "@/data/posts";

const BASE_URL = "";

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
        const allPaths = [...staticPaths, ...posts.map((p) => `/dicas/${p.slug}`)];
        const urls = allPaths
          .map(
            (p) =>
              `  <url>\n    <loc>${BASE_URL}${p}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`,
          )
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
