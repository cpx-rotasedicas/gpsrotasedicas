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
          const { data: signed } = await supabaseAdmin.storage
            .from("gpx-files")
            .createSignedUrl(route.image_path, 3600);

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
