# Centralizar vídeo de fundo no mobile

Objetivo: garantir que o vídeo de fundo da home fique visualmente centralizado na viewport mobile, sem cortes desiguais ou deslocamento para um dos lados.

## Diagnóstico

Atualmente `src/styles.css` posiciona o vídeo com:

```css
.section-reveal--media .section-reveal__media > video {
  position: fixed;
  inset: 0;
  height: 100vh;
  height: 100dvh;
  width: 100%;
  object-fit: cover;
}
```

No mobile a regra muda para `position: absolute; height: 100%;`. Com `object-fit: cover` o ponto focal padrão é o centro, mas, como o vídeo é landscape e a viewport mobile é portrait, o recorte pode parecer descentralizado dependendo do conteúdo do vídeo.

## O que será alterado

### `src/styles.css`

1. Adicionar `object-position: center center;` explicitamente ao vídeo/imagens de `.section-reveal__media`.
2. Na media query mobile (`max-width: 768px`) e em `prefers-reduced-motion: reduce`, substituir o posicionamento `inset: 0 + width/height: 100%` pela técnica de centralização absoluta:
   - `position: absolute;`
   - `top: 50%; left: 50%;`
   - `transform: translate(-50%, -50%);`
   - `min-width: 100%; min-height: 100%;`
   - `width: auto; height: auto;`
   - `object-fit: cover;`
   - `object-position: center center;`

Isso mantém o vídeo cobrindo todo o container e garante que ele fique centralizado realmente, independente da proporção da tela.

### `src/routes/index.tsx`

Nenhuma alteração necessária — o vídeo já está dentro de `.section-reveal__media`.

## Fora do escopo

- Não alterar o vídeo, poster ou gradientes.
- Não modificar o comportamento desktop (continua `position: fixed`).
- Não adicionar bibliotecas.
