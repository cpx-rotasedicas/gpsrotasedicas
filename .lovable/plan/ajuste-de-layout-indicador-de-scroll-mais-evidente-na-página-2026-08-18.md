# Ajuste de layout: indicador de scroll mais evidente na página do mapa

## Contexto
Na página `/rotas/$slug/mapa`, usuários mobile não percebem que existe conteúdo abaixo do mapa (estatísticas, participantes etc.). A barra de scroll atual é muito discreta e o mapa ocupa quase toda a altura da tela, escondendo o restante da página.

## Objetivo
Tornar óbvio que há mais conteúdo abaixo da dobra, sem prejudicar a usabilidade do mapa.

## Passos

1. **Diagnóstico visual com Playwright**
   - Capturar screenshot mobile (393x577) da página do mapa no estado inicial.
   - Confirmar que o mapa cobre a viewport e o conteúdo inferior fica fora de vista.

2. **Redesenhar o `ScrollIndicator` para mobile**
   - Aumentar largura do trilho (ex.: 12–14 px) e do polegar.
   - Adicionar animação de pulso/brilho no polegar.
   - Incluir seta/ícone "descer" acima do badge percentual.
   - Garantir que fique acima de todos os elementos fixos (`z-[9999]` mantido).

3. **Ajustar o layout da página do mapa**
   - Reduzir a altura inicial do mapa em mobile (`h-[50vh]` em telas pequenas) para que a seção de estatísticas/participantes apareça parcialmente abaixo da dobra.
   - Adicionar um "teaser" fixo na parte inferior da viewport com ícone de scroll e texto "Deslize para ver mais" que desaparece após o primeiro scroll.

4. **Refinar estilos globais de scrollbar**
   - Manter a scrollbar nativa agressiva em desktop.
   - Em mobile, garantir que a scrollbar customizada não seja mascarada por `overflow: hidden` ou elementos fixed.

5. **Validação**
   - Capturar novamente screenshots mobile antes e após scroll.
   - Verificar que o teaser desaparece após interação e que o indicador lateral é visível.
   - Rodar build para garantir que não há regressões.

## Arquivos envolvidos
- `src/components/ScrollIndicator.tsx`
- `src/routes/rotas.$slug_.mapa.tsx`
- `src/styles.css`
