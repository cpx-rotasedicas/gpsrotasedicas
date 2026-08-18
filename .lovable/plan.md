# Tornar a barra de rolagem sempre visível no mobile

## Diagnóstico confirmado

Na captura mobile, apenas o badge “0%” aparece. A barra colorida começa com altura `0%`, portanto desaparece no topo da página; além disso, o trilho está encostado na borda direita e usa uma cor discreta. No componente atual, a largura mobile também é menor que a largura aplicada em telas maiores.

## Ajustes

1. **Transformar o indicador em uma barra lateral independente da scrollbar nativa**
   - Afastar o trilho alguns pixels da borda direita para evitar recorte pelo navegador.
   - Usar largura maior no mobile, contraste forte e contorno/sombra visíveis sobre mapa e fundo branco.
   - Manter o indicador acima do mapa e dos controles fixos.

2. **Exibir um polegar visível desde 0%**
   - Trocar a barra de altura progressiva por um polegar com altura mínima fixa.
   - Posicionar o polegar verticalmente conforme o progresso, permitindo vê-lo no topo, durante a rolagem e no final.
   - Usar as cores semânticas azul e laranja já existentes no projeto.

3. **Simplificar a leitura visual**
   - Integrar o percentual ao polegar/indicador lateral para que barra e valor pareçam um único controle.
   - Preservar a seta animada de descida enquanto ainda houver conteúdo abaixo.
   - Respeitar a preferência de redução de movimento.

4. **Validar no viewport atual (393 × 577)**
   - Conferir a barra no topo em 0%, no meio e no final da página.
   - Garantir que ela não fique escondida pelo mapa, pelos controles de camadas ou pelo teaser “Deslize para ver mais”.
   - Confirmar que o conteúdo continua rolável e sem sobreposição incoerente.

## Arquivos envolvidos

- `src/components/ScrollIndicator.tsx`
- `src/styles.css` somente se for necessária uma animação específica com suporte a movimento reduzido
