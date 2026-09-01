# Seção "Não tomar mais multo por radar" na home

Criar um bloco promocional na página inicial, logo após o hero, para divulgar os novos POIs de radares com alerta de velocidade média. O bloco deve usar a imagem enviada como ilustração, mas recriar o texto em HTML para garantir responsividade, acessibilidade e SEO.

## Onde ficará

- Na home (`src/routes/index.tsx`), logo após a seção hero + highlights e antes (ou logo após) a seção "Guia do Viajante".
- Adicionar também um item **"Radares"** no menu principal do cabeçalho (`src/components/Header.tsx`), posicionado após "Mapas" ou junto a "Rotas GPX".

## Conteúdo da seção

- Título: "Não tome mais multa por radar" (ou variação alinhada ao pedido).
- Subtítulo/destaque: "Novidade: Velocidade Média".
- Benefícios em lista com ícones de check:
  - Mais informação
  - Mais segurança
  - Menos multas
  - Radares de todo o Brasil
- Destaque visual: imagem do motociclista + GPS mostrando os pontos VM (início e fim da medição).
- CTA principal: botão "Atualizar meu GPS" com link direto para WhatsApp (`https://wa.me/5531992636979`).
- Texto complementar: "Arquivo POI com radares de todo o Brasil".

## Design

- Layout responsivo: em desktop, imagem à direita e texto à esquerda; em mobile, empilhados (texto primeiro, imagem depois).
- Usar tokens existentes:
  - Fundo escuro com gradiente primário (`--gradient-primary`) ou card com borda (`border-border`, `bg-card`).
  - Destaque em laranja (`--accent`) para o título e badges.
  - Botão WhatsApp verde (`bg-green-600 hover:bg-green-700`), já usado em outro CTA da home.
- A imagem deve ter `loading="lazy"`, `alt` descritivo e borda arredondada.

## Assets

- Criar ponteiro de asset para a imagem enviada (`NovosPOIs_16x9_atualizada.png`) via `lovable-assets`, salvando em `src/assets/radares-hero.png.asset.json`.
- Importar o ponteiro no `index.tsx` e usá-lo como imagem da seção.

## Navegação

- Adicionar item `{ to: "/mapas", label: "Radares" }` no array `nav` de `Header.tsx`. Como ainda não existe uma página dedicada de radares, o link pode apontar para `/mapas` (onde o produto é apresentado) ou, se preferido, para o link do WhatsApp. A proposta padrão é `/mapas` com âncora para a seção futura.

## Critérios de aceitação

- [ ] Seção renderiza corretamente na home em desktop e mobile.
- [ ] Texto recriado em HTML, não como texto dentro da imagem.
- [ ] Imagem carrega via asset pointer e tem `alt` adequado.
- [ ] Botão WhatsApp funciona e abre conversa no número correto.
- [ ] Item "Radares" aparece no menu desktop e mobile.
- [ ] Nenhum token de cor novo é criado; reutiliza os existentes.
