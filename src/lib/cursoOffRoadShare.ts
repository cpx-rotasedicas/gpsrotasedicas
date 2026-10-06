export const CURSO_OFF_ROAD_PUBLIC_URL = "https://gpsrotasedicas.com.br/curso-off-road";
export const CURSO_OFF_ROAD_CAMPAIGN_URL = `${CURSO_OFF_ROAD_PUBLIC_URL}?campanha=curso-off-road-v3`;

const shareMessage = [
  "🏍️ *Curso Big Trail Sem Medo — Kssim On/Off-Road*",
  "",
  "Domine o On/Off Road com técnica e confiança.",
  "",
  "🚧 *EM BREVE*",
  "",
  "Conheça o curso:",
  CURSO_OFF_ROAD_CAMPAIGN_URL,
].join("\n");

export const CURSO_OFF_ROAD_WHATSAPP_SHARE_URL = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

export function courseInterestWhatsAppUrl(name: string) {
  const message = `Olá! Sou ${name} e tenho interesse no Curso Off-Road Kssim. Gostaria de receber novidades sobre o lançamento.`;
  return `https://wa.me/5531999811881?text=${encodeURIComponent(message)}`;
}