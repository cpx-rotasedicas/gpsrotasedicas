export type PassStatus = {
  id: string;
  name: string;
  countries: string;
  altitude: string;
  typicalClosure: string;
  note: string;
  sourceLabel: string;
  sourceUrl: string;
};

export const andeanPasses: PassStatus[] = [
  {
    id: "libertadores",
    name: "Paso Los Libertadores (Cristo Redentor)",
    countries: "Argentina (Mendoza) ↔ Chile (Los Andes)",
    altitude: "3.200 m",
    typicalClosure: "Fechamentos pontuais de junho a setembro por neve e vento",
    note: "É o passo mais movimentado dos Andes. Fila de caminhões pode passar de 6 horas; motos costumam ter fila própria. Confira o status antes de subir de Uspallata.",
    sourceLabel: "Pasos Fronterizos (Chile)",
    sourceUrl: "https://www.pasosfronterizos.gov.cl/",
  },
  {
    id: "agua-negra",
    name: "Paso Agua Negra",
    countries: "Argentina (San Juan) ↔ Chile (Coquimbo)",
    altitude: "4.780 m",
    typicalClosure: "Fechado de abril/maio a novembro/dezembro",
    note: "Trecho longo de ripio, sem combustível por cerca de 190 km e horário de passagem restrito (fecha à tarde). Altitude alta exige aclimatação.",
    sourceLabel: "Pasos Fronterizos (Chile)",
    sourceUrl: "https://www.pasosfronterizos.gov.cl/",
  },
  {
    id: "jama",
    name: "Paso de Jama",
    countries: "Argentina (Jujuy) ↔ Chile (Atacama)",
    altitude: "4.200 m",
    typicalClosure: "Fechamentos curtos entre junho e agosto por neve",
    note: "Asfaltado e muito usado para chegar a San Pedro de Atacama. Frio intenso ao amanhecer e vento cruzado forte à tarde.",
    sourceLabel: "Pasos Fronterizos (Chile)",
    sourceUrl: "https://www.pasosfronterizos.gov.cl/",
  },
  {
    id: "sico",
    name: "Paso Sico",
    countries: "Argentina (Salta) ↔ Chile (Atacama)",
    altitude: "4.079 m",
    typicalClosure: "Instável no inverno, fecha com qualquer nevada",
    note: "Alternativa cênica ao Jama, com longos trechos de ripio e nenhuma estrutura. Só com reserva de combustível e água.",
    sourceLabel: "Pasos Fronterizos (Chile)",
    sourceUrl: "https://www.pasosfronterizos.gov.cl/",
  },
  {
    id: "san-francisco",
    name: "Paso San Francisco",
    countries: "Argentina (Catamarca) ↔ Chile (Atacama)",
    altitude: "4.748 m",
    typicalClosure: "Frequentemente fechado de maio a outubro",
    note: "Um dos passos mais isolados e altos. Vento branco e ausência total de socorro; rastreador satelital é recomendado.",
    sourceLabel: "Pasos Fronterizos (Chile)",
    sourceUrl: "https://www.pasosfronterizos.gov.cl/",
  },
  {
    id: "pehuenche",
    name: "Paso Pehuenche",
    countries: "Argentina (Malargüe) ↔ Chile (Talca)",
    altitude: "2.553 m",
    typicalClosure: "Fechado em boa parte do inverno (junho a setembro)",
    note: "Bela alternativa asfaltada ao Los Libertadores, com horário de funcionamento reduzido no verão e fechamento noturno.",
    sourceLabel: "Pasos Fronterizos (Chile)",
    sourceUrl: "https://www.pasosfronterizos.gov.cl/",
  },
  {
    id: "cardenal-samore",
    name: "Paso Cardenal Samoré",
    countries: "Argentina (Bariloche) ↔ Chile (Osorno)",
    altitude: "1.314 m",
    typicalClosure: "Raramente fecha; nevadas isoladas no inverno",
    note: "Passo mais seguro para cruzar no inverno na região dos lagos. Controle sanitário chileno rigoroso.",
    sourceLabel: "Pasos Fronterizos (Chile)",
    sourceUrl: "https://www.pasosfronterizos.gov.cl/",
  },
];

export type RoadStatus = {
  id: string;
  name: string;
  region: string;
  condition: string;
  bestSeason: string;
  note: string;
  sourceLabel: string;
  sourceUrl: string;
};

export const brazilRoads: RoadStatus[] = [
  {
    id: "br319",
    name: "BR-319 (Manaus ↔ Porto Velho)",
    region: "Amazonas / Rondônia",
    condition: "Trecho do meio (km 250 a km 650) sem pavimento contínuo, com pontes provisórias",
    bestSeason: "Julho a outubro (estiagem)",
    note: "Na estação chuvosa o trecho do meio pode ficar intransitável por dias. Vá acompanhado, com reserva de combustível e comida para 24h.",
    sourceLabel: "DNIT",
    sourceUrl: "https://www.gov.br/dnit/pt-br",
  },
  {
    id: "transamazonica",
    name: "BR-230 Transamazônica",
    region: "Pará / Amazonas",
    condition: "Alterna asfalto novo, asfalto degradado e longos trechos de barro",
    bestSeason: "Junho a novembro",
    note: "Barro amarelo escorregadio na chuva. Balsas em vários rios com horários limitados.",
    sourceLabel: "DNIT",
    sourceUrl: "https://www.gov.br/dnit/pt-br",
  },
  {
    id: "estrada-parque",
    name: "Estrada Parque Pantanal (MS-184)",
    region: "Mato Grosso do Sul",
    condition: "Chão batido com dezenas de pontes de madeira",
    bestSeason: "Maio a setembro (seca)",
    note: "Na cheia diversos trechos ficam alagados; consulte a situação em Corumbá antes de entrar.",
    sourceLabel: "Governo de MS",
    sourceUrl: "https://www.ms.gov.br/",
  },
  {
    id: "serra-do-rio-do-rastro",
    name: "Serra do Rio do Rastro (SC-390)",
    region: "Santa Catarina",
    condition: "Asfalto em bom estado, curvas fechadas",
    bestSeason: "Ano todo, com atenção no inverno",
    note: "Neblina densa e risco de gelo entre junho e agosto. Pode ser interditada em dias de neve.",
    sourceLabel: "DEINFRA/SC",
    sourceUrl: "https://www.deinfra.sc.gov.br/",
  },
  {
    id: "ruta40",
    name: "Ruta Nacional 40 — trecho patagônico",
    region: "Argentina",
    condition: "Asfaltada na maior parte, com ripio entre Perito Moreno e Tres Lagos",
    bestSeason: "Novembro a março",
    note: "Vento lateral de até 100 km/h. Reduza a velocidade e planeje o combustível: postos distantes e sujeitos a falta.",
    sourceLabel: "Vialidad Nacional (AR)",
    sourceUrl: "https://www.argentina.gob.ar/obras-publicas/vialidad-nacional",
  },
  {
    id: "carretera-austral",
    name: "Carretera Austral (Ruta 7)",
    region: "Chile",
    condition: "Mistura de asfalto e ripio solto, três balsas no percurso",
    bestSeason: "Dezembro a março",
    note: "Reserve as balsas com antecedência no verão. Chuva frequente o ano todo.",
    sourceLabel: "Vialidad (Chile)",
    sourceUrl: "https://www.vialidad.cl/",
  },
];

export type SosContact = {
  country: string;
  flag: string;
  emergency: string;
  road: string;
  support: string;
};

export const sosContacts: SosContact[] = [
  { country: "Brasil", flag: "🇧🇷", emergency: "190 (polícia) · 192 (SAMU) · 193 (bombeiros)", road: "191 (PRF)", support: "Grupos de motociclistas por região no WhatsApp e Anjos do Asfalto (resgate voluntário)." },
  { country: "Argentina", flag: "🇦🇷", emergency: "911", road: "Vialidad Nacional 0800-222-6748", support: "Moto Clubes locais em Mendoza, Bariloche e Ushuaia; grupos de Facebook 'Ruta 40 Moteros'." },
  { country: "Chile", flag: "🇨🇱", emergency: "133 (Carabineros) · 131 (ambulância)", road: "SAMU rodovia 131", support: "Bomberos voluntários atendem resgate em zona rural; grupos da Carretera Austral no Facebook." },
  { country: "Uruguai", flag: "🇺🇾", emergency: "911", road: "Policía Caminera 1954", support: "Moto Club Uruguay presta apoio a viajantes." },
  { country: "Paraguai", flag: "🇵🇾", emergency: "911", road: "Patrulla Caminera 021 441-000", support: "Grupos de motociclistas em Assunção e Encarnación." },
  { country: "Bolívia", flag: "🇧🇴", emergency: "110 (polícia) · 118 (ambulância)", road: "ABC 800-10-3333", support: "Contatos de apoio em La Paz e Uyuni; sinal de celular escasso no Altiplano." },
  { country: "Peru", flag: "🇵🇪", emergency: "105 (polícia) · 116 (bombeiros)", road: "Central 110 (Provías)", support: "Clubes moteros em Lima, Cusco e Arequipa." },
  { country: "Colômbia", flag: "🇨🇴", emergency: "123", road: "#767 (Policía de Carreteras)", support: "Rede de moteros muito ativa; apoio rápido em rodovias principais." },
];

export const estradasLastReview = "Revisado em agosto de 2026";
