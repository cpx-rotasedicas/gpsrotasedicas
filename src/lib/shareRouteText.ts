export type ShareRouteTextData = {
  title: string;
  url: string;
  region?: string | null;
  distanceKm?: number | null;
  elevationM?: number | null;
  difficulty?: string | null;
  rating?: number | null;
  ratingCount?: number | null;
  vehicle?: string | null;
  companions?: string[];
  attachmentNote?: boolean;
};

const VEHICLE_LABEL: Record<string, string> = {
  moto: "Moto",
  bicicleta: "Bicicleta",
  carro: "Carro",
};

const VEHICLE_EMOJI: Record<string, string> = {
  moto: "🏍️",
  bicicleta: "🚴",
  carro: "🚗",
};

function num(n: number): string {
  return new Intl.NumberFormat("pt-BR").format(n);
}

export function buildRouteShareText(d: ShareRouteTextData): string {
  const names = (d.companions ?? []).filter(Boolean);
  const vehicleEmoji = VEHICLE_EMOJI[d.vehicle ?? ""] ?? "🏍️";
  const lines: (string | null)[] = [
    d.attachmentNote ? "🖼️ Foto da rota em anexo" : null,
    d.attachmentNote ? "" : null,
    `${vehicleEmoji} *${d.title}*`,
    d.region ? `📍 ${d.region}` : null,
    d.distanceKm != null ? `🛣️ Distância: ${num(d.distanceKm)} km` : null,
    d.elevationM != null ? `⛰️ Elevação: ${num(d.elevationM)} m` : null,
    d.difficulty ? `⚡ Nível: ${d.difficulty}` : null,
    d.rating != null
      ? `⭐ Avaliação: ${d.rating.toFixed(1)}${d.ratingCount ? ` (${d.ratingCount})` : ""}`
      : null,
    d.vehicle ? `🚦 Veículo: ${VEHICLE_LABEL[d.vehicle] ?? d.vehicle}` : null,
    names.length ? `👥 Participantes: ${names.join(", ")}` : null,
    "",
    "✨ Veja a rota completa, baixe o GPX/KML e leia os comentários:",
    d.url,
    "",
    "_via gpsrotasedicas.com.br_",
  ];
  return lines.filter((l) => l !== null).join("\n");
}
