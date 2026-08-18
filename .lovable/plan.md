# Ajuste no Rodapé

## Objetivo
Alterar o rodapé para ter fundo azul #013F94 e exibir a logo de forma grande e centralizada, no estilo do exemplo anexo (logo com ícone + texto integrado, destacada sobre fundo azul).

## Alterações propostas
1. **Fundo do rodapé**: trocar `bg-muted/40` por `bg-[#013F94]` no `<footer>` e remover/adaptar bordas para não criar linhas claras sobre o azul.
2. **Logo ampliada**: aumentar a logo para aproximadamente `h-40 w-40` (ou `max-w-xs` com altura automática), mantendo `object-contain` e centralizando-a dentro da coluna da marca.
3. **Contraste dos textos**: ajustar todos os textos, ícones e links do rodapé para tons claros (branco/cinza-claro) para garantir legibilidade sobre o fundo azul.
4. **Ícones sociais**: ajustar os botões de redes sociais para fundo transparente/borda clara e ícones claros, combinando com o novo fundo.
5. **Layout**: manter a estrutura de 4 colunas em desktop e empilhamento responsivo em mobile, mas com a logo como elemento principal e centralizado na primeira coluna.

## Validação
- Verificar preview em desktop e mobile para confirmar que a logo está grande, centralizada e legível.
- Confirmar que todos os textos e links possuem contraste adequado sobre o azul #013F94.
