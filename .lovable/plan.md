# Compartilhamento no WhatsApp: imagem primeiro e texto completo

## O que muda

1. **Imagem em primeiro lugar**
   No compartilhamento pelo celular, a imagem passa a ser enviada como o item principal, com o texto como legenda da própria foto (e não como uma mensagem separada antes dela). Hoje o link é enviado num campo próprio (`url`), o que faz o WhatsApp criar uma mensagem de texto separada — e ela aparece acima da foto, como no print enviado.

2. **Texto completo junto do link**
   A legenda/mensagem passa a trazer todos os dados do roteiro, no mesmo formato nas duas telas (`/rotas` e `/rotas/<rota>`):

   ```text
   🏍️ *Maravilhas - MG*
   📍 Redião de Pitangui
   🛣️ Distância: 342 km
   ⛰️ Altimetria: 1.240 m
   ⚡ Nível: Iniciante
   ⭐ Avaliação: 5.0 (1)
   🚦 Veículo: Moto
   👥 Participantes: Breno, Augusto, Zezão, Clóvis

   ✨ Veja a rota completa, baixe o GPX/KML e leia os comentários:
   https://gpsrotasedicas.com.br/rotas/maravilhas-mg-v9ctb

   _via gpsrotasedicas.com.br_
   ```

   Linhas sem dado são omitidas automaticamente.

3. **Quando não há suporte a envio de arquivo (WhatsApp Web / desktop)**
   O cartão continua sendo baixado automaticamente para anexar manualmente, e a mensagem aberta no WhatsApp Web usa exatamente o mesmo texto completo acima, começando com uma linha "🖼️ Foto da rota em anexo".

## Detalhes técnicos

- Criar `buildRouteShareText(data)` em `src/lib/shareRouteImage.ts` (ou novo `src/lib/shareRouteText.ts`) recebendo título, região, distância, elevação, dificuldade, nota, veículo, participantes e URL — fonte única do texto.
- `src/routes/rotas.index.tsx` (`shareRouteLink`): usar o novo texto; remover o campo `url` da chamada `navigator.share` (link vai dentro do `text`) para o WhatsApp tratar o texto como legenda da imagem; manter `files: [composed]`.
- `src/routes/rotas.$slug.tsx` (`shareWhatsApp`): usar o mesmo helper, incluindo participantes já carregados de `route_companions`, avaliação média e veículo.
- Fallback `wa.me/?text=` nas duas telas: mesmo texto, com `encodeURIComponent`.

Observação: a ordem final (foto acima do texto) depende do WhatsApp; enviando texto como legenda do arquivo, ele fica embaixo da foto na mesma mensagem, que é o comportamento desejado. Sem alterações no banco de dados.
