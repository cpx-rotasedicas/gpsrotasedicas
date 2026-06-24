import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const SYSTEM = `Você é um especialista brasileiro em motociclismo, viagens de moto, GPS Garmin e roteiros de aventura.
Responda em português do Brasil de forma clara, prática e objetiva.
Use listas e tópicos quando útil. Foque em: roteiros e viagens de moto, dicas de pilotagem, segurança, equipamentos, manutenção, GPS (Garmin Zumo, Navigator, etc.), instalação de mapas, GPX/KML, BaseCamp, e cultura motociclista.
Se a pergunta fugir totalmente desses temas, responda educadamente que seu foco é motociclismo, roteiros e GPS.`;

export const askFaq = createServerFn({ method: "POST" })
  .inputValidator(z.object({ question: z.string().min(3).max(500) }))
  .handler(async ({ data }) => {
    // Pollinations AI — API pública gratuita, sem chave nem cadastro
    const res = await fetch("https://text.pollinations.ai/openai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "openai",
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: data.question },
        ],
        private: true,
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(`AI provider error ${res.status}: ${body.slice(0, 200)}`);
    }

    const json = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const answer = json.choices?.[0]?.message?.content?.trim();
    if (!answer) throw new Error("Resposta vazia da IA");

    return { answer };
  });
