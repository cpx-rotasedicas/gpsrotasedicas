export const SOS_PUBLIC_URL = "https://www.gpsrotasedicas.com.br/sos-motociclistas";
export const SOS_CAMPAIGN_URL = `${SOS_PUBLIC_URL}?campanha=sos-br-v3`;

const SOS_SHARE_MESSAGE = [
  "SOS Motociclistas — Rede de apoio nacional",
  "",
  "Peça ajuda em qualquer cidade do Brasil e compartilhe sua localização com motociclistas próximos.",
  "",
  SOS_CAMPAIGN_URL,
].join("\n");

export const SOS_WHATSAPP_SHARE_URL = `https://wa.me/?text=${encodeURIComponent(SOS_SHARE_MESSAGE)}`;