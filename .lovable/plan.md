# Participantes em destaque e troca do arquivo na edição

## 1. Nome de quem estava no passeio em destaque

Hoje a listagem `/rotas` já carrega os participantes de cada rota (usados só no texto de compartilhamento), mas não os mostra no card.

- Nos cards de `/rotas`, incluir logo abaixo do título uma faixa destacada "Com: Nome, Nome…" com ícone de pessoas, em chips laranja (mesmo estilo dos participantes na página do mapa).
- Limitar a 4 nomes visíveis e mostrar "+N" quando houver mais, para não quebrar o layout no mobile.
- Na página da rota, dar o mesmo destaque visual ao bloco de participantes (chips maiores, ícone e título "Participantes").

## 2. Substituir o arquivo da rota na edição

No diálogo "Editar rota" existe troca de foto, mas não do arquivo GPX/KML.

- Novo campo opcional "Substituir arquivo GPX/KML" no formulário de edição.
- Ao escolher um arquivo: valida a extensão, lê e interpreta os pontos, recalcula distância e ganho de elevação e mostra um resumo antes de salvar.
- Ao salvar: envia o novo arquivo para o armazenamento, atualiza o caminho da rota, preenche automaticamente distância/altimetria (mantendo edição manual se o usuário alterar os campos) e remove o arquivo antigo.
- Se o arquivo for inválido, mostra erro e não salva nada.

## Detalhes técnicos

- `src/routes/rotas.index.tsx`: renderizar `r.route_companions` no card; nenhuma nova consulta é necessária.
- `src/routes/rotas.$slug.tsx` (`EditDialog`): novo input de arquivo, uso de `parseRouteFile` de `src/lib/gpx.ts`, upload para o bucket `gpx-files` em `${user_id}/${slug}-${timestamp}.${ext}`, `update` de `gpx_path`/`distance_km`/`elevation_m` e `storage.remove` do caminho antigo.
- Sem alterações de banco de dados.
