import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export const ROUTE_SHARE_IMAGE_BASE_URL = "https://gpsrotasedicas.com.br/api/rota-share-image";

const slugSchema = z
  .string()
  .min(1)
  .max(200)
  .regex(/^[A-Za-z0-9-]+$/, "Slug inválido");

/**
 * Public share metadata for a route page, used by the route's `head()` so
 * link previews (WhatsApp, etc.) show the route title and cover image.
 *
 * Reads through the same public (RLS-protected) access path as the route
 * page itself, so a route that a visitor cannot open never leaks its title,
 * description or image into a link preview. Returns only fields already
 * shown on the public page, and only the published cover image (Foto 1).
 */
export const getRouteShareMeta = createServerFn({ method: "GET" })
  .inputValidator(z.object({ slug: slugSchema }))
  .handler(async ({ data }) => {
    const { data: route } = await supabase
      .from("routes")
      .select("title, description, image_path")
      .eq("slug", data.slug)
      .limit(1)
      .maybeSingle();

    if (!route) return null;

    return {
      title: route.title as string,
      description: (route.description as string | null) ?? null,
      // Only the cover image (Foto 1) is offered for link previews. The
      // crawler fetches it through the redirect endpoint below, which signs
      // a fresh URL per request, so the og:image in the HTML never expires.
      imageUrl: route.image_path
        ? `${ROUTE_SHARE_IMAGE_BASE_URL}/${data.slug}`
        : null,
    };
  });
