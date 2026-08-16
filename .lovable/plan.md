# Remover "Home" do menu e adicionar botão "Voltar ao topo"

## O que muda

1. **Menu sem "Home"**
   - O item "Home" sai da navegação do cabeçalho (desktop e menu mobile).
   - A logo continua sendo o link para a página inicial.

2. **Botão flutuante "Voltar ao topo" em todas as páginas**
   - Ícone circular fixo no canto inferior direito.
   - Aparece só depois de rolar cerca de 400px, com fade suave; some ao voltar ao topo.
   - Ao clicar, rola suavemente até o topo (respeitando `prefers-reduced-motion`).
   - Posicionado para não cobrir conteúdo nem conflitar com o prompt de instalação do app.

## Detalhes técnicos

- `src/components/Header.tsx`: remover a entrada `{ to: "/", label: "Home" }` do array `nav` (usado nas duas navegações).
- Novo `src/components/BackToTop.tsx`: listener de scroll (passive), estado de visibilidade, botão com `aria-label="Voltar ao topo"`, ícone `ArrowUp` do lucide, cores por tokens semânticos (`bg-primary`/`text-primary-foreground`), `z-40`, `bottom-6 right-6`.
- `src/routes/__root.tsx`: renderizar `<BackToTop />` uma vez no layout raiz, para valer em todas as rotas.
