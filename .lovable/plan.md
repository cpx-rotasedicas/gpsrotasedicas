# Incluir camada de Satélite no mapa da rota

Adicionar uma terceira camada base "Satélite" ao controle de camadas do mapa interativo (`/rotas/$slug/mapa`), ao lado de "Ruas (OpenStreetMap)" e "Relevo (OpenTopoMap)".

## O que muda

### `src/components/route-map/RouteLeafletMap.tsx`
- Nova tile layer de satélite usando **Esri World Imagery** (`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}`) — gratuita, sem chave de API, com atribuição obrigatória (Esri, Maxar, Earthstar Geographics).
- Incluída no controle de camadas como opção base: **Satélite**, junto das existentes. As demais camadas (Rota, Cidades, Atrações) e overlays continuam funcionando sobre ela.
- Camada padrão continua sendo OpenStreetMap.

### Detalhes técnicos
- Apenas adição da `L.tileLayer` do Esri e da entrada no `L.control.layers`.
- Sem alteração de banco, rotas ou outros componentes.
- Atribuição do provedor incluída no rodapé do mapa, conforme exigido pelo Esri.
