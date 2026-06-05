import { createFileRoute } from "@tanstack/react-router";

type Pt = { lat: number; lon: number };
type Body = {
  slug: string;
  encodedPolyline: string;
  samplePoints: Pt[];
};

const GW = "https://connector-gateway.lovable.dev/google_maps";

export const Route = createFileRoute("/api/extract-route")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as Body;
          if (!body?.encodedPolyline || !body?.samplePoints?.length || !body?.slug) {
            return json({ error: "Invalid body" }, 400);
          }
          const lovableKey = process.env.LOVABLE_API_KEY;
          const gmapsKey = process.env.GOOGLE_MAPS_API_KEY;
          if (!lovableKey || !gmapsKey) {
            return json({ error: "Missing API credentials" }, 500);
          }

          // 1) Static map with polyline
          const staticUrl =
            `${GW}/maps/api/staticmap?size=800x500&maptype=roadmap` +
            `&path=color:0xff5722ff|weight:4|enc:${encodeURIComponent(body.encodedPolyline)}`;
          const mapRes = await fetch(staticUrl, {
            headers: {
              Authorization: `Bearer ${lovableKey}`,
              "X-Connection-Api-Key": gmapsKey,
            },
          });
          if (!mapRes.ok) {
            const t = await mapRes.text();
            return json({ error: `Static maps failed: ${mapRes.status} ${t.slice(0, 200)}` }, 502);
          }
          const mapBytes = new Uint8Array(await mapRes.arrayBuffer());

          // Upload to storage via admin client
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const imagePath = `photos/auto-${body.slug}.png`;
          const { error: upErr } = await supabaseAdmin.storage
            .from("gpx-files")
            .upload(imagePath, mapBytes, { contentType: "image/png", upsert: true });
          if (upErr) {
            return json({ error: `Storage upload failed: ${upErr.message}` }, 500);
          }

          // 2) Reverse geocode sampled points -> collect unique localities
          const places = new Set<string>();
          const limit = Math.min(body.samplePoints.length, 8);
          for (let i = 0; i < limit; i++) {
            const p = body.samplePoints[i];
            const gcRes = await fetch(
              `${GW}/maps/api/geocode/json?latlng=${p.lat},${p.lon}&language=pt-BR&result_type=locality|administrative_area_level_2`,
              {
                headers: {
                  Authorization: `Bearer ${lovableKey}`,
                  "X-Connection-Api-Key": gmapsKey,
                },
              },
            );
            if (!gcRes.ok) continue;
            const gc = (await gcRes.json()) as {
              results?: Array<{ address_components?: Array<{ long_name: string; types: string[] }> }>;
            };
            const r = gc.results?.[0];
            if (!r?.address_components) continue;
            const locality =
              r.address_components.find((c) => c.types.includes("locality"))?.long_name ||
              r.address_components.find((c) =>
                c.types.includes("administrative_area_level_2"),
              )?.long_name;
            const state = r.address_components.find((c) =>
              c.types.includes("administrative_area_level_1"),
            )?.long_name;
            if (locality) {
              places.add(state ? `${locality} (${state})` : locality);
            }
          }
          const placesArr = Array.from(places);
          const region = placesArr[0] ?? null;

          // 3) Quick AI summary describing the route via Lovable AI
          let summary = "";
          if (placesArr.length > 0) {
            try {
              const aiRes = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${lovableKey}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  model: "google/gemini-3-flash-preview",
                  messages: [
                    {
                      role: "system",
                      content:
                        "Você descreve roteiros de moto/aventura em pt-BR. Seja conciso (2-3 frases). Cite cidades importantes na ordem do trajeto.",
                    },
                    {
                      role: "user",
                      content: `Trajeto passa por: ${placesArr.join(", ")}. Escreva uma descrição curta e atraente do roteiro.`,
                    },
                  ],
                }),
              });
              if (aiRes.ok) {
                const ai = (await aiRes.json()) as {
                  choices?: Array<{ message?: { content?: string } }>;
                };
                summary = ai.choices?.[0]?.message?.content?.trim() ?? "";
              }
            } catch {
              /* ignore AI errors */
            }
          }

          return json({
            imagePath,
            places: placesArr,
            region,
            summary,
          });
        } catch (e) {
          return json({ error: e instanceof Error ? e.message : String(e) }, 500);
        }
      },
    },
  },
});

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
