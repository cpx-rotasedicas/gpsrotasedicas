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

    const { data: route } = await supabaseAdmin
      .from("routes")
      .select("id")
      .or(`gpx_path.eq.${data.path},image_path.eq.${data.path}`)
      .limit(1)
      .maybeSingle();

    if (!route) {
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
