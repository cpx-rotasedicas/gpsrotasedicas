# Guia do Viajante — documentação, POIs, checklists e status das rotas

Nova área de conteúdo para o viajante de moto na América do Sul, integrada ao visual atual do site (mesmos tokens de cor, cards, badges e tipografia).

## Nova navegação

Um item no menu do cabeçalho e no rodapé: **Guia do Viajante**, com uma página-índice e quatro sub-páginas.

```text
/guia                 índice com os 4 blocos + destaques
/guia/documentos      Documentação e burocracia
/guia/pois            POIs curados (download)
/guia/checklists      Checklists de preparação
/guia/estradas        Status de estradas, passos e clima
```

## A. Documentos e burocracia (/guia/documentos)

- Seguros obrigatórios: Carta Verde (Mercosul) e SOAT (Peru/Colômbia) — o que é, onde contratar, validade, valores aproximados.
- Identificação: RG com menos de 10 anos, quando o passaporte é recomendável, PID (permissão internacional).
- Aduana: entrada temporária do veículo (TIP/DUA), documentos do proprietário, moto de terceiro, saída e devolução.
- Tabela país a país (Argentina, Uruguai, Paraguai, Chile, Bolívia, Peru, Colômbia) com o que exigem.
- Aviso de que as regras mudam e link para as fontes oficiais.

## B. POIs curados (/guia/pois)

Três coleções: hotéis biker-friendly, oficinas de confiança e pontos críticos de combustível (trechos longos sem posto na Patagônia, Atacama, Ruta 40, Carretera Austral).

- Lista filtrável por categoria/país, com nome, coordenadas, observação e link no mapa.
- Botões de download por coleção e do pacote completo, nos formatos **GPX (waypoints)** e **CSV (Garmin POI Loader)** — gerados no navegador a partir dos pontos curados, sem custo de servidor.
- Instruções curtas de como carregar no Garmin.

## C. Checklists (/guia/checklists)

- Abas On-road / Off-road, com blocos: ferramentas, proteção e camadas por clima, primeiros socorros, documentos e eletrônicos.
- Itens marcáveis na tela (estado salvo no próprio navegador) com barra de progresso.
- Botão **Baixar checklist** em PDF simples gerado no navegador (impressão formatada) e em texto.

## D. Status das rotas (/guia/estradas)

- Cards de passos fronteiriços andinos (Los Libertadores, Agua Negra, Jama, Sico, San Francisco, Pehuenche) com altitude, período usual de fechamento e link oficial de status ao vivo.
- Cards de trechos brasileiros críticos (BR-319, Transamazônica, Estrada do Colono etc.) com condição típica por época do ano.
- Cada card tem data da última revisão do conteúdo e link para a fonte oficial — deixando claro que o status em tempo real é conferido no link.

## Novas funcionalidades

1. **Filtro de rotas por nível** em `/rotas`: o campo de dificuldade passa a ser uma seleção padronizada (Iniciante, Intermediário, Hard, Extremo) no envio, com chips de filtro na listagem e badge colorido no card. Rotas já cadastradas com texto livre são mapeadas para a categoria mais próxima na exibição.
2. **Tutorial Garmin Explore**: novo tutorial em Dicas & Tutoriais ensinando a sincronizar rotas do site pelo celular, sem cabo, com passo a passo e capturas descritas.
3. **Diretório de SOS / Apoio**: bloco em `/guia/estradas` com contatos de emergência por país, grupos de apoio a motociclistas em regiões remotas e telefones úteis.

## Detalhes técnicos

- Conteúdo em arquivos de dados tipados (`src/data/guia/*.ts`) — fácil de editar depois e sem chamadas de IA.
- Rotas em `src/routes/guia.index.tsx`, `guia.documentos.tsx`, `guia.pois.tsx`, `guia.checklists.tsx`, `guia.estradas.tsx`, cada uma com `head()` próprio (título, descrição, og) e as novas URLs adicionadas ao `sitemap.xml`.
- Geração de GPX/CSV reaproveitando helpers existentes em `src/lib/gpx.ts`, com um novo `src/lib/poiExport.ts`.
- Componentes reutilizados: Card, Badge, Tabs, Accordion, Button do design system atual; nenhum token de cor novo além do que já existe.
- Filtro de dificuldade: coluna `difficulty` já existe na tabela de rotas, então a mudança é só de interface (opções padronizadas + filtro), sem migração de banco.
