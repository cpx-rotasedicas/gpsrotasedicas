# Redesign do Guia do Viajante com imagens de fundo temáticas

Objetivo: tornar a página `/guia` mais bela e atrativa adicionando imagens de fundo temáticas a cada bloco de conteúdo, mantendo a hierarquia e a legibilidade.

## O que muda visualmente

- A página ganha um **hero de entrada** com imagem de estrada/paisagem e overlay escuro, reforçando o tema de viagem.
- Os 4 cards do grid (Documentos, POIs, Checklists, Status das Estradas) passam a ter **imagens de fundo temáticas** com overlay escuro e texto claro.
- Cada card mantém seu ícone, título, descrição e link de acesso.
- O CTA final ganha destaque visual com fundo gradiente primário (já existente no design system).

## Imagens necessárias

Serão geradas 5 imagens e convertidas em assets do Lovable CDN:

1. `guia-hero.jpg` — estrada sinuosa em paisagem andina/americana ao entardecer.
2. `guia-documentos.jpg` — documentos de viagem (passaporte, carta verde, mapa) sobre mesa de aventura.
3. `guia-pois.jpg` — moto estacionada em ponto de apoio (hotel, posto, oficina) em cenário de viagem.
4. `guia-checklists.jpg` — equipamentos de moto/viagem organizados (capacete, ferramentas, mochila).
5. `guia-estradas.jpg` — estrada de montanha com neblina ou passo andino, clima de aventura.

Todas as imagens serão no formato 16:9 (horizontal), aproximadamente 1200x675 px, e convertidas para `.asset.json` via `lovable-assets`.

## Detalhes técnicos

### `src/routes/guia.index.tsx`

- Substituir o container atual por uma estrutura com hero e grid.
- Hero: imagem de fundo com overlay escuro, título e subtítulo centralizados, usando tokens de cor (`text-white`, `text-white/85`).
- Grid: manter 4 cards, mas cada card usa `bg-cover` com imagem temática e overlay `bg-gradient-to-t` escuro para legibilidade do texto.
- Cada card terá texto claro (`text-white`) e bordas sutis (`border-white/15`).
- CTA final: manter gradiente primário e botão secundário.
- Adicionar metadados OG para a página (`og:image` usando a imagem do hero).

### `src/styles.css`

- Não serão adicionadas novas cores fora do design system. As imagens usarão tokens existentes para texto e overlay.
- Caso necessário, adicionar uma classe utilitária local `.guia-card-overlay` via `@utility` para o gradiente escuro dos cards.

### Assets

- Gerar as imagens via `imagegen--generate_image`.
- Converter para CDN via `lovable-assets create` e criar os ponteiros `.asset.json`.
- Referenciar as imagens importando os `.asset.json` no componente.

## Fora do escopo

- Nenhuma mudança nos dados ou nas subpáginas (`/guia/documentos`, `/guia/pois`, etc.).
- Nenhuma alteração no menu, rodapé ou outras páginas.
- Não serão usadas animações complexas — apenas transições suaves de hover nos cards.
