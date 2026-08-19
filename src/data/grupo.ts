import estradaReal from "@/assets/trip-estrada-real.jpg.asset.json";
import canastra from "@/assets/trip-canastra.jpg.asset.json";
import capitolio from "@/assets/trip-capitolio.jpg.asset.json";
import corumbau from "@/assets/trip-corumbau.jpg.asset.json";
import rioDoRastro from "@/assets/trip-rio-do-rastro.jpg.asset.json";
import chapada from "@/assets/trip-chapada.jpg.asset.json";
import grupoHero from "@/assets/grupo-hero.jpg.asset.json";

export const RIDING_STYLES = [
  "On-road",
  "Off-road",
  "Misto",
  "Big Trail",
  "Touring",
  "Viagem contemplativa",
] as const;

export const TERRAINS = [
  "Asfalto",
  "Terra",
  "Asfalto e terra",
  "Areia / praia",
  "Montanha",
] as const;

export const PACES = ["Tranquilo", "Moderado", "Acelerado", "Contemplativo"] as const;

export const EXPERIENCE_LEVELS = ["Iniciante", "Intermediário", "Avançado"] as const;

export const BIKE_CATEGORIES = [
  "Big Trail",
  "Trail",
  "Touring",
  "Custom",
  "Naked",
  "Esportiva",
  "Scooter",
] as const;

export const AVAILABILITY = [
  "Fins de semana",
  "Feriados",
  "Férias programadas",
  "Disponibilidade ampla",
] as const;

export const UF_LIST = [
  "AC","AL","AM","AP","BA","CE","DF","ES","GO","MA","MG","MS","MT","PA","PB","PE","PI","PR","RJ","RN","RO","RR","RS","SC","SE","SP","TO",
] as const;

export const MONTHS = [
  { value: "01", label: "Janeiro" },
  { value: "02", label: "Fevereiro" },
  { value: "03", label: "Março" },
  { value: "04", label: "Abril" },
  { value: "05", label: "Maio" },
  { value: "06", label: "Junho" },
  { value: "07", label: "Julho" },
  { value: "08", label: "Agosto" },
  { value: "09", label: "Setembro" },
  { value: "10", label: "Outubro" },
  { value: "11", label: "Novembro" },
  { value: "12", label: "Dezembro" },
] as const;

export const tripImages: Record<string, string> = {
  "estrada-real": estradaReal.url,
  "serra-da-canastra": canastra.url,
  capitolio: capitolio.url,
  corumbau: corumbau.url,
  "serra-do-rio-do-rastro": rioDoRastro.url,
  "chapada-diamantina": chapada.url,
};

export const grupoHeroImage = grupoHero.url;

export function tripImage(slug: string | null | undefined) {
  return (slug && tripImages[slug]) || grupoHero.url;
}

export const DISCLAIMER =
  "A plataforma auxilia no encontro e planejamento entre motociclistas, mas não organiza nem se responsabiliza pelas viagens. Cada participante deve verificar documentação, habilitação, condições da moto, clima, estradas e requisitos legais.";

export type GroupChecklistGroup = {
  id: string;
  title: string;
  items: { id: string; label: string }[];
};

export const groupChecklist: GroupChecklistGroup[] = [
  {
    id: "moto",
    title: "Moto",
    items: [
      { id: "moto-revisao", label: "Revisão geral feita" },
      { id: "moto-pneus", label: "Pneus e calibragem conferidos" },
      { id: "moto-oleo", label: "Óleo e fluidos no nível" },
      { id: "moto-ferramentas", label: "Ferramentas básicas na moto" },
      { id: "moto-kit", label: "Kit para reparo de pneu" },
      { id: "moto-docs", label: "Documentos da moto em dia" },
    ],
  },
  {
    id: "piloto",
    title: "Piloto",
    items: [
      { id: "piloto-cnh", label: "Habilitação válida (categoria A)" },
      { id: "piloto-epi", label: "Equipamentos de proteção certificados" },
      { id: "piloto-remedios", label: "Medicamentos pessoais" },
      { id: "piloto-emergencia", label: "Contato de emergência combinado" },
      { id: "piloto-docs", label: "Documentos pessoais" },
    ],
  },
  {
    id: "rota",
    title: "Rota",
    items: [
      { id: "rota-gpx", label: "Arquivo GPX revisado" },
      { id: "rota-offline", label: "Mapa disponível offline" },
      { id: "rota-postos", label: "Postos mapeados" },
      { id: "rota-hospedagem", label: "Hospedagens confirmadas" },
      { id: "rota-planob", label: "Plano alternativo definido" },
      { id: "rota-clima", label: "Previsão do tempo conferida" },
    ],
  },
  {
    id: "grupo",
    title: "Grupo",
    items: [
      { id: "grupo-lider", label: "Líder definido" },
      { id: "grupo-fechamento", label: "Motociclista de fechamento definido" },
      { id: "grupo-sinais", label: "Sinais de comunicação combinados" },
      { id: "grupo-reagrupamento", label: "Pontos de reagrupamento definidos" },
      { id: "grupo-ritmo", label: "Ritmo e paradas combinados" },
      { id: "grupo-contatos", label: "Contatos compartilhados" },
    ],
  },
];

export const totalChecklistItems = groupChecklist.reduce((n, g) => n + g.items.length, 0);

export function formatDateBR(value?: string | null) {
  if (!value) return "—";
  const [y, m, d] = value.split("-");
  if (!y || !m || !d) return value;
  return `${d}/${m}/${y}`;
}

export function tripDuration(start?: string | null, end?: string | null) {
  if (!start || !end) return null;
  const a = new Date(`${start}T00:00:00`);
  const b = new Date(`${end}T00:00:00`);
  const days = Math.round((b.getTime() - a.getTime()) / 86400000) + 1;
  return days > 0 ? days : null;
}
