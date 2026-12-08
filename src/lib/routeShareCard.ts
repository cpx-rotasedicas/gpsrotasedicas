// Cartão de preview do link da rota (og:image), no formato de celular:
// mapa em cima, dados embaixo, logo no rodapé. O cartão é gerado no
// navegador do autor (canvas) e gravado no Storage em um caminho fixo por
// rota. O endpoint público /api/rota-share-image/<slug> serve esse cartão
// para o WhatsApp montar o preview; quando a rota ainda não tem cartão, o
// endpoint cai no comportamento anterior (capa redimensionada).
//
// Sem mudança de schema: o caminho é derivado do dono e do id da rota, e a
// política de Storage já permite ao dono gravar dentro da própria pasta.

import { supabase } from "@/integrations/supabase/client";
import { buildRouteShareImage } from "@/lib/shareRouteImage";

export function routeShareCardPath(userId: string, routeId: string): string {
  return `${userId}/share-cards/${routeId}.jpg`;
}

export type RouteShareCardInput = {
  userId: string;
  routeId: string;
  slug: string;
  title: string;
  region?: string | null;
  distanceKm?: number | null;
  elevationM?: number | null;
  difficulty?: string | null;
  rating?: number | null;
  ratingCount?: number | null;
  imageUrl?: string | null;
};

/**
 * Gera e envia o cartão de preview da rota. Nunca lança: se a geração ou o
 * upload falhar, o compartilhamento continua e o preview usa a capa.
 */
export async function uploadRouteShareCard(input: RouteShareCardInput): Promise<boolean> {
  try {
    const file = await buildRouteShareImage({
      title: input.title,
      slug: input.slug,
      region: input.region,
      distanceKm: input.distanceKm,
      elevationM: input.elevationM,
      difficulty: input.difficulty,
      rating: input.rating,
      ratingCount: input.ratingCount,
      imageUrl: input.imageUrl,
    });
    if (!file) return false;
    const { error } = await supabase.storage
      .from("gpx-files")
      .upload(routeShareCardPath(input.userId, input.routeId), file, {
        contentType: "image/jpeg",
        upsert: true,
      });
    if (error) {
      console.warn("Não foi possível enviar o cartão de preview:", error);
      return false;
    }
    return true;
  } catch (err) {
    console.warn("Não foi possível gerar o cartão de preview:", err);
    return false;
  }
}
