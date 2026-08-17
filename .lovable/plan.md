# Marcar companheiros de passeio

Permitir que quem envia uma rota marque as pessoas que estiveram no passeio, exibir essas marcações na página da rota e citá-las no compartilhamento do WhatsApp.

## Como vai funcionar

No formulário "Enviar uma rota", uma nova seção **"Quem estava no passeio"**:

- Campo para adicionar participante: nome (obrigatório) + telefone/WhatsApp (opcional).
- Botão **"Buscar nos contatos"** que abre o seletor de contatos nativo do celular (funciona em Android/Chrome; onde não existe suporte, o botão fica oculto e resta a entrada manual).
- Participantes aparecem como chips removíveis, limite de 20 por rota.
- Na página da rota, uma lista "Companheiros de passeio" com os nomes; quem tiver telefone vira link `wa.me` para conversa direta.
- No compartilhamento por WhatsApp, os nomes entram na mensagem (ex.: `👥 Com: João, Maria, Pedro`).

Observação: o navegador não acessa a agenda do WhatsApp em si — o seletor lê os contatos do próprio aparelho, e o usuário escolhe quem quer marcar.

## Detalhes técnicos

Banco (migração):

- Nova tabela `public.route_companions`: `id`, `route_id` (FK → `routes`, on delete cascade), `name text not null`, `phone text`, `created_at`.
- GRANTs: `SELECT` para `anon` e `authenticated`; `INSERT/UPDATE/DELETE` para `authenticated`; `ALL` para `service_role`.
- RLS ativado. Policies: leitura pública; insert/update/delete apenas se o usuário for dono da rota (`exists (select 1 from routes r where r.id = route_id and r.user_id = auth.uid())`).

Front-end:

- `src/routes/rotas.index.tsx`: estado `companions` no formulário, UI de chips, botão que chama `navigator.contacts.select(['name','tel'], { multiple: true })` com detecção de suporte, insert em `route_companions` após criar a rota.
- `src/routes/rotas.$slug.tsx`: buscar e exibir os companheiros; links `wa.me` com telefone normalizado (só dígitos, DDI 55 quando faltar).
- Validação com zod: nome 1–80 chars, telefone com regex de dígitos/`+`/espaços, máx. 20 chars; `encodeURIComponent` em tudo que entra na URL do WhatsApp.
- Compartilhamento: incluir a linha de participantes no texto gerado (o card de imagem em `src/lib/shareRouteImage.ts` permanece como está).
