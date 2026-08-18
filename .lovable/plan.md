# Rodapé: nova logo, alinhamento ao topo e layout compacto

## Objetivo
Trocar a logo do rodapé pela nova imagem enviada (fundo azul integrado), alinhar tudo pelo topo, remover o texto descritivo e reduzir os espaços em branco.

## Alterações

1. **Nova logo como asset**
   - Publicar `ChatGPT_Image_18_de_ago._de_2026_17_11_00.png` como asset de CDN (`src/assets/logo-rodape.png.asset.json`) e usá-la no rodapé.

2. **`src/components/Footer.tsx`**
   - Remover o badge branco arredondado ao redor da logo — a nova imagem já tem o fundo azul da marca, então ela aparece integrada ao rodapé.
   - Remover o parágrafo descritivo abaixo da logo.
   - Alinhar as 4 colunas pelo topo (`items-start`), com a logo colada no topo da primeira coluna.
   - Compactar espaçamentos: reduzir o padding vertical do rodapé, os gaps do grid e a margem da barra inferior de copyright.
   - Ajustar o tamanho da logo para ocupar bem a coluna sem sobrar espaço em branco (largura fluida com altura automática).
   - Manter os links de navegação, redes sociais e a barra inferior como estão hoje, apenas mais compactos.

## Resultado
Rodapé mais enxuto, com a nova logo integrada ao fundo azul no topo da primeira coluna e sem texto extra nem espaços vazios.
