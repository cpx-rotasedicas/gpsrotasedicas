# Destacar e mover o Guia do Viajante para o final da home

## Objetivo
Tornar o **Guia do Viajante** a última seção de conteúdo da página inicial e dar a ele destaque visual superior, sem apagar o CTA final de "Não sabe por onde começar?".

## Mudanças propostas

### 1. Reordenar as seções
- Mover o bloco **Guia do Viajante** de logo após o Tracksource para depois da seção **Rotas GPX** e antes do CTA final.
- Ordem resultante: Hero → Tracksource → Dica do Dia → Rotas GPX → **Guia do Viajante** → CTA final.

### 2. Aumentar o destaque visual
- Transformar a seção Guia do Viajante em um bloco de fundo gradiente primário (`bg-[image:var(--gradient-primary)]`), igual ao CTA, mas com maior impacto.
- Título maior, label em destaque e texto em `primary-foreground`.
- Cards em estilo glassmorphism (`bg-white/10`, `backdrop-blur`, borda `white/15`, texto claro) com hover em elevação e brilho.
- Ícones em círculos brancos translúcidos.
- Botão principal "Acessar o Guia" em fundo escuro/claro de alto contraste, posicionado junto ao título.

### 3. Manter a consistência
- Usar os mesmos quatro cards e ícones já existentes (Documentos, POIs, Checklists, Status das estradas).
- Preservar links e textos atuais.
- Não alterar dados, rotas ou funcionalidades.

## Arquivos envolvidos
- `src/routes/index.tsx`: reorganização da ordem das seções e aplicação do novo estilo de destaque.

## Verificação
- Build da aplicação para garantir que não há erros de sintaxe ou imports quebrados.
- Screenshot do final da página para confirmar posicionamento e destaque visual.
