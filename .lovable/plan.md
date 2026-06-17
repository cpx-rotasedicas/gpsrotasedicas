## Objetivo
Reorganizar o cabeçalho (Header.tsx) para manter alinhamento e espaçamento consistentes após a remoção do botão WhatsApp, tanto no desktop quanto no mobile.

## Problemas identificados
1. A logo ocupa `h-24` sem respiro vertical, colada nas bordas do header (`h-24`)
2. O layout usa `flex justify-between`, o que empurra a navegação para posições variáveis conforme o conteúdo dos lados muda
3. Sem o botão removido, o grupo da direita ficou visualmente mais leve, criando desbalanceamento
4. No mobile, a logo grande pode estar apertada contra o botão hambúrguer

## Mudanças propostas

### 1. Ajustar proporção da logo
- Reduzir a logo de `h-24` para `h-16` (ou `h-20` com ajuste fino após teste)
- Isso cria padding vertical natural dentro do header, melhorando a estética

### 2. Reestruturar o layout com grid para alinhamento consistente
- Trocar `flex justify-between` por `grid grid-cols-[auto_1fr_auto]` no container
- Alinha: logo à esquerda, navegação centralizada no espaço restante, ações à direita
- Usar `items-center` para alinhamento vertical perfeito

### 3. Ajustar o grupo de navegação desktop
- Manter `hidden lg:flex` com `gap-1` e `justify-center` para centralização real
- Garantir que os links não quebrem linha desnecessariamente

### 4. Ajustar o grupo da direita (ações)
- Manter avatar/botão "Entrar" + menu hambúrguer
- Garantir `gap-2` ou `gap-3` consistente entre os elementos

### 5. Verificar responsividade
- Desktop (lg+): grid com 3 colunas, navegação visível e centralizada
- Tablet/mobile: logo + ações apenas, menu hambúrguer funcional

## Critério de aceitação
- Header visualmente equilibrado, com espaço simétrico acima e abaixo da logo
- Navegação desktop centralizada de forma estável, independente do conteúdo dos lados
- Alinhamento vertical consistente entre logo, links e ícones de ação
- Build TypeScript passa sem erros

## Arquivo alvo
- `src/components/Header.tsx`