export type MapRegion = {
  id: string;
  region: "America do Sul" | "America Central" | "America do Norte" | "Europa";
  name: string;
  countries: string;
  version: string;
  updatedAt: string;
  size: string;
  compatibility: string[];
};

export const maps: MapRegion[] = [
  {
    id: "south-america",
    region: "America do Sul",
    name: "América do Sul",
    countries: "Brasil, Argentina, Chile, Peru, Colômbia, Uruguai, Paraguai, Bolívia, Equador, Venezuela",
    version: "Mapa Garmin 2027",
    updatedAt: "Janeiro/2027",
    size: "4.8 GB",
    compatibility: ["Navigator V", "Navigator VI", "Zumo XT"],
  },
  {
    id: "central-america",
    region: "America Central",
    name: "América Central",
    countries: "Costa Rica, Panamá, Guatemala, Honduras, El Salvador, Nicarágua",
    version: "Mapa Garmin 2027",
    updatedAt: "Janeiro/2027",
    size: "1.6 GB",
    compatibility: ["Navigator V", "Navigator VI", "Zumo XT"],
  },
  {
    id: "north-america",
    region: "America do Norte",
    name: "América do Norte",
    countries: "Estados Unidos, Canadá, México",
    version: "Mapa Garmin 2027",
    updatedAt: "Janeiro/2027",
    size: "7.2 GB",
    compatibility: ["Navigator V", "Navigator VI", "Zumo XT", "Drive 52"],
  },
  {
    id: "europe",
    region: "Europa",
    name: "Europa",
    countries: "Portugal, Espanha, França, Itália, Alemanha, Reino Unido e demais países",
    version: "Mapa Garmin 2027",
    updatedAt: "Janeiro/2027",
    size: "9.4 GB",
    compatibility: ["Navigator V", "Navigator VI", "Zumo XT"],
  },
  {
    id: "radares",
    region: "America do Sul",
    name: "Alertas de Radares e Polícia",
    countries: "Brasil e países vizinhos",
    version: "Atualização Semanal",
    updatedAt: "Atualizado semanalmente",
    size: "120 MB",
    compatibility: ["Todos os modelos Garmin"],
  },
  {
    id: "poi",
    region: "America do Sul",
    name: "Pontos de Interesse (POI)",
    countries: "Postos, hotéis, restaurantes, oficinas",
    version: "Pacote POI 2027",
    updatedAt: "Fevereiro/2027",
    size: "280 MB",
    compatibility: ["Todos os modelos Garmin"],
  },
];

export const regionFilters = [
  "Todas",
  "America do Sul",
  "America Central",
  "America do Norte",
  "Europa",
] as const;
