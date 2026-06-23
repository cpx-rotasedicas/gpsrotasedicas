import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";

export const askFaq = createServerFn({ method: "POST" })
  .inputValidator(z.object({ question: z.string().min(3).max(500) }))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("Missing LOVABLE_API_KEY");

    const { createLovableAiGatewayProvider } = await import("./ai-gateway.server");
    const gateway = createLovableAiGatewayProvider(key);

    const system = `Você é um especialista brasileiro em motociclismo, viagens de moto, GPS Garmin e roteiros de aventura.
Responda em português do Brasil de forma clara, prática e objetiva.
Use listas e tópicos quando útil. Foque em: roteiros e viagens de moto, dicas de pilotagem, segurança, equipamentos, manutenção, GPS (Garmin Zumo, Navigator, etc.), instalação de mapas, GPX/KML, BaseCamp, e cultura motociclista.
Se a pergunta fugir totalmente desses temas, responda educadamente que seu foco é motociclismo, roteiros e GPS.`;

    const { text } = await generateText({
      model: gateway("google/gemini-3-flash-preview"),
      system,
      prompt: data.question,
    });

    return { answer: text };
  });
