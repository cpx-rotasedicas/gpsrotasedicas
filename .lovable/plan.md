# Criar página dedicada para a Expedição Pan-Americana

## Objetivo
Dar à seção "Pan-Americana Brasil–Canadá de Motocicleta" um link HTTP próprio e estável para acesso externo: `https://gpsrotasedicas.com.br/expedicao`.

## O que será feito

1. **Criar rota `/expedicao`** (`src/routes/expedicao.tsx`)
   - Reaproveitar o conteúdo atual da seção `#expedicao` da homepage (título, resumo, 4 cards temáticos, bloco "Saiba mais" e botão de download do PDF).
   - Manter o mesmo visual: fundo parallax, cards com imagens de fundo e glassmorphism.
   - Adicionar metadados completos (`head`): title, description, og:title, og:description, og:url, og:type "article", canonical e JSON-LD do tipo `Article`.

2. **Atualizar `src/components/Header.tsx`**
   - Trocar o item de navegação "Expedição" de `/#expedicao` para `/expedicao`.
   - Remover a lógica especial de hash-link, tratando-o como rota normal do TanStack Router.

3. **Atualizar `src/routes/index.tsx`**
   - Substituir a seção completa `#expedicao` por um **teaser compacto** na homepage.
   - O teaser terá: título curto, um parágrafo de resumo e um botão "Conheça a expedição" que leva para `/expedicao`.
   - Manter a estética da seção (fundo parallax) para não quebrar o fluxo visual da página.

## Resultado esperado
- Link externo direto e compartilhável: `https://gpsrotasedicas.com.br/expedicao`.
- SEO correto com metadados próprios para a página.
- Homepage continua destacando a expedição, mas agora direciona para a página dedicada.
- Navegação do cabeçalho aponta para a nova rota.
