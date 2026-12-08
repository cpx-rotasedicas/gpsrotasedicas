import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

const SLUG_RE = /^[A-Za-z0-9-]{1,200}$/;

/**
 * Redirect endpoint for route link-preview images. og:image tags point here
 * instead of at a signed storage URL, which would expire and break previews
 * when a crawler fetches or refetches it later. Each request re-checks the
 * route through the public (RLS-protected) access path - so routes hidden
 * from visitors keep their images private - signs a fresh short-lived URL
 * for the published cover image (Foto 1) only, and redirects to it.
 */
export const Route = createFileRoute("/api/rota-share-image/$slug")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        // Any failure answers 404, never an error page: crawlers treat the
        // preview image as absent and fall back instead of breaking.
        try {
          const slug = params.slug ?? "";
          if (!SLUG_RE.test(slug)) {
            return new Response("Not found", { status: 404 });
          }

          const { data: route } = await supabase
            .from("routes")
            .select("image_path")
            .eq("slug", slug)
            .limit(1)
            .maybeSingle();

          if (!route?.image_path) {
            return new Response("Not found", { status: 404 });
          }

          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const bucket = supabaseAdmin.storage.from("gpx-files");

          // WhatsApp skips previews whose image is too large (the original
          // cover can be several MB). Ask Storage for a small resized copy
          // (max 1200x630, quality 70) and serve those bytes directly. If the
          // resize is unavailable or the result is still big, fall back to the
          // original image so the preview behaves as before.
          try {
            const { data: small } = await bucket.createSignedUrl(route.image_path, 600, {
              transform: { width: 1200, height: 630, resize: "contain", quality: 70 },
            });
            if (small?.signedUrl) {
              const img = await fetch(small.signedUrl);
              const type = img.headers.get("content-type") ?? "";
              if (img.ok && type.startsWith("image/")) {
                const bytes = await img.arrayBuffer();
                if (bytes.byteLength > 0 && bytes.byteLength <= 600 * 1024) {
                  return new Response(bytes, {
                    status: 200,
                    headers: {
                      "content-type": type,
                      "cache-control": "public, max-age=300",
                    },
                  });
                }
              }
            }
          } catch {
            // fall through to the original image
          }

          const { data: signed } = await bucket.createSignedUrl(route.image_path, 3600);

          if (!signed?.signedUrl) {
            return new Response("Not found", { status: 404 });
          }

          return new Response(null, {
            status: 302,
            headers: {
              location: signed.signedUrl,
              // Short cache so a deleted or replaced cover stops showing soon.
              "cache-control": "public, max-age=300",
            },
          });
        } catch {
          return new Response("Not found", { status: 404 });
        }
      },
    },
  },
});
