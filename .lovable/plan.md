# Plano: destacar o CTA "Ver mapa" nos cards de rota

## Objetivo
Tornar óbvio para o usuário que ele pode abrir o mapa interativo da rota a partir do card em `/rotas`.

## Estado atual
- O card de cada rota exibe uma fileira de botões pequenos ("Ver rota", "Ver mapa", "Baixar", "Comentar", "Compartilhar").
- O botão "Ver mapa" usa o mesmo tamanho, formato e peso visual dos demais, então passa despercebido.

## Proposta
Transformar "Ver mapa" em um bloco próprio, visualmente superior aos demais botões, sem remover as ações secundárias.

### Implementação
1. No card de rota (`src/routes/rotas.index.tsx`), mover o link "Ver mapa" para uma linha exclusiva acima da fileira de ações secundárias.
2. Renderizá-lo como um botão largo, com:
   - largura total do card (`w-full`);
   - ícone `MapIcon` maior;
   - texto "Ver mapa interativo";
   - fundo primário ou azul de destaque (`bg-primary` ou `bg-sky-600`) com texto branco;
   - borda sutil e leve sombra para elevação.
3. Manter o link `/rotas/$slug/mapa` e o `title` acessível.
4. Ajustar espaçamento para que o novo bloco fique bem integrado ao card (`mt-3` após os companheiros/avaliação).
5. Preservar os botões existentes ("Ver rota", "Baixar", "Comentar", "Compartilhar") na fileira abaixo, mantendo o mesmo comportamento.

## Critérios de aceitação
- O botão "Ver mapa" é o elemento de ação mais visível do card.
- O layout continua responsivo (mobile e desktop).
- Nenhuma funcionalidade existente é removida.

## Arquivos envolvidos
- `src/routes/rotas.index.tsx`
