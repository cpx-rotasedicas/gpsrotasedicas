# Participantes em destaque, mapa da rota e ajustes de edição

Entrega em duas etapas. Esta etapa cobre os itens de uso imediato mais o gerador de mapa em versão funcional; presets avançados, POIs e PDF ficam para a etapa 2.

## Etapa 1 (agora)

### 1. Participantes em destaque nas rotas
- Nos cards da listagem `/rotas`, mostrar uma linha "Com: Nome, Nome…" quando a rota tiver participantes marcados (hoje só aparece na página da rota).
- Na página da rota, destacar o bloco de participantes com chips maiores e ícone.
- Incluir os participantes no arquivo baixado: ao exportar GPX/KML, gravar os nomes na tag de descrição do arquivo (`<desc>` no GPX, `<description>` no KML), junto com título, região e distância — assim quem baixa vê quem estava no passeio.

### 2. Substituir o arquivo na edição da rota
- No diálogo "Editar rota", novo campo de upload opcional "Substituir arquivo GPX/KML".
- Ao escolher um arquivo: valida, recalcula distância e altimetria, envia para o armazenamento, atualiza o caminho na rota e remove o arquivo antigo.

### 3. Mapa da rota em página própria
- Nova página `/rotas/$slug/mapa`, aberta por um botão "Ver mapa" na página da rota e no card da listagem.
- Lê o arquivo GPX/KML já enviado, converte o track para GeoJSON e desenha:
  - traçado real do arquivo (sem recalcular por estradas), 4px, verde `#188A36` com contorno claro;
  - marcadores "Início" (verde) e "Fim" (vermelho);
  - enquadramento automático no traçado.
- Painel de estatísticas abaixo do mapa, no estilo pôster da referência: distância (Haversine), tempo do percurso (ou "Tempo não disponível no GPX"), altitude mínima/máxima, ganho e perda, região, nível, veículo e participantes.
- Controles simples: espessura da linha, cor (preto, verde, azul, vermelho, laranja) e alternar relevo/rótulos.
- Exportar PNG (1920px e 3000px) somente com mapa + título + cards, sem elementos de interface.
- Botão de compartilhar que reaproveita o compartilhamento atual do WhatsApp usando a imagem gerada do mapa.
- Página pública e compartilhável por link, com metadados próprios.

### 4. Enquadrar layout no mobile
- Revisar `/`, `/rotas`, `/rotas/$slug`, `/comunidade` e `/guia` para eliminar estouro horizontal: containers com `min-w-0`, títulos com `truncate`, ícones com `shrink-0` e grids que viram coluna única.

## Etapa 2 (depois da sua validação)
- Cidades e atrações via Overpass (amostragem a cada 5–10 km, hierarquia de rótulos, ícones por categoria).
- Presets Route Illustration / Travel Map / Terrain Map / Mix Premium.
- Gráfico de perfil de elevação e exportação em JPG/PDF 4000px.

## Detalhes técnicos
- Mapa com MapLibre GL JS e tiles gratuitos (OpenFreeMap/OSM), sem chave de API.
- MapLibre é carregado apenas no navegador (import dinâmico dentro de `ClientOnly`), nunca no servidor.
- Parser reaproveita `src/lib/gpx.ts`, estendido para ler `<time>` e devolver altitude mín./máx. e perda acumulada.
- Exportação de imagem via canvas do MapLibre (`preserveDrawingBuffer`) composto com o painel de estatísticas.
- Novos arquivos: `src/routes/rotas.$slug.mapa.tsx`, `src/components/route-map/*` (RouteMap, RouteStats, MapControls, ExportPanel), `src/lib/gpxStats.ts`.
- Sem mudança de banco de dados nesta etapa.
