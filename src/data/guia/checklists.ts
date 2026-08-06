export type ChecklistItem = { id: string; label: string; hint?: string };
export type ChecklistGroup = { id: string; title: string; items: ChecklistItem[] };
export type ChecklistTrip = { id: "onroad" | "offroad"; label: string; summary: string; groups: ChecklistGroup[] };

const commonDocs: ChecklistGroup = {
  id: "docs",
  title: "Documentos e dinheiro",
  items: [
    { id: "cnh", label: "CNH válida (cat. A) + PID" },
    { id: "crlv", label: "CRLV do ano e autorização do proprietário, se for o caso" },
    { id: "rg", label: "RG com menos de 10 anos e/ou passaporte" },
    { id: "seguro", label: "Carta Verde / SOAT impressos" },
    { id: "copias", label: "Cópias digitais na nuvem e cópias impressas separadas da carteira" },
    { id: "dinheiro", label: "Dinheiro em espécie (dólar) e dois cartões de bandeiras diferentes" },
  ],
};

const commonEletronicos: ChecklistGroup = {
  id: "eletronicos",
  title: "Eletrônicos e navegação",
  items: [
    { id: "gps", label: "GPS Garmin com mapas atualizados e rotas carregadas" },
    { id: "suporte", label: "Suporte com trava e cabo de alimentação reserva" },
    { id: "power", label: "Power bank e carregador USB na moto" },
    { id: "intercom", label: "Intercomunicador carregado" },
    { id: "offline", label: "Mapas offline no celular como plano B" },
  ],
};

const primeirosSocorros = (extra: ChecklistItem[]): ChecklistGroup => ({
  id: "saude",
  title: "Primeiros socorros",
  items: [
    { id: "kit", label: "Kit básico: gaze, atadura, esparadrapo, antisséptico, luvas" },
    { id: "analgesico", label: "Analgésico, anti-inflamatório e antialérgico" },
    { id: "receita", label: "Medicamentos de uso contínuo com receita traduzida" },
    { id: "soro", label: "Soro fisiológico para lavar olhos e ferimentos" },
    { id: "protetor", label: "Protetor solar FP50+ e protetor labial" },
    ...extra,
  ],
});

export const checklists: ChecklistTrip[] = [
  {
    id: "onroad",
    label: "On-road (asfalto)",
    summary: "Viagem de estrada asfaltada, com cidades a cada poucas centenas de quilômetros.",
    groups: [
      {
        id: "ferramentas",
        title: "Ferramentas essenciais",
        items: [
          { id: "kitpneu", label: "Kit de reparo de pneu sem câmara + 4 cartuchos de CO2 ou minicompressor" },
          { id: "chaves", label: "Jogo de chaves específicas da moto (roda, suspensão, vela)" },
          { id: "lubrificante", label: "Lubrificante de corrente e pano" },
          { id: "abracadeira", label: "Abraçadeiras plásticas, arame e fita autofusão" },
          { id: "fusiveis", label: "Fusíveis reserva e lâmpadas (se não for LED)" },
          { id: "calibrador", label: "Calibrador digital de pneus" },
        ],
      },
      {
        id: "protecao",
        title: "Equipamento e camadas",
        items: [
          { id: "capacete", label: "Capacete com viseira limpa + viseira clara para a noite" },
          { id: "jaqueta", label: "Jaqueta com proteções e forro removível" },
          { id: "base", label: "Camada base térmica (segunda pele)" },
          { id: "chuva", label: "Capa de chuva sobre a jaqueta, calça impermeável e polainas" },
          { id: "luvas", label: "Dois pares de luvas: ventilada e impermeável" },
          { id: "botas", label: "Bota com cano alto e cinta refletiva" },
        ],
      },
      primeirosSocorros([]),
      commonDocs,
      commonEletronicos,
    ],
  },
  {
    id: "offroad",
    label: "Off-road / remoto",
    summary: "Ripio, barro e trechos longos sem estrutura: Ruta 40, Carretera Austral, BR-319, Altiplano.",
    groups: [
      {
        id: "ferramentas",
        title: "Ferramentas essenciais",
        items: [
          { id: "kitpneu", label: "Kit de reparo + câmara reserva do tamanho correto" },
          { id: "espatulas", label: "Espátulas de pneu e minicompressor 12V" },
          { id: "chaves", label: "Chaves da moto + chave de roda e catraca com soquetes" },
          { id: "corrente", label: "Elo master, corrente reserva e lubrificante" },
          { id: "cabo", label: "Cabo de embreagem/acelerador reserva e manete reserva" },
          { id: "arame", label: "Arame, fita autofusão, epóxi metálico e abraçadeiras" },
          { id: "combustivel", label: "Galão de 5 L e mangueira de sifão" },
          { id: "estrada", label: "Cinta de reboque e macaco improvisado / bloco de apoio" },
        ],
      },
      {
        id: "protecao",
        title: "Equipamento e camadas",
        items: [
          { id: "capacete", label: "Capacete off-road com óculos + capacete de estrada, se houver espaço" },
          { id: "coluna", label: "Colete/protetor de coluna e joelheiras rígidas" },
          { id: "base", label: "Camada base térmica + fleece intermediário" },
          { id: "shell", label: "Casaco shell impermeável e corta-vento (vento patagônico)" },
          { id: "balaclava", label: "Balaclava, buff e luvas térmicas" },
          { id: "moto", label: "Protetor de motor, de mão e de radiador na moto" },
        ],
      },
      primeirosSocorros([
        { id: "termica", label: "Manta térmica de emergência" },
        { id: "tala", label: "Tala inflável / imobilizador improvisado" },
        { id: "altitude", label: "Remédio para mal de altitude (soroche) e sais de reidratação" },
      ]),
      {
        id: "sobrevivencia",
        title: "Autonomia e segurança",
        items: [
          { id: "agua", label: "3 L de água por pessoa e comida para 24h" },
          { id: "spot", label: "Rastreador satelital / InReach com SOS" },
          { id: "lanterna", label: "Lanterna de cabeça e pilhas reserva" },
          { id: "abrigo", label: "Saco de dormir ou bivaque se houver risco de pernoite forçado" },
        ],
      },
      commonDocs,
      commonEletronicos,
    ],
  },
];
