export type DocSection = {
  id: string;
  title: string;
  intro: string;
  items: { title: string; text: string; link?: { label: string; url: string } }[];
};

export const docSections: DocSection[] = [
  {
    id: "seguros",
    title: "Seguros obrigatórios",
    intro:
      "Sem o seguro correto você é barrado na aduana ou multado em blitz. Contrate antes de sair do Brasil sempre que possível.",
    items: [
      {
        title: "Carta Verde (Mercosul)",
        text: "Seguro de responsabilidade civil obrigatório na Argentina, Uruguai, Paraguai e reconhecido no Chile e na Bolívia. Cobre danos a terceiros (pessoas e bens) causados pelo seu veículo. É emitida por seguradoras brasileiras autorizadas, costuma sair entre R$ 150 e R$ 400 para moto, com validade de 15, 30, 90 dias ou 1 ano. Leve a via impressa: muitos postos de fronteira não aceitam o PDF no celular.",
        link: { label: "Seguradoras autorizadas (Susep)", url: "https://www.gov.br/susep/" },
      },
      {
        title: "SOAT (Peru, Colômbia, Equador e Bolívia)",
        text: "O Seguro Obligatorio de Accidentes de Tránsito cobre lesões corporais e é exigido nesses países — a Carta Verde não substitui. Compra-se na própria fronteira ou na primeira cidade grande, em agências e casas de câmbio autorizadas. Valores típicos para moto: US$ 15 a US$ 40 por mês. Guarde o comprovante junto com os documentos da moto, é o item mais cobrado em blitz.",
      },
      {
        title: "Seguro-viagem para o condutor",
        text: "Não é obrigatório em terra, mas atendimento médico particular no Chile e na Argentina é caro e alguns hospitais exigem garantia antes do atendimento. Escolha apólices que não excluam motocicleta como veículo do segurado — muitas excluem por padrão.",
      },
    ],
  },
  {
    id: "identificacao",
    title: "Identificação do condutor",
    intro: "Documento vencido ou ilegível é o motivo mais comum de recusa na fronteira.",
    items: [
      {
        title: "RG com menos de 10 anos",
        text: "Nos países do Mercosul o RG brasileiro é aceito no lugar do passaporte, desde que a emissão tenha menos de 10 anos e a foto permita identificação. RG antigo, plastificado, rasgado ou desbotado costuma ser recusado. A nova CIN (Carteira de Identidade Nacional) também é aceita.",
      },
      {
        title: "Quando levar passaporte",
        text: "Obrigatório fora do Mercosul e altamente recomendável em qualquer viagem longa: serve de segunda identificação, facilita câmbio, hospedagem, compra de SOAT e é indispensável se você precisar voar de volta em uma emergência. Validade mínima recomendada: 6 meses.",
      },
      {
        title: "CNH e Permissão Internacional (PID)",
        text: "A CNH brasileira dentro da validade e com categoria A é aceita no Mercosul. A PID, emitida pelo Detran do seu estado, é a tradução oficial e evita discussão em blitz no Peru, Colômbia e Chile. Custa em torno de R$ 250 e vale 1 ano — leve sempre junto da CNH original, ela não substitui.",
      },
      {
        title: "Menores e acompanhantes",
        text: "Passageiro menor de 18 anos viajando sem os dois pais precisa de autorização de viagem com firma reconhecida e, em vários países, apostilada.",
      },
    ],
  },
  {
    id: "aduana",
    title: "Aduana e entrada temporária da moto",
    intro:
      "A moto entra no país sob um regime temporário vinculado ao condutor. O prazo do veículo pode ser diferente do prazo da sua permanência.",
    items: [
      {
        title: "Documento do veículo",
        text: "CRLV dentro da validade e, preferencialmente, no seu nome. Se a moto for financiada, alugada ou de terceiro, é necessária autorização do proprietário (ou do banco) com firma reconhecida e tradução — sem isso a entrada temporária pode ser negada.",
      },
      {
        title: "TIP / DUA — o papel da moto",
        text: "Na aduana você recebe um documento de importação temporária (TIP, DUA ou Permiso de Internación). Ele registra chassi, placa e prazo. Guarde-o como se fosse dinheiro: perder o documento gera multa e burocracia pesada para sair do país. Fotografe e salve no celular e na nuvem.",
      },
      {
        title: "Prazos e saída",
        text: "Os prazos variam de 30 a 90 dias e a moto precisa sair do país dentro do prazo, mesmo que você fique. Sair sem dar baixa no documento gera pendência que aparece na próxima entrada. Extensões são pedidas nas aduanas internas antes do vencimento.",
      },
      {
        title: "Itens proibidos e revista",
        text: "Alimentos frescos, carnes, laticínios, frutas, sementes e mel são apreendidos em Chile e Argentina, com multa alta no Chile mesmo em caso de esquecimento. Declare tudo. Drones e equipamentos eletrônicos de valor devem ser declarados na saída do Brasil.",
      },
      {
        title: "Fluxo típico da fronteira",
        text: "1) Migração de saída do país de origem; 2) Aduana de saída, dando baixa no documento do veículo; 3) Migração de entrada; 4) Aduana de entrada, emitindo o novo documento do veículo; 5) Conferência do seguro. Leve cópias impressas de tudo, chegue cedo e evite fins de semana e feriados.",
      },
    ],
  },
];

export type CountryRule = {
  country: string;
  flag: string;
  id: string;
  insurance: string;
  vehicle: string;
  note: string;
};

export const countryRules: CountryRule[] = [
  {
    country: "Argentina",
    flag: "🇦🇷",
    id: "RG (< 10 anos) ou passaporte",
    insurance: "Carta Verde obrigatória",
    vehicle: "CRLV + TIP na aduana",
    note: "Fiscalização frequente da Carta Verde na Ruta 40 e nos acessos aos passos andinos.",
  },
  {
    country: "Uruguai",
    flag: "🇺🇾",
    id: "RG (< 10 anos) ou passaporte",
    insurance: "Carta Verde obrigatória",
    vehicle: "CRLV + registro na aduana",
    note: "Farol baixo aceso 24h e colete refletivo são exigidos em rodovia.",
  },
  {
    country: "Paraguai",
    flag: "🇵🇾",
    id: "RG (< 10 anos) ou passaporte",
    insurance: "Carta Verde obrigatória",
    vehicle: "CRLV + despacho aduaneiro",
    note: "Em Ciudad del Este é comum turista não registrar entrada; registre para não ter problema na saída.",
  },
  {
    country: "Chile",
    flag: "🇨🇱",
    id: "RG (< 10 anos) ou passaporte",
    insurance: "Carta Verde aceita; SOAP local recomendado",
    vehicle: "Permiso de Internación Temporal",
    note: "Controle sanitário rigoroso: nada de alimentos, multas a partir de US$ 200.",
  },
  {
    country: "Bolívia",
    flag: "🇧🇴",
    id: "Passaporte recomendável",
    insurance: "SOAT boliviano",
    vehicle: "CRLV + autorização se a moto não for sua",
    note: "Bloqueios sociais nas estradas são comuns; confirme a situação antes de seguir.",
  },
  {
    country: "Peru",
    flag: "🇵🇪",
    id: "Passaporte recomendável",
    insurance: "SOAT obrigatório",
    vehicle: "TIP emitido pela SUNAT",
    note: "SOAT é o item mais cobrado em blitz; compre logo na fronteira.",
  },
  {
    country: "Colômbia",
    flag: "🇨🇴",
    id: "Passaporte obrigatório",
    insurance: "SOAT obrigatório",
    vehicle: "Importación Temporal (DIAN)",
    note: "Capacete com a placa da moto pode ser exigido em algumas cidades.",
  },
];

export const docsLastReview = "Revisado em agosto de 2026";
