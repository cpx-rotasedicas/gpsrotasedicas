# Mapa interativo da rota (Leaflet + OpenStreetMap)

Substituir a exibição atual do mapa (pôster estático gerado por MapLibre/canvas) por um mapa interativo georreferenciado, igual aos HTMLs de exemplo enviados (Folium/Leaflet).

## O que muda

### 1. Página do mapa: `/rotas/$slug/mapa`
- Lê o arquivo `.gpx` ou `.kml` já cadastrado da rota, direto no navegador.
- Extrai todos os pontos reais (`trkpt`, `rtept`, `wpt`, `coordinates`) com latitude, longitude, altitude e horário — sem reduzir nem recalcular por API de navegação.
- Desenha o traçado exatamente na sequência do arquivo, como Polyline com contorno branco por baixo (leitura melhor sobre o mapa).
- Marcadores de **Início** (verde) e **Fim** (vermelho) nos primeiro e último pontos reais.
- Enquadramento automático no traçado.

### 2. Camadas e controles (como no exemplo)
- Camada base padrão: OpenStreetMap (estilo urbano/ruas).
- Camada alternativa: OpenTopoMap (relevo/topografia).
- Controle de troca de camadas, zoom, tela cheia, escala e exibição das coordenadas do cursor.
- Camadas separadas e ligáveis/desligáveis para **Cidades** e **Atrações**, cada marcador na coordenada real (o texto é só etiqueta).

### 3. Dados da rota na página
- Distância total pela fórmula de Haversine somando todos os segmentos.
- Tempo pela diferença entre o primeiro e o último timestamp; quando não houver, mostrar "Tempo não disponível no GPX".
- Altitude mínima, máxima, ganho e perda a partir dos valores de elevação.
- Região, nível, veículo, autor, data e participantes da rota.
- Quantidade de pontos usados (ex.: "11.102 pontos do arquivo").

### 4. Como o usuário chega lá
- Botão/ícone "Ver mapa" no card de cada rota em `/rotas` e no bloco principal de `/rotas/$slug`.
- Página pública, com link compartilhável e metadados próprios (título/descrição da rota).
- Botão de compartilhar reaproveitando o compartilhamento de WhatsApp já existente.

### 5. Cidades e atrações
- Consulta ao Overpass (OpenStreetMap) com amostragem a cada ~10 km ao longo do traçado, buscando cidades e pontos turísticos até ~15 km da rota.
- Resultado agrupado em duas camadas com ícones distintos; se a consulta falhar ou demorar, o mapa continua funcionando sem elas.

## Detalhes técnicos

- Trocar MapLibre por **Leaflet** (`leaflet` + `react-leaflet`), que é a base do Folium — mesma renderização dos exemplos anexados.
- Leaflet só é carregado no navegador (import dinâmico dentro de `ClientOnly`), nunca no SSR.
- Tiles OSM e OpenTopoMap são gratuitos e sem chave de API; atribuição obrigatória no rodapé do mapa.
- Parser reaproveita `src/lib/gpx.ts` (já lê `<time>`, elevação mín./máx., ganho/perda e duração); nenhuma alteração de banco.
- Novos/alterados: `src/routes/rotas.$slug.mapa.tsx`, `src/components/route-map/RouteLeafletMap.tsx`, `src/components/route-map/RouteStats.tsx`, `src/lib/overpassPois.ts`; remoção do pôster MapLibre (`RoutePoster.tsx`) e da dependência `maplibre-gl`.
- Fluxo: GPX/KML → parser XML → lat/lon → GeoJSON/Polyline → Leaflet → OpenStreetMap → mapa interativo.

## Observação
O componente de pôster MapLibre em progresso (`RoutePoster.tsx`) está com erros de compilação e será removido na execução deste plano, o que resolve esses erros.
