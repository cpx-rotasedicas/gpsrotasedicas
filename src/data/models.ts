export type GpsModel = {
  id: string;
  name: string;
  specs: string[];
  compatibleMaps: string;
  tip: string;
};

export const models: GpsModel[] = [
  {
    id: "nav-v",
    name: "Garmin Navigator V",
    specs: ["Tela 5\" touchscreen", "Bluetooth integrado", "À prova d'água IPX7", "Bateria 3h"],
    compatibleMaps: "Mapas Garmin 2024–2027 (América + Europa)",
    tip: "Faça calibração de tela a cada 6 meses para evitar Ghost Touch.",
  },
  {
    id: "nav-vi",
    name: "Garmin Navigator VI",
    specs: ["Tela 6\" HD anti-reflexo", "Wi-Fi + Bluetooth", "IPX7", "Bateria 6h"],
    compatibleMaps: "Mapas Garmin 2025–2027 (todas as regiões)",
    tip: "Atualize via Wi-Fi para downloads mais rápidos sem precisar de cabo.",
  },
  {
    id: "zumo-xt",
    name: "Garmin Zumo XT",
    specs: ["Tela 5.5\" ultrabright", "Resistente a vibração", "Compatível com luvas", "Bateria 3.5h"],
    compatibleMaps: "Mapas Garmin 2024–2027 + trilhas off-road",
    tip: "Ideal para motociclismo — ative o modo aventura para rotas alternativas.",
  },
  {
    id: "zumo-xt2",
    name: "Garmin Zumo XT2",
    specs: ["Tela 6\" multitoque com luvas", "IPX7 à prova d'água", "Wi-Fi e Bluetooth", "Câmera Group Ride opcional"],
    compatibleMaps: "Mapas Garmin América do Sul, Norte, Central e Europa + trilhas",
    tip: "Atualize via Wi-Fi e use o app Tread para planejar rotas off-road.",
  },
];
