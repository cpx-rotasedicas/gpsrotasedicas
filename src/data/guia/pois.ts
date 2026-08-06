export type PoiCategory = "hotel" | "oficina" | "combustivel";

export type Poi = {
  id: string;
  name: string;
  category: PoiCategory;
  country: string;
  region: string;
  lat: number;
  lon: number;
  note: string;
};

export const poiCategories: { value: PoiCategory; label: string; description: string }[] = [
  {
    value: "hotel",
    label: "Hotéis biker-friendly",
    description: "Hospedagens com garagem fechada, espaço para lavar a moto e tolerância a bagagem molhada.",
  },
  {
    value: "oficina",
    label: "Oficinas de confiança",
    description: "Mecânicas e borracharias que atendem trail e big trail ao longo das rotas clássicas.",
  },
  {
    value: "combustivel",
    label: "Combustível crítico",
    description: "Últimos postos antes de trechos longos sem abastecimento. Encha o tanque e leve reserva.",
  },
];

export const pois: Poi[] = [
  // Hotéis
  { id: "h1", name: "Hostel Ruta 40 — El Chaltén", category: "hotel", country: "Argentina", region: "Patagônia", lat: -49.3315, lon: -72.8863, note: "Garagem fechada, secagem de roupa e cozinha compartilhada." },
  { id: "h2", name: "Posada del Viajero — El Calafate", category: "hotel", country: "Argentina", region: "Patagônia", lat: -50.3379, lon: -72.2648, note: "Pátio interno com portão, aceita chegada tarde da noite." },
  { id: "h3", name: "Hospedaje Motero — Bariloche", category: "hotel", country: "Argentina", region: "Andes Norte-Patagônia", lat: -41.1335, lon: -71.3103, note: "Ponto tradicional de encontro de motociclistas na Ruta de los Siete Lagos." },
  { id: "h4", name: "Refugio Carretera Austral — Coyhaique", category: "hotel", country: "Chile", region: "Carretera Austral", lat: -45.5712, lon: -72.0685, note: "Galpão para motos, ferramentas básicas emprestadas." },
  { id: "h5", name: "Casa do Motociclista — Uyuni", category: "hotel", country: "Bolívia", region: "Altiplano", lat: -20.4597, lon: -66.8256, note: "Garagem coberta e lavagem obrigatória após o salar (sal corrói)." },
  { id: "h6", name: "Hostal Biker — San Pedro de Atacama", category: "hotel", country: "Chile", region: "Atacama", lat: -22.9087, lon: -68.1997, note: "Pátio com sombra, compressor disponível para calibrar pneus." },
  { id: "h7", name: "Pousada do Viajante — Humaitá", category: "hotel", country: "Brasil", region: "BR-319", lat: -7.5063, lon: -63.0208, note: "Última parada estruturada antes do trecho do meio da BR-319." },
  { id: "h8", name: "Pousada Serra Catarinense — Urubici", category: "hotel", country: "Brasil", region: "Serra Catarinense", lat: -28.0153, lon: -49.5924, note: "Garagem aquecida, ideal no inverno com risco de geada." },

  // Oficinas
  { id: "o1", name: "Moto Service Ruta 40 — Perito Moreno", category: "oficina", country: "Argentina", region: "Ruta 40", lat: -46.5896, lon: -70.9282, note: "Pneus trail em estoque limitado; avise com antecedência." },
  { id: "o2", name: "Taller Andino — Mendoza", category: "oficina", country: "Argentina", region: "Cuyo", lat: -32.8895, lon: -68.8458, note: "Atende BMW GS e Honda Transalp, ótimo para revisão antes dos Andes." },
  { id: "o3", name: "Motos del Sur — Puerto Montt", category: "oficina", country: "Chile", region: "Carretera Austral", lat: -41.4693, lon: -72.9424, note: "Último ponto com boa oferta de peças antes da Austral." },
  { id: "o4", name: "Mecánica La Paz Moto", category: "oficina", country: "Bolívia", region: "Altiplano", lat: -16.5, lon: -68.15, note: "Ajuste de carburação e injeção para altitude acima de 4.000 m." },
  { id: "o5", name: "Servicio Moto Cusco", category: "oficina", country: "Peru", region: "Andes Peruanos", lat: -13.5319, lon: -71.9675, note: "Troca de corrente, relação e pastilhas; bom para pós-Altiplano." },
  { id: "o6", name: "Oficina Trans-Amazônica — Altamira", category: "oficina", country: "Brasil", region: "Transamazônica", lat: -3.2018, lon: -52.2091, note: "Solda e reparo de suporte de bagagem, comum após trechos de barro." },
  { id: "o7", name: "Borracharia 24h — Porto Velho", category: "oficina", country: "Brasil", region: "BR-319", lat: -8.7612, lon: -63.9004, note: "Reparo de pneu sem câmara e venda de kit de reparo." },

  // Combustível crítico
  { id: "c1", name: "Último posto antes do Paso Agua Negra", category: "combustivel", country: "Argentina", region: "Andes", lat: -30.2103, lon: -69.3382, note: "Após Las Flores são ~190 km sem abastecimento até Chile." },
  { id: "c2", name: "Bajo Caracoles — Ruta 40", category: "combustivel", country: "Argentina", region: "Ruta 40", lat: -47.4478, lon: -70.9438, note: "Posto histórico e frequentemente sem combustível. Leve 5 L de reserva." },
  { id: "c3", name: "Tres Lagos — Ruta 40", category: "combustivel", country: "Argentina", region: "Patagônia", lat: -49.5892, lon: -71.4531, note: "Cerca de 130 km até El Chaltén com vento forte que aumenta o consumo." },
  { id: "c4", name: "Villa O'Higgins — fim da Austral", category: "combustivel", country: "Chile", region: "Carretera Austral", lat: -48.4686, lon: -72.5606, note: "Combustível vendido em galão, horário restrito e estoque limitado." },
  { id: "c5", name: "Puerto Yungay — balsa", category: "combustivel", country: "Chile", region: "Carretera Austral", lat: -47.6167, lon: -72.9333, note: "Sem posto. Programe a balsa e o combustível desde Cochrane." },
  { id: "c6", name: "Uyuni — antes do Salar e das lagunas", category: "combustivel", country: "Bolívia", region: "Altiplano", lat: -20.4632, lon: -66.8253, note: "Rota das lagunas tem ~350 km sem posto. Reserva obrigatória." },
  { id: "c7", name: "Realidade — BR-319", category: "combustivel", country: "Brasil", region: "BR-319", lat: -6.7833, lon: -62.4167, note: "Trecho do meio: ~400 km sem estrutura confiável entre Realidade e Humaitá." },
  { id: "c8", name: "Ollagüe / Atacama alto", category: "combustivel", country: "Chile", region: "Atacama", lat: -21.2264, lon: -68.2542, note: "Altitude reduz autonomia; conte 20% a mais de consumo." },
];

export const poisLastReview = "Revisado em agosto de 2026";
