# Destacar o Guia do Viajante como segunda seção da home

## Objetivo
Tornar o **Guia do Viajante** a segunda seção de conteúdo da página inicial (logo após o Hero) e dar a ele destaque visual superior.

## Mudanças propostas

### 1. Reordenar as seções
- Mover o bloco **Guia do Viajante** de sua posição atual (após Rotas GPX) para logo após o Hero + Highlights e antes do Tracksource.
- Ordem resultante: Hero → Highlights → **Guia do Viajante** → Tracksource → Dica do Dia → Rotas GPX → CTA final.

### 2. Aumentar o destaque visual
- Transformar a seção Guia do Viajante em um bloco de fundo gradiente primário (`bg-[image:var(--gradient-primary)]`), com forte impacto visual.
- Título maior, label em destaque e texto em `primary-foreground`.
- Cards em estilo glassmorphism (`bg-white/10`, `backdrop-blur`, borda `white/15`, texto claro) com hover em elevação e brilho.
- Ícones em círculos brancos translúcidos.
- Botão principal "Acessar o Guia" em fundo de alto contraste, posicionado junto ao título.

### 3. Manter a consistência
- Usar os mesmos quatro cards e ícones já existentes (Documentos, POIs, Checklists, Status das estradas).
- Preservar links e textos atuais.
- Não alterar dados, rotas ou funcionalidades.

## Arquivos envolvidos
- `src/routes/index.tsx`: reorganização da ordem das seções e aplicação do novo estilo de destaque.

## Verificação
- Build da aplicação para garantir que não há erros de sintaxe ou imports quebrados.
- Screenshot da seção do Guia do Viajante para confirmar posicionamento e destaque visual.

