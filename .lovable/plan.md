# Rota em Grupo — nova área de mototurismo colaborativo

Nova área dentro do GPS Rotas e Dicas para motociclistas habilitados encontrarem companheiros, criarem grupos de viagem e organizarem o roteiro. Nada existente é removido: cabeçalho, rodapé, autenticação, menu, tokens de cor e componentes atuais são reutilizados.

## Navegação

```text
/guia/rota-em-grupo            busca, viagens em destaque, criar viagem, motociclistas por região, checklist
/guia/rota-em-grupo/$id        detalhe da viagem (organizador, participantes, paradas, regras)
```

- Novo card **Rota em Grupo** em `/guia`, no mesmo padrão dos quatro cards atuais (imagem de fundo de mototurismo, degradê escuro, ícone de grupo, bordas arredondadas, elevação no hover), com o texto pedido e botão "Encontrar meu grupo".
- Item **Rota em Grupo** no submenu **Mototurismo** do cabeçalho (desktop e mobile).
- Home: a seção da Expedição Pan-Americana é substituída por uma chamada do Rota em Grupo (título, texto convidativo, imagem e botão para a nova página). A página `/expedicao` continua existindo e acessível pelo menu Dicas & Tutoriais.
- Novas URLs adicionadas ao `sitemap.xml`.

## Página principal

**Hero** com o título "Sua próxima grande rota começa em boa companhia." e o subtítulo pedido, sobre imagem de grupo de motos, no mesmo estilo do hero do Guia.

**Busca** por destino/região, mês ou data da viagem e estilo de pilotagem (On-road, Off-road, Misto, Big Trail, Touring, Contemplativa), com botão "Buscar grupos". Os filtros ficam na URL e atuam sobre a listagem.

**Viagens em destaque** — cards com imagem do destino, nome, estado/região, data de saída, duração, distância, terreno, estilo, participantes e vagas, com botão "Ver grupo". Os seis roteiros pedidos (Estrada Real, Serra da Canastra, Capitólio, Corumbau, Serra do Rio do Rastro, Chapada Diamantina) entram gravados no banco como viagens de demonstração, junto com as viagens criadas pelos usuários.

**Criar uma viagem** — botão que abre formulário com todos os campos pedidos (nome, destino, cidade/estado de saída, datas, estilo, terreno, ritmo, distância, máximo de participantes, moto recomendada, experiência, descrição, regras, pontos de reagrupamento, abastecimento, hospedagens, observações). Usuário não autenticado é levado ao login já existente em `/auth` e volta para o formulário.

**Motociclistas por região** — filtros por estado, cidade, região, tipo de moto, estilo, experiência e disponibilidade. Só aparecem perfis que autorizaram a exibição, e apenas os campos públicos: nunca telefone, e-mail ou localização exata.

**Checklist interativo** nas quatro categorias pedidas (Moto, Piloto, Rota, Grupo) com barra de progresso. Para usuário autenticado o progresso é salvo no banco; visitante usa o navegador.

**Aviso de responsabilidade** discreto ao final, com o texto pedido e a observação de que a área é para motociclistas legalmente habilitados.

## Detalhe da viagem

Organizador, participantes confirmados, solicitações pendentes, vagas, roteiro, datas, paradas, postos, hospedagens, pontos de reagrupamento, regras e um espaço já preparado para o mapa (reaproveitando o componente de mapa existente quando houver GPX vinculado). Botão "Solicitar participação" para quem está autenticado e fora do grupo.

O organizador pode aceitar/recusar solicitações, editar a viagem, atualizar o roteiro, encerrar inscrições, cancelar a viagem e remover participantes, sempre com confirmação antes de ações destrutivas.

## Banco de dados

Nenhuma tabela existente é removida ou renomeada. Uma migration cria:

- `trips` — dados da viagem, `organizer_id` opcional (nulo nas viagens de demonstração), status.
- `trip_participants` — quem está confirmado.
- `trip_join_requests` — solicitações pendentes/aceitas/recusadas.
- `trip_stops` — paradas, reagrupamentos, postos e hospedagens.
- `trip_checklist_progress` — itens marcados por usuário (itens em arquivo de dados tipado, como já é feito nos checklists atuais).

Em `profiles`, apenas colunas novas e opcionais: cidade, estado, categoria e modelo da moto, estilo, experiência, destinos de interesse, disponibilidade, ritmo e a permissão de aparecer nas buscas (padrão: não aparecer).

Políticas de acesso: leitura pública das viagens publicadas; só o organizador edita ou cancela a sua viagem; só autenticados solicitam participação; cada um altera apenas os próprios dados; solicitações visíveis ao solicitante e ao organizador; perfis expostos apenas com consentimento e sem campos privados.

## Detalhes técnicos

- Rotas em `src/routes/guia.rota-em-grupo.index.tsx` e `guia.rota-em-grupo.$id.tsx`, cada uma com `head()` próprio — título "Rota em Grupo — Encontre companheiros para viajar de moto", a descrição pedida, og/twitter e JSON-LD.
- Filtros via search params validados (`validateSearch` + `fallback`), leitura com TanStack Query.
- Formulários validados com zod no cliente e limites de tamanho refletidos em constraints no banco.
- Componentes reutilizados: Card, Badge, Button, Tabs, Dialog, Select, Progress, Avatar, StarRating e os tokens de cor atuais; sem cores novas fora do sistema.
- Migration aditiva, com GRANTs e RLS em todas as tabelas novas, e as linhas das seis viagens de demonstração incluídas na própria migration.
- Validação final com build e testes de navegador em desktop e mobile: `/guia` intacto, card abrindo a nova rota, menu Mototurismo, filtros, criação de viagem, login, solicitação de participação e checklist.
