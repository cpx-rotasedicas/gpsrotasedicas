# Ajuste do rodapé: logo ampliada sem texto ao lado

## Objetivo
No componente de rodapé (`Footer`), manter apenas a logo ampliada na coluna da marca, removendo o título e o subtítulo que aparecem ao lado dela.

## Alterações propostas

1. **Editar `src/components/Footer.tsx`**
   - Remover o bloco `<div>` que contém o título "GPS Rotas Dicas Atualizações" e o subtítulo "Mapas, dicas e suporte para o seu GPS".
   - Aumentar o tamanho da imagem da logo (de `h-12 w-12` para um tamanho proporcionalmente maior, por exemplo `h-24 w-24` ou `h-32 w-32`).
   - Manter o parágrafo descritivo abaixo da logo inalterado, a menos que o usuário deseje removê-lo também.
   - Garantir que o layout continue responsivo e alinhado.

## Resultado esperado
A coluna da marca no rodapé passa a exibir somente a logo ampliada, sem o texto lateral.
