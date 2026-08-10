# Estender efeito parallax até a segunda seção (Guia do Viajante)

Objetivo: o vídeo de fundo fixo que atualmente cobre apenas Hero + Highlights deve continuar por baixo do Guia do Viajante, criando uma única faixa contínua de reveal/parallax nas duas primeiras seções de conteúdo.

## O que muda visualmente

- O vídeo do hero e o overlay escuro passam a cobrir Hero, Highlights e Guia do Viajante.
- O Guia do Viajante perde o fundo gradiente primário próprio (`bg-[image:var(--gradient-primary)]`).
- Os cards glassmorphism e o botão "Acessar o Guia" permanecem, mas agora flutuam sobre o vídeo parallax.
- Uma borda/divisor sutil separa o Highlights do Guia do Viajante, mantendo a leitura clara.

## Detalhes técnicos

### `src/routes/index.tsx`

1. Mover toda a seção "Guia do Viajante" para dentro do `<div class="section-reveal section-reveal--media">`, posicionando-a como terceira filha, após a seção Highlights.
2. Remover `bg-[image:var(--gradient-primary)]` do wrapper da seção Guia do Viajante.
3. Ajustar as cores internas para garantir legibilidade sobre o vídeo (tipografia branca/clara, cards translúcidos já existentes).
4. Adicionar borda superior `border-t border-white/15` (ou similar) no Guia do Viajante para suavizar a transição do Highlights.
5. Garantir que o overlay do vídeo (`bg-[image:var(--gradient-hero)]` + `bg-black/20`) cubra todo o bloco estendido.

### `src/styles.css`

- Não são necessárias novas classes; a `.section-reveal--media` já expande para cobrir todos os filhos.
- Verificar se a media query mobile e `prefers-reduced-motion` continuam respeitando o fallback para dispositivos que não suportam parallax fixo.

## Fora do escopo

- Nenhuma mudança nos dados, backend ou em outras páginas.
- Nenhuma alteração no texto/conteúdo do Guia do Viajante.
