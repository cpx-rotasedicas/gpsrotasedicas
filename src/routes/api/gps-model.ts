import { createFileRoute } from "@tanstack/react-router";

type Body = { model: string };

const SYSTEM = `Você é um especialista em GPS Garmin e dispositivos de navegação para moto, carro e trilha.
Para o modelo informado, retorne APENAS um JSON válido (sem markdown, sem texto extra) com este formato:
{
  "name": "Nome oficial do modelo",
  "found": true,
  "category": "Moto | Automotivo | Trilha/Outdoor | Aviação | Náutico",
  "year": "Ano de lançamento (ex: 2022)",
  "summary": "Descrição curta (2-3 frases) sobre o modelo, público-alvo e diferenciais.",
  "screen": "Tamanho e tipo da tela",
  "battery": "Autonomia",
  "waterproof": "Classificação (ex: IPX7)",
  "connectivity": ["Bluetooth", "Wi-Fi", ...],
  "specs": ["Item 1", "Item 2", ...],
  "compatibleMaps": "Mapas compatíveis (regiões, versões)",
  "averagePriceBRL": "Faixa de preço médio no mercado brasileiro em R$ (ex: R$ 3.500 - R$ 4.200)",
  "averagePriceUSD": "Faixa em USD (ex: US$ 600 - US$ 750)",
  "pros": ["Ponto forte 1", "Ponto forte 2", ...],
  "cons": ["Ponto fraco 1", "Ponto fraco 2", ...],
  "tip": "Uma dica prática de uso/manutenção.",
  "similar": [
    { "name": "Modelo similar 1", "reason": "Por que é similar/comparável", "approxPrice": "R$ ..." },
    { "name": "Modelo similar 2", "reason": "...", "approxPrice": "..." },
    { "name": "Modelo similar 3", "reason": "...", "approxPrice": "..." }
  ]
}
Se o modelo não existir ou for ambíguo, retorne {"found": false, "name": "...", "summary": "Modelo não encontrado. Tente outro nome."}.
Use valores de preço médios atualizados (estimativas razoáveis). Toda saída em pt-BR.`;

export const Route = createFileRoute("/api/gps-model")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = (await request.json()) as Body;
          const model = (body?.model ?? "").trim().slice(0, 120);
          if (!model) return json({ error: "Modelo obrigatório" }, 400);

          const lovableKey = process.env.LOVABLE_API_KEY;
          if (!lovableKey) return json({ error: "Missing AI credentials" }, 500);

          const aiRes = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${lovableKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "google/gemini-3-flash-preview",
              messages: [
                { role: "system", content: SYSTEM },
                { role: "user", content: `Modelo: ${model}` },
              ],
              response_format: { type: "json_object" },
            }),
          });
          if (!aiRes.ok) {
            const t = await aiRes.text();
            return json({ error: `AI gateway: ${aiRes.status} ${t.slice(0, 200)}` }, 502);
          }
          const ai = (await aiRes.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
          };
          const content = ai.choices?.[0]?.message?.content?.trim() ?? "";
          let parsed: unknown;
          try {
            parsed = JSON.parse(content);
          } catch {
            const m = content.match(/\{[\s\S]*\}/);
            if (m) parsed = JSON.parse(m[0]);
            else return json({ error: "Resposta inválida da IA" }, 502);
          }
          return json(parsed);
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
