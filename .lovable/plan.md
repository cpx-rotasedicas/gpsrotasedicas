# Efeito Reveal / Parallax Fixo na Home

Objetivo: as duas primeiras seções da home (Hero + Destaques) passam a compartilhar o mesmo vídeo de fundo, que fica parado enquanto o conteúdo desliza por cima — criando sensação de profundidade.

## O que muda visualmente

- O vídeo atual do hero deixa de ficar preso só ao hero: ele cobre o bloco contínuo formado pelo hero e pela faixa de destaques ("Mapas atualizados / Tutoriais práticos / Atualização de Firmware").
- Ao rolar, o vídeo permanece fixo no lugar e os textos/cards sobem sobre ele.
- Uma camada escura semitransparente cobre o vídeo para o texto continuar legível; os cards de destaque passam a ter texto claro sobre esse fundo.
- No mobile, o mesmo efeito é obtido de forma segura (sem travar a rolagem), e usuários com "reduzir movimento" ativado veem o fundo estático normal.

## Detalhes técnicos

### 1. Classe reutilizável em `src/styles.css`

Novo bloco de utilitários:

- `.section-reveal` — container `position: relative; isolation: isolate;` com o fundo em `::before` usando `background-attachment: fixed; background-size: cover; background-position: center;` (funciona para qualquer seção que use imagem via `--reveal-bg`).
- `.section-reveal::after` — overlay escuro (`linear-gradient` sobre `oklch(...)` com alpha), garantindo contraste.
- `.section-reveal > *` — `position: relative; z-index: 1`.
- Variante `.section-reveal--media` para o caso do vídeo: em vez de `background-image`, o fundo é um filho `.section-reveal__media` com `position: sticky; top: 0; height: 100vh` (ou `100dvh`), que mantém o vídeo parado enquanto o bloco rola.
- Mobile (`@media (max-width: 768px)` e `@supports not (background-attachment: fixed)`): troca `background-attachment: fixed` por `scroll` e aplica o fallback `sticky`, evitando o bug conhecido de iOS/Android.
- `@media (prefers-reduced-motion: reduce)`: fundo estático.

Nenhuma biblioteca nova — só CSS.

### 2. `src/routes/index.tsx`

- Envolver as duas primeiras seções (HERO e HIGHLIGHTS) em um único `<div class="section-reveal section-reveal--media">`.
- Mover o `<video>` atual (com `poster`, `autoPlay muted loop playsInline`) para dentro de `.section-reveal__media`, junto com o overlay `--gradient-hero`.
- Hero e Highlights viram filhos transparentes desse wrapper; a faixa de destaques perde `bg-secondary/30` e passa a usar texto/ícones claros com fundo translúcido (`bg-white/10`, `backdrop-blur`), mantendo tokens do design system.

### 3. Exemplo prático (aplicável a outras seções)

```text
<section class="section-reveal" style="--reveal-bg: url(...)">
   ...conteúdo que desliza por cima...
</section>
```

Documentado como comentário curto no CSS para reuso em Mapas, Rotas etc.

## Fora do escopo

- Nenhuma mudança em dados, backend ou nas demais páginas.
