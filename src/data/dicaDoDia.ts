export interface DicaSection {
  heading: string;
  paragraphs?: string[];
  bullets?: { title?: string; text: string }[];
}

export interface Dica {
  slug: string;
  title: string;
  subtitle: string;
  date: string; // ISO
  excerpt: string;
  sections: DicaSection[];
}

export const dicaDoDia: Dica = {
  slug: "lentidao-navigator-vi",
  title: "Guia de Soluções para Lentidão no Garmin BMW Motorrad Navigator VI",
  subtitle:
    "Causas comuns e passo a passo para otimizar o desempenho do seu GPS ao calcular rotas.",
  date: "2026-07-14T00:00:00.000Z",
  excerpt:
    "É frustrante quando o Navigator VI fica lento ao calcular rotas. Veja as causas mais comuns — excesso de dados, software desatualizado, cartão SD, configurações agressivas — e como resolver cada uma delas.",
  sections: [
    {
      heading: "Causas comuns para a lentidão",
      bullets: [
        {
          title: "Excesso de dados",
          text: "Um grande número de rotas, trajetos, pontos de interesse (POIs) e registos de viagem armazenados no dispositivo pode sobrecarregar a memória e o processador.",
        },
        {
          title: "Software e mapas desatualizados",
          text: "Versões antigas do firmware ou dos mapas podem não ter as otimizações mais recentes, resultando em desempenho inferior.",
        },
        {
          title: "Problemas com o cartão SD",
          text: "Um cartão SD defeituoso, corrompido ou com capacidade excessiva pode causar lentidão ou erros.",
        },
        {
          title: "Configurações de recálculo",
          text: "Configurações agressivas de recálculo automático fazem o dispositivo demorar mais a processar quando se desvia da rota.",
        },
        {
          title: "Problemas de hardware",
          text: "Em alguns casos, a lentidão pode ser sintoma de um problema de hardware, como o conhecido 'ghosting' do ecrã no Navigator VI.",
        },
      ],
    },
    {
      heading: "1. Limpeza de dados do dispositivo",
      paragraphs: ["O excesso de dados é uma das causas mais frequentes. Recomenda-se:"],
      bullets: [
        {
          title: "Apagar rotas e trajetos não utilizados",
          text: "Conecte o Navigator VI ao computador e, num explorador de ficheiros, navegue até à pasta GPX do dispositivo. Apague o que não precisa. Se usa cartão SD, verifique também a pasta GPX no cartão.",
        },
        {
          title: "Limpar registos de viagem (Trip Logs)",
          text: "No dispositivo, aceda a Apps → Tracks e apague os registos antigos. Isso acelera a sincronização e liberta recursos.",
        },
        {
          title: "Remover POIs e add-ins",
          text: "Se tem muitos pontos de interesse personalizados ou extras instalados, remova os que não utiliza.",
        },
      ],
    },
    {
      heading: "2. Atualização de software e mapas",
      paragraphs: [
        "Manter o Navigator VI atualizado é crucial. Use o Garmin Express: conecte o dispositivo ao computador e verifique atualizações de firmware e mapas. Certifique-se de que a ligação USB é direta (não use hubs).",
      ],
    },
    {
      heading: "3. Verificar o cartão SD",
      bullets: [
        {
          title: "Remover e reinserir",
          text: "Retire o cartão SD e reinsira firmemente para garantir bom contacto.",
        },
        {
          title: "Testar sem cartão SD",
          text: "Se o problema persistir, tente o dispositivo sem o cartão. Se a lentidão sumir, o cartão pode estar danificado ou incompatível.",
        },
        {
          title: "Formatar ou trocar o cartão",
          text: "Faça backup e formate. Se necessário, use um cartão de marca reconhecida e com a capacidade recomendada pela Garmin.",
        },
      ],
    },
    {
      heading: "4. Ajustar as configurações de recálculo",
      bullets: [
        {
          title: "Desativar recálculo automático",
          text: "Em algumas situações, desativar o recálculo automático evita que o GPS demore muito a processar desvios. Verifique nas configurações de navegação.",
        },
        {
          title: "Desativar 'Popularity Routing'",
          text: "Vários utilizadores relataram melhorias ao desativar essa opção nas configurações de navegação.",
        },
      ],
    },
    {
      heading: "5. Master Reset (reposição de fábrica)",
      paragraphs: [
        "Um Master Reset resolve muitos problemas de desempenho — mas apaga todos os seus dados de utilizador (rotas, favoritos, configurações). Faça backup antes de prosseguir.",
      ],
      bullets: [
        {
          title: "Método 1 (Software)",
          text: "Definições → Dispositivo → Repor → Repor Definições (ou 'Apagar Dados e Repor Definições').",
        },
        {
          title: "Método 2 (Software)",
          text: "Definições → Menu de 3 Barras → Restaurar.",
        },
        {
          title: "Método 3 (Hardware)",
          text: "Com o dispositivo desligado, ligue-o e, assim que aparecer o ecrã de direitos de autor, mantenha premida a parte inferior direita do ecrã por 10 segundos.",
        },
        {
          title: "Método 4 (Hardware)",
          text: "Ver Mapa → Botão de Velocidade → mantenha premido o círculo de velocidade por 10 segundos → Limpar todos os dados do utilizador.",
        },
      ],
    },
    {
      heading: "6. Considerações finais e suporte técnico",
      paragraphs: [
        "Se, após todas as soluções, o Navigator VI continuar lento, pode ser um problema de hardware. O Navigator VI é conhecido por 'ghosting' e outros defeitos, e a Garmin tem oferecido substituições em alguns casos.",
        "Nessa situação, contacte o suporte técnico da Garmin ou o seu concessionário BMW Motorrad para assistência especializada ou considerar substituição do dispositivo.",
      ],
    },
  ],
};
