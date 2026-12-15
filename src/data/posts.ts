import { Snowflake, Wrench, MapPlus, Settings2, Smartphone, Bike, Layers } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import ghostTouchImg from "@/assets/blog/ghost-touch-bmw-navigator.jpg";
import ghostTouchVideoPoster from "@/assets/blog/ghost-touch-video-poster.jpg";
import climaFrioImg from "@/assets/blog/clima-frio.jpg";
import manutencaoImg from "@/assets/blog/manutencao.jpg";
import mapasInstalarImg from "@/assets/blog/mapas-instalar.jpg";
import viagemLongaImg from "@/assets/blog/viagem-longa.jpg";
import mapasComparativoImg from "@/assets/blog/mapas-comparativo.jpg";
import motoViagemImg from "@/assets/blog/moto-viagem.jpg";
import gpsCarPlayImg from "@/assets/blog/gps-carplay-diagonal.jpg";

export type Post = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  imageAlt?: string;
  hideArticleImage?: boolean;
  video?: { id: string; title: string; description: string; poster: string };
  category: string;
  date: string;
  readingTime: string;
  /** HTML body (semantic, will render inside .prose) */
  body: string;
};

export const posts: Post[] = [
  {
    slug: "gps-x-carplay-na-moto",
    image: gpsCarPlayImg,
    title: "GPS ou tela com CarPlay e Android Auto na moto?",
    description:
      "Compare o GPS dedicado com uma tela para iPhone ou Android. Veja como navegar sem sinal e seguir um arquivo GPX.",
    icon: Smartphone,
    category: "Viagem",
    date: "15 de Dezembro, 2026",
    readingTime: "3 min",
    body: `
      <p>Uma coisa é pedir o caminho até um posto. Outra é seguir aquele traçado de terra que o grupo mandou. Os dois podem aparecer numa tela no guidão, mas a escolha depende do caminho que você precisa fazer e de quanto quer depender do celular.</p>
      <h2>GPS dedicado e tela conectada: qual é a diferença?</h2>
      <p>O <strong>GPS dedicado</strong>, como o Garmin zūmo, tem receptor e mapas no próprio aparelho. Com os mapas da região instalados, você navega mesmo com o celular desligado. Se a ideia é seguir um arquivo GPX, confira se o modelo importa e exibe o traçado do jeito que você quer.</p>
      <p>A <strong>tela conectada</strong> mostra os apps compatíveis do celular. Numa tela que aceita os dois sistemas, o iPhone usa <strong>CarPlay</strong> e o celular Android usa <strong>Android Auto</strong>. Antes de comprar, confirme se o modelo aceita o seu celular e se a conexão é por cabo ou sem fio. Se o celular descarregar ou perder a conexão com a tela, os apps deixam de aparecer nela. Só conte com navegação própria se o fabricante informar que a tela tem esse recurso.</p>
      <h2>Sem sinal, ainda dá para navegar?</h2>
      <p>Sim, se o app oferecer navegação offline e você baixar os mapas no celular antes de sair. O <strong>Google Maps</strong> permite baixar mapas no Android e no iPhone. No iPhone, o app <strong>Mapas</strong> também oferece mapas offline a partir do iOS 17, onde o recurso estiver disponível. Baixe a área do trajeto inteiro, incluindo possíveis desvios. No Google Maps, trânsito ao vivo e rotas alternativas não ficam disponíveis offline. Com a moto parada, desligue os dados móveis sem desconectar a tela e teste se o app inicia a navegação.</p>
      <h2>E para seguir uma rota GPX?</h2>
      <p>Se um amigo mandou um GPX para o passeio, <strong>mandar o app direto ao destino não reproduz o traçado</strong>. Ele pode sugerir outro caminho. No GPS dedicado, importe o arquivo se o modelo for compatível. Para usar a tela da moto, importe o GPX no celular em um app que aceite o arquivo e confira se ele mostra o percurso no CarPlay ou no Android Auto, conforme o seu celular. Abra o trajeto antes de sair e confira o sentido, as entradas de terra e o que acontece se você sair da linha. Alguns apps e aparelhos podem recalcular o caminho, em vez de manter o traçado original.</p>
      <h2>O que vale mais a pena em cada tipo de passeio?</h2>
      <ul>
      <li><strong>Cidade e estrada asfaltada:</strong> A tela com CarPlay ou Android Auto é prática se você quer usar um app compatível do seu celular para buscar destinos ou paradas.</li>
      <li><strong>Estrada de terra, região remota ou viagem de vários dias:</strong> se sua prioridade é seguir um traçado sem depender do telefone, prefira um GPS dedicado com mapas da região e suporte a GPX. A tela conectada também pode atender, desde que você teste o app, o traçado offline e a alimentação do celular antes de sair.</li>
      </ul>
      <h2>Antes de sair</h2>
      <p>Baixe os mapas, abra o GPX no aparelho que vai usar e confira a cobertura até o destino. Teste a leitura da tela ao sol, o toque com luvas e a alimentação. Salve os pontos de parada e tenha o roteiro em outro aparelho se estiver indo para um trecho isolado. Para mexer na tela ou mudar a rota, pare em segurança.</p>
      <p>Quer testar? Escolha um roteiro em <a href="/rotas">Rotas GPX</a> e confira como ele aparece no seu equipamento antes do passeio.</p>
      <p><strong>Para consultar:</strong> <a href="https://support.apple.com/pt-br/108415">Como configurar o CarPlay</a>, <a href="https://support.google.com/androidauto/answer/6348019?hl=pt-BR">Como configurar o Android Auto</a>, <a href="https://support.apple.com/pt-br/105084">Mapas offline no iPhone</a>, <a href="https://support.google.com/maps/answer/6291838?co=GENIE.Platform%3DiOS&amp;hl=pt-BR">Google Maps: mapas offline no iPhone</a>, <a href="https://support.google.com/maps/answer/6291838?co=GENIE.Platform%3DAndroid&amp;hl=pt-BR">Google Maps: mapas offline no Android</a>, <a href="https://docs.kurviger.com/app/android_auto">Kurviger: uso nas duas telas</a>, <a href="https://docs.kurviger.com/route_transfer/transfer_track_to_kurviger">Kurviger: importar e conferir um GPX</a>, <a href="https://www8.garmin.com/manuals/webhelp/GUID-7E13E879-D2C7-4B0C-9E63-CD693B2E7042/ES-XM/GUID-CACE2D6E-A614-4AB9-9924-35BAFDE21913.html">Garmin zūmo XT2: transferir arquivos GPX</a>.</p>
    `,
  },
  {
    slug: "ghost-touch-garmin",
    hideArticleImage: true,
    image: ghostTouchImg,
    imageAlt: "GPS BMW Motorrad Navigator V com a tela de mapa ligada.",
    video: {
      id: "5LafC1-fOSQ",
      title: "efeito fantasma nos GPS BMW Navigator",
      description: "Sobre os modelos BMW Navigator 5 e 6.",
      poster: ghostTouchVideoPoster,
    },
    title: "Ghost Touch no Garmin: por que encaminhar para a Garmin",
    description:
      "O famoso 'toque fantasma' é falha de hardware da tela LCD. Veja por que a troca deve ser feita pela Garmin oficial.",
    icon: Smartphone,
    category: "Problemas",
    date: "10 de Maio, 2026",
    readingTime: "5 min",
    body: `
      <p>O <strong>Ghost Touch</strong>, ou "toque fantasma", é um dos problemas mais frustrantes para quem usa GPS Garmin. O aparelho começa a registrar toques sozinho, navegando por menus, mudando rotas e até desligando funções sem qualquer interação do usuário.</p>

      <h2>Por que isso acontece</h2>
      <p>Na esmagadora maioria dos casos o problema está na <strong>tela LCD touch</strong>: o digitalizador capacitivo perde calibração, sofre infiltração de umidade ou tem trilhas internas comprometidas pelo uso prolongado, vibração da moto e exposição ao calor. Não é um problema de software — formatações, atualizações ou resets não corrigem em definitivo.</p>

      <h2>Por que não tentar trocar por conta própria</h2>
      <p>Existem telas compatíveis vendidas em marketplaces, mas <strong>não recomendamos</strong> a substituição caseira pelos seguintes motivos:</p>
      <ul>
        <li>A vedação original é perdida — o aparelho deixa de ser à prova d'água.</li>
        <li>O conector flat é extremamente delicado; um mau encaixe queima a placa principal.</li>
        <li>Peças paralelas frequentemente apresentam falhas de calibração ou cores incorretas.</li>
        <li>Você perde qualquer garantia residual do equipamento.</li>
      </ul>

      <h2>O caminho correto: encaminhe para nossa equipe</h2>
      <p>O procedimento recomendado é <strong>encaminhar o seu GPS para a nossa equipe</strong> para uma avaliação completa. Analisamos o aparelho, confirmamos a origem do defeito e, em seguida, verificamos junto à <strong>Garmin Internacional</strong> a possibilidade de troca da tela com peça original e a cobertura da garantia.</p>

      <p>Entre em contato conosco pelo <a href="https://wa.me/5531992636979" target="_blank" rel="noopener noreferrer">WhatsApp</a> e descreva os sintomas do seu aparelho (de preferência com vídeo curto do toque fantasma). Passaremos as instruções de envio e o prazo estimado para retorno. Em média, o processo completo — da avaliação à resposta da Garmin — gira em torno de 15 a 25 dias úteis, dependendo da disponibilidade da peça e do modelo.</p>

      <h2>Enquanto o aparelho está na assistência</h2>
      <p>Se a viagem está marcada e você não pode ficar sem navegação, use um app de celular como solução temporária — mas lembre-se que a robustez de um Garmin (à prova d'água, suporte a luvas, montagem firme na moto) dificilmente é igualada.</p>

      <p><strong>Resumo:</strong> Ghost Touch = troca de tela. Troca de tela = Garmin oficial. É o caminho mais seguro, mais barato no longo prazo e o único que preserva o seu equipamento.</p>
    `,
  },
  {
    slug: "gps-climas-frios",
    image: climaFrioImg,
    title: "Dicas para usar GPS em climas frios",
    description:
      "Patagônia, Andes, Serra Catarinense: prepare seu GPS para baixas temperaturas e evite surpresas no meio da viagem.",
    icon: Snowflake,
    category: "Viagem",
    date: "22 de Abril, 2026",
    readingTime: "6 min",
    body: `
      <p>Viagens a regiões como Patagônia, Cordilheira dos Andes ou Serra Catarinense colocam o GPS sob estresse térmico que ele raramente enfrenta no dia a dia urbano. A bateria, a tela e o sistema operacional reagem de forma diferente abaixo de 5 °C — e quem se prepara não passa apuros.</p>

      <h2>O que acontece com a bateria</h2>
      <p>Baterias de íon-lítio perdem capacidade efetiva em temperaturas baixas. Em 0 °C, um GPS que normalmente dura 4 horas pode entregar apenas 2. Em temperaturas negativas, o aparelho pode desligar sozinho mesmo marcando carga.</p>
      <p><strong>O que fazer:</strong> sempre rode com alimentação direta da moto/carro pelo suporte com fio. Nunca dependa só da bateria interna em viagens longas e frias.</p>

      <h2>Tela e tempo de resposta</h2>
      <p>Telas LCD ficam mais lentas no frio — o cristal líquido "engrossa" e o refresh fica perceptivelmente arrastado. Não é defeito. Evite tocar a tela com luvas grossas em movimento; espere parar para interagir.</p>

      <h2>Condensação: o inimigo silencioso</h2>
      <p>Ao sair de um ambiente frio (estrada) para um quente (quarto de hotel), forma-se condensação interna no aparelho. Repetidamente, isso corrói trilhas e gera Ghost Touch meses depois.</p>
      <ul>
        <li>Não leve o GPS direto para dentro do quarto aquecido — deixe-o aclimatar dentro da mochila por 20–30 minutos.</li>
        <li>Use um saco plástico com sílica gel para guardar à noite.</li>
        <li>Nunca seque com secador de cabelo se molhou na chuva.</li>
      </ul>

      <h2>Atualize ANTES de viajar</h2>
      <p>Em regiões remotas você não terá Wi-Fi para baixar mapas ou correções. Deixe o aparelho 100% atualizado antes de pegar a estrada, com mapas, alertas de radar e POIs (postos, hotéis) carregados.</p>

      <h2>Checklist rápido</h2>
      <ul>
        <li>Cabo de alimentação reserva</li>
        <li>Suporte com vedação extra (fita autofusão na parte de baixo)</li>
        <li>Pano de microfibra para tela</li>
        <li>Bateria externa USB de emergência</li>
      </ul>
    `,
  },
  {
    slug: "manutencao-preventiva-gps",
    image: manutencaoImg,
    title: "Manutenção preventiva do seu GPS Garmin",
    description:
      "Pequenos cuidados de rotina que aumentam em anos a vida útil do seu aparelho — limpeza, armazenamento e calibração.",
    icon: Wrench,
    category: "Cuidados",
    date: "15 de Março, 2026",
    readingTime: "5 min",
    body: `
      <p>GPS Garmin é robusto, mas não indestrutível. Pequenos hábitos semanais e mensais fazem o aparelho durar 8 a 10 anos em uso intenso — enquanto a falta deles costuma matar telas e baterias em 3 ou 4.</p>

      <h2>Limpeza semanal</h2>
      <p>Use sempre <strong>pano de microfibra seco</strong> ou levemente úmido em água pura. Nunca use álcool, removedores ou produtos com amônia: eles ressecam a camada oleofóbica da tela e aceleram o aparecimento de Ghost Touch.</p>
      <p>Para os botões físicos, um cotonete seco resolve a poeira acumulada. Evite jatos de ar comprimido direto no conector USB — empurram poeira para dentro.</p>

      <h2>Conectores e cabo</h2>
      <p>O ponto de falha mais comum é o cabo de alimentação. Inspecione mensalmente a parte que entra no suporte e o conector mini-USB. Cabos chineses genéricos podem queimar a porta — use sempre originais ou de marcas reconhecidas.</p>

      <h2>Bateria</h2>
      <p>Se o aparelho ficar guardado por longos períodos (entressafra de viagens, por exemplo), <strong>armazene com 50% de carga</strong>, nunca cheio nem totalmente vazio. Recarregue uma vez a cada 60 dias para evitar a descarga profunda que mata células de lítio.</p>

      <h2>Calibração da bússola e tela</h2>
      <p>A cada 6 meses, ou ao notar imprecisão, entre em <em>Configurações &gt; Sistema</em> e execute a calibração da bússola (movimento em 8). Em modelos com touch, a calibração da tela está no mesmo menu — leva 30 segundos.</p>

      <h2>Backup dos mapas</h2>
      <p>Antes de qualquer atualização grande, conecte o GPS no PC e copie a pasta <code>/Garmin/Maps/</code> para um HD externo. Se algo der errado no update, você restaura sem precisar comprar mapa novo.</p>

      <h2>Armazenamento</h2>
      <p>Não deixe o aparelho exposto ao sol dentro do carro/moto parados. Calor acima de 60 °C danifica a tela e estufa a bateria. Em casa, guarde em local seco, longe de umidade e variações bruscas de temperatura.</p>
    `,
  },
  {
    slug: "mapas-customizados-instalar",
    image: mapasInstalarImg,
    title: "Como instalar mapas customizados no Garmin",
    description:
      "Passo a passo seguro para instalar mapas .img de terceiros mantendo o original como backup.",
    icon: MapPlus,
    category: "Avançado",
    date: "02 de Março, 2026",
    readingTime: "7 min",
    body: `
      <p>Mapas customizados oferecem detalhes que os oficiais Garmin não trazem: estradas vicinais, trilhas, POIs regionais e alertas de radar mais frequentes. A instalação não é difícil, mas exige cuidado para não perder o mapa original.</p>

      <h2>Antes de começar</h2>
      <ul>
        <li>Cartão SD em FAT32, idealmente Classe 10, de 8 a 32 GB.</li>
        <li>Cabo USB do GPS e um computador.</li>
        <li>O arquivo <code>.img</code> do mapa que você adquiriu.</li>
        <li><strong>Backup obrigatório</strong> do mapa atual (veja abaixo).</li>
      </ul>

      <h2>Passo 1 — Backup do mapa original</h2>
      <p>Conecte o GPS ao PC. Ele aparece como dispositivo de armazenamento. Acesse <code>Garmin/Maps/</code> e copie todos os arquivos <code>.img</code> para uma pasta no seu computador. Esse é seu seguro: se algo falhar, basta colar de volta.</p>

      <h2>Passo 2 — Preparar o cartão SD</h2>
      <p>Formate o cartão em FAT32 (Windows: clique direito &gt; Formatar). No cartão, crie uma pasta chamada exatamente <code>Garmin</code>, e dentro dela uma pasta <code>Maps</code>.</p>

      <h2>Passo 3 — Copiar o mapa customizado</h2>
      <p>Cole o arquivo <code>.img</code> dentro de <code>Garmin/Maps/</code> no cartão SD. <strong>Importante:</strong> renomeie o arquivo para algo único, por exemplo <code>BRASIL_CUSTOM.img</code>. Dois arquivos com o mesmo nome interno fazem o Garmin ignorar ambos.</p>

      <h2>Passo 4 — Instalar e testar</h2>
      <p>Desconecte o GPS com segurança, insira o cartão SD no slot do aparelho e ligue. Vá em <em>Configurações &gt; Mapas &gt; Informações do Mapa</em>. O novo mapa deve aparecer na lista. Ative-o e desative o original (sem apagar) para testar a navegação.</p>

      <h2>Se algo der errado</h2>
      <p>Se o aparelho não reconhecer o cartão: reformate em FAT32 e verifique a estrutura de pastas exata. Se travar na inicialização: remova o cartão, ligue normalmente e refaça os passos.</p>

      <h2>Atualizações futuras</h2>
      <p>Atualizações oficiais Garmin não tocam no cartão SD — seu mapa customizado fica intacto. Mas vale verificar a lista de mapas ativos após cada update grande do firmware.</p>
    `,
  },
  {
    slug: "configuracoes-viagem-longa",
    image: viagemLongaImg,
    title: "Configurações recomendadas para viagens longas",
    description:
      "Ajustes de rota, alertas, brilho e voz que fazem diferença em viagens de moto, carro ou motorhome.",
    icon: Settings2,
    category: "Viagem",
    date: "18 de Fevereiro, 2026",
    readingTime: "6 min",
    body: `
      <p>O Garmin sai de fábrica configurado para uso urbano genérico. Para viagens longas, alguns ajustes simples evitam rotas absurdas, alertas em excesso e cansaço visual.</p>

      <h2>Cálculo de rota</h2>
      <p>Em <em>Configurações &gt; Navegação &gt; Modo de Cálculo</em>, escolha <strong>"Tempo mais rápido"</strong> para estradas, não "Distância mais curta" — esta última costuma jogar você em vicinais sem asfalto. Para moto, ative <strong>"Evitar rodovias"</strong> apenas se quiser viagem cênica.</p>

      <h2>Evitações</h2>
      <p>Marque para evitar: <strong>balsas</strong> (a menos que faça parte do roteiro), <strong>estradas de terra</strong> em carros baixos, e <strong>pedágios</strong> se quiser priorizar economia. Estradas com restrição (caminhão, peso) também são essenciais para motorhome.</p>

      <h2>Alertas</h2>
      <p>Mantenha ativos: radares, lombadas, escolas e curvas perigosas. Desative alertas de "proximidade de POI" para postos e restaurantes — eles viram poluição sonora em estradas movimentadas.</p>

      <h2>Tela e brilho</h2>
      <p>Ative o <strong>modo automático dia/noite</strong>. À noite, o brilho excessivo cansa a vista e atrapalha a visão da estrada. O modo escuro reduz reflexos no para-brisa.</p>

      <h2>Voz de navegação</h2>
      <p>Em voos longos com som ambiente alto (moto, vento), use voz <strong>masculina e grave</strong> — costuma cortar melhor o ruído. Ajuste o volume sempre com o motor ligado e capacete fechado para calibrar de verdade.</p>

      <h2>Reroteamento</h2>
      <p>Configure o reroteamento para <strong>"Automático"</strong> mas com sensibilidade baixa. Sensibilidade alta refaz a rota a cada desvio mínimo, o que confunde em cidades grandes.</p>

      <h2>Atualize antes de sair</h2>
      <p>Conecte ao Wi-Fi de casa, atualize firmware, mapas, radares e POIs. Em viagem, conexão é luxo.</p>
    `,
  },
  {
    slug: "mapas-originais-vs-customizados",
    image: mapasComparativoImg,
    title: "Mapas originais vs customizados: qual escolher?",
    description:
      "Vantagens, limitações e quando faz sentido pagar por cada tipo. Um guia honesto para decidir.",
    icon: Layers,
    category: "Avançado",
    date: "05 de Fevereiro, 2026",
    readingTime: "5 min",
    body: `
      <p>Quem usa Garmin há tempos sabe: existem dois mundos paralelos de mapas. O oficial Garmin e os customizados feitos por comunidades e revendedores. Qual escolher? Depende do uso.</p>

      <h2>Mapas oficiais Garmin</h2>
      <p><strong>Vantagens:</strong> suporte oficial, atualizações garantidas, integração perfeita com o firmware, garantia de funcionar em qualquer modelo da marca.</p>
      <p><strong>Desvantagens:</strong> preço mais alto, atualizações lentas (geralmente uma vez ao ano), menos detalhes em regiões fora dos grandes centros, poucos radares mapeados.</p>

      <h2>Mapas customizados</h2>
      <p><strong>Vantagens:</strong> muito mais detalhes regionais (estradas vicinais, trilhas), POIs frequentemente atualizados (postos com preço, hotéis, oficinas), alertas de radar mais agressivos, preço menor.</p>
      <p><strong>Desvantagens:</strong> instalação manual, podem ser bloqueados em atualizações de firmware, qualidade varia muito entre fornecedores, sem suporte oficial em caso de problema.</p>

      <h2>Quando escolher cada um</h2>
      <ul>
        <li><strong>Uso urbano e profissional</strong> (Uber, entregas, frotas): mapa oficial. Estabilidade vale mais que detalhe.</li>
        <li><strong>Viagens longas e roadtrip</strong>: mapa customizado de qualidade. Os detalhes regionais salvam em situações que o oficial não cobre.</li>
        <li><strong>Trilhas, off-road, aventura</strong>: customizado com camada topográfica.</li>
        <li><strong>Caminhão, motorhome</strong>: oficial com perfil de veículo configurado — restrições de peso/altura só funcionam corretamente em mapas oficiais.</li>
      </ul>

      <h2>Combinação que funciona</h2>
      <p>Muitos viajantes mantêm o mapa oficial na memória interna e um customizado em cartão SD. Alternam pelo menu conforme a situação. É o melhor dos dois mundos — desde que ambos estejam atualizados.</p>
    `,
  },
  {
    slug: "gps-moto-viagens-longas",
    image: motoViagemImg,
    title: "Cuidados ao usar GPS em viagens longas de moto",
    description:
      "Fixação, vibração, chuva, calor: o que diferencia o uso em moto e como proteger o aparelho.",
    icon: Bike,
    category: "Viagem",
    date: "20 de Janeiro, 2026",
    readingTime: "6 min",
    body: `
      <p>Moto é o ambiente mais agressivo para um GPS. Vibração constante, chuva, sol direto, calor do motor, vento — tudo conspira contra o aparelho. Modelos como o Zumo XT são feitos para isso, mas mesmo eles precisam de cuidados extras.</p>

      <h2>Suporte: o item mais crítico</h2>
      <p>Use sempre o <strong>suporte oficial Garmin</strong> com amortecedor anti-vibração. Suportes genéricos transmitem a vibração direto ao aparelho — em poucos meses, o conector USB interno descola da placa, defeito caro de consertar.</p>
      <p>Para motos de cilindrada alta (acima de 600 cc), considere adicionar uma <strong>borracha anti-vibração extra</strong> entre o suporte e o guidão. A frequência natural do motor pode ressoar com a câmera/lente da tela.</p>

      <h2>Alimentação</h2>
      <p>Conecte direto à bateria com cabo dedicado (não tomada acessório que liga só com chave) — assim o GPS continua carregando em paradas curtas. Use fusível de 2 A na linha.</p>

      <h2>Chuva</h2>
      <p>Garmin Zumo XT é IPX7 (resiste a imersão temporária), mas o conector de alimentação é o ponto fraco. Em viagens com chuva intensa:</p>
      <ul>
        <li>Aplique uma fina camada de graxa silicone no conector antes de partir.</li>
        <li>Cubra com capa de chuva específica se for ficar parado por horas debaixo d'água.</li>
        <li>Após o dia chuvoso, retire o cabo, deixe secar ao ar (nunca secador).</li>
      </ul>

      <h2>Sol e calor</h2>
      <p>Em paradas longas sob sol forte (verão, asfalto a 60 °C), <strong>retire o GPS do suporte</strong>. Guarde na bolsa do tanque. Calor extremo degrada a bateria permanentemente e desbota a tela.</p>

      <h2>Vento</h2>
      <p>Em estradas com vento lateral forte, verifique o aperto do suporte semanalmente. Aparelhos voam — e quem já viu um Zumo se desprender a 120 km/h não esquece.</p>

      <h2>Configurações específicas para moto</h2>
      <ul>
        <li>Modo "Moto" no perfil de veículo (evita túneis baixos e estradas com restrição).</li>
        <li>Botões maiores na interface (acessível com luva).</li>
        <li>Brilho máximo durante o dia (sol direto na tela).</li>
        <li>Som de alertas via Bluetooth no intercomunicador do capacete.</li>
      </ul>

      <h2>Manutenção pós-viagem</h2>
      <p>Voltou de roadtrip? Limpe o aparelho, retire o cartão SD, verifique conectores, e deixe carregando até 100% pelo menos uma vez antes de guardar.</p>
    `,
  },
];
