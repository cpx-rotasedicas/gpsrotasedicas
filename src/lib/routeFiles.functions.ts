import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/**
 * Returns a short-lived signed URL for a route file stored in the private
 * `gpx-files` bucket. The path is only signed when it belongs to an existing
 * route row, so the bucket cannot be enumerated by arbitrary paths.
 */
export const signRouteFile = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      path: z
        .string()
        .min(1)
        .max(300)
        .regex(/^[A-Za-z0-9/_.-]+$/, "Caminho inválido")
        .refine((p) => !p.includes(".."), "Caminho inválido"),
      expiresIn: z.number().int().min(30).max(3600).optional(),
    }),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const p = data.path;
    const { data: route } = await supabaseAdmin
      .from("routes")
      .select("id")
      .or(`gpx_path.eq.${p},image_path.eq.${p},image2_path.eq.${p},video_path.eq.${p}`)
      .limit(1)
      .maybeSingle();

    let allowed = !!route;
    if (!allowed) {
      const { data: comp } = await supabaseAdmin
        .from("route_companions")
        .select("id")
        .eq("avatar_path", p)
        .limit(1)
        .maybeSingle();
      allowed = !!comp;
    }

    if (!allowed) {
      throw new Error("Arquivo não encontrado");
    }

    const { data: signed, error } = await supabaseAdmin.storage
      .from("gpx-files")
      .createSignedUrl(data.path, data.expiresIn ?? 120);

    if (error || !signed) {
      throw new Error("Não foi possível gerar o link de download");
    }

    return { signedUrl: signed.signedUrl };
  });
