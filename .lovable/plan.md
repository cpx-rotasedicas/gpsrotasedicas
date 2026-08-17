# Plano: Reordenar compartilhamento WhatsApp — foto primeiro, dados depois

## Objetivo
Quando o usuário compartilhar uma rota pelo WhatsApp, a pré-visualização/mensagem deve apresentar primeiro a foto da rota e, em seguida, os dados do roteiro (título, região, distância, elevação, dificuldade, avaliação, link).

## Escopo
- Ajustar o cartão de compartilhamento gerado em Canvas nas páginas de rotas.
- Garantir consistência entre o compartilhamento da listagem (`/rotas`) e da página de detalhe (`/rotas/$slug`).
- Manter o fallback de texto para WhatsApp Web quando o Web Share API com arquivo não for suportado.

## Implementação

1. **Refatorar `buildShareImage` em `src/routes/rotas.index.tsx` e `src/routes/rotas.$slug.tsx`**
   - Layout do cartão 1200x1200 (formato quadrado, ideal para preview do WhatsApp):
     - **Topo:** foto da rota ocupando ~60-65% da altura, com leve gradiente escuro na base para legibilidade.
     - **Sobre a foto (base):** título da rota e região em destaque.
     - **Painel inferior branco:** dados da rota (distância, elevação, dificuldade, avaliação) em cards/linhas.
     - **Rodapé:** logo `gpsrotas_dicas_logo_v3.png` e URL do site.
   - Manter a logo responsiva no topo ou rodapé conforme já existente, mas agora abaixo da foto.

2. **Ajustar a mensagem de texto (fallback e legenda Web Share)**
   - Se o cartão já contiver os dados visuais, reduzir a legenda para:
     - Título
     - Link curto para a rota
     - Chamada para ação
   - No fallback `https://wa.me/?text=`, manter os dados em texto simples, mas iniciar com a referência à foto (ex.: "🖼️ Veja a foto da rota acima") quando houver imagem.

3. **Validação**
   - Testar o compartilhamento de uma rota com foto na página `/rotas`.
   - Testar o compartilhamento na página de detalhe `/rotas/$slug`.
   - Verificar se o cartão gerado exibe foto primeiro e dados depois, sem cortar texto em telas mobile.

## Arquivos afetados
- `src/routes/rotas.index.tsx`
- `src/routes/rotas.$slug.tsx`

## Não inclui
- Alterações no banco de dados.
- Alterações em outros fluxos de compartilhamento (ex.: PDF, e-mail).
