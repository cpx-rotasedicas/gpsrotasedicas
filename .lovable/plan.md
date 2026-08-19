# Ajuste no menu de navegação

## Objetivo
Melhorar o comportamento dos sub-menus no cabeçalho: a seta de sub-menu deve ficar na cor azul claro da logo, e o sub-menu deve abrir automaticamente ao passar o mouse no desktop. Além disso, mover o item **Mapas** para dentro de **Rotas GPX**.

## Alterações previstas

### 1. Reorganizar os itens de navegação (`src/components/Header.tsx`)
- Remover `Mapas` do topo do menu.
- Transformar `Rotas GPX` em item com sub-menu, seguindo o padrão já usado para *Dicas & Tutoriais*, *Mototurismo* e *Contato*:
  - Rotas GPX → `/rotas`
  - Mapas → `/mapas`
- Manter os demais grupos intactos.

### 2. Abrir sub-menu no hover (desktop)
- Controlar o estado de abertura de cada `DropdownMenu` com `useState`.
- Adicionar `onMouseEnter` no gatilho para abrir imediatamente.
- Adicionar `onMouseEnter` no conteúdo do dropdown para mantê-lo aberto.
- Fechar com um pequeno atraso (`setTimeout`) ao sair do gatilho ou do conteúdo, permitindo mover o cursor entre eles sem piscar.
- Manter o comportamento de clique no mobile (Collapsible) sem alterações.

### 3. Cor da seta indicadora
- Aplicar a cor `var(--logo-light-blue)` (`#1eafe9`) ao ícone `ChevronDown` dos itens que possuem sub-menu.
- Garantir que a seta continue visível e alinhada ao texto.

## Validação
- Executar build local para garantir que não há erros de compilação.
- Verificar no preview desktop que passar o mouse sobre **Rotas GPX** abre o sub-menu mostrando *Rotas GPX* e *Mapas*.
- Verificar no preview mobile que o menu continua funcionando via toque (accordion).
