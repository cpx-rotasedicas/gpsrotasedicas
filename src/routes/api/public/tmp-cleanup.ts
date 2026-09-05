import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/tmp-cleanup")({
  server: {
    handlers: {
      GET: async () => {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage
          .from("poi-files")
          .remove(["radar/POI_Radar_Brasil.gpi"]);
        return new Response(JSON.stringify({ data, error }), {
          headers: { "content-type": "application/json" },
        });
      },
    },
  },
});
