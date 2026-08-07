# Substituir "Mapas em destaque" por preview do Guia do Viajante

Na página inicial (`/`), remover a seção "Mapas em destaque" e inserir no mesmo lugar uma prévia do **Guia do Viajante**, com link para `/guia`.

## Alterações

1. **Remover** o bloco `{/* MAPS PREVIEW */}` de `src/routes/index.tsx` (linhas 180–201).
2. **Adicionar** no lugar uma nova seção `{/* GUIA DO VIAJANTE PREVIEW */}` contendo:
   - Título "Guia do Viajante" com label superior "Prepare a viagem".
   - Subtítulo explicativo.
   - 4 cards resumidos (Documentos, POIs, Checklists, Status das estradas) reaproveitando os ícones e textos do `/guia`.
   - Botão "Acessar o Guia do Viajante" com link para `/guia`.
3. **Manter** o design system atual: cards `bg-card`, ícones `bg-primary/10 text-primary`, tipografia e espaçamento consistentes com o restante da home.

## Arquivos

- `src/routes/index.tsx`: edição direta da seção.

## Não inclui

- Sem mudança de dados, banco ou rotas novas.
- Sem alteração em `Header`, `Footer`, `sitemap` ou outras páginas.
