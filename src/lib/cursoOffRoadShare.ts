export const CURSO_OFF_ROAD_PUBLIC_URL = "https://gpsrotasedicas.com.br/curso-off-road";
export const CURSO_OFF_ROAD_CAMPAIGN_URL = `${CURSO_OFF_ROAD_PUBLIC_URL}?campanha=curso-off-road-v2`;

const shareMessage = [
  "🏍️ *Kssim Off-Road Academy*",
  "",
  "Domine o off-road e acelere a sua paixão.",
  "",
  "🚧 *EM BREVE*",
  "",
  "Conheça o curso:",
  CURSO_OFF_ROAD_CAMPAIGN_URL,
].join("\n");

export const CURSO_OFF_ROAD_WHATSAPP_SHARE_URL = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;