import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const POI_RADAR_PATH = "radar/POI_Radar_Brasil.gpi";

/**
 * Returns a short-lived signed URL for the members-only radar POI file stored
 * in the private `poi-files` bucket. Requires an authenticated session.
 */
export const signPoiRadarFile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async () => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: signed, error } = await supabaseAdmin.storage
      .from("poi-files")
      .createSignedUrl(POI_RADAR_PATH, 120, { download: "POI_Radar_Brasil.gpi" });

    if (error || !signed) {
      throw new Error("Não foi possível gerar o link de download");
    }

    return { signedUrl: signed.signedUrl };
  });
