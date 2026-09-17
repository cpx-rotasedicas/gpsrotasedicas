export const POI_RADAR_PUBLIC_URL = "https://gpsrotasedicas.com.br/poi-radar";
export const POI_RADAR_CAMPAIGN_URL = `${POI_RADAR_PUBLIC_URL}?campanha=poi-radar-v1`;

const POI_RADAR_SHARE_MESSAGE = [
  "🛡️ *POI de Radares do Brasil — grátis para membros*",
  "",
  "🏍️ Mais segurança e menos multas nas suas viagens.",
  "📍 Radares de todo o Brasil",
  "⚡ Alertas de início e fim da Velocidade Média",
  "🛰️ Compatível com GPS Garmin",
  "",
  "Baixe gratuitamente:",
  POI_RADAR_CAMPAIGN_URL,
  "",
  "_via gpsrotasedicas.com.br_",
].join("\n");

export const POI_RADAR_WHATSAPP_SHARE_URL = `https://wa.me/?text=${encodeURIComponent(POI_RADAR_SHARE_MESSAGE)}`;