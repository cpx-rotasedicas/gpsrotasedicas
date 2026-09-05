import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const POI_RADAR_VARIANTS = {
  "72px": { path: "radar/Radar_72px.gpi", fileName: "Radar_72px.gpi" },
  "24px": { path: "radar/Radar_24px.gpi", fileName: "Radar_24px.gpi" },
} as const;

export type PoiRadarVariant = keyof typeof POI_RADAR_VARIANTS;

const variantSchema = z.object({
  variant: z.enum(["72px", "24px"]),
});

/**
 * Short-lived signed URL for a members-only radar POI file stored in the
 * private `poi-files` bucket. Requires an authenticated session.
 */
export const signPoiRadarFile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => variantSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const target = POI_RADAR_VARIANTS[data.variant];

    const { data: signed, error } = await supabaseAdmin.storage
      .from("poi-files")
      .createSignedUrl(target.path, 120, { download: target.fileName });

    if (error || !signed) {
      throw new Error("Não foi possível gerar o link de download");
    }

    return { signedUrl: signed.signedUrl, fileName: target.fileName };
  });

/** Public metadata (size + last update) for both radar POI files. */
export const getPoiRadarInfo = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const { data } = await supabaseAdmin.storage.from("poi-files").list("radar", { limit: 100 });

  const find = (name: string) => {
    const f = data?.find((item) => item.name === name);
    const meta = f?.metadata as { size?: number } | undefined;
    return {
      size: meta?.size ?? null,
      updatedAt: f?.updated_at ?? f?.created_at ?? null,
    };
  };

  return {
    "72px": find("Radar_72px.gpi"),
    "24px": find("Radar_24px.gpi"),
  };
});
