# Reorganizar menu de navegação

## Objetivo
Transformar itens do menu principal em sub-menus, mantendo todas as rotas existentes acessíveis:
- FAQ e Expedição viram sub-itens de **Dicas & Tutoriais**
- Suporte vira sub-item de **Contato**
- Guia do Viajante vira sub-item do novo item **Mototurismo**

## Alterações previstas

### 1. `src/components/Header.tsx`
- Substituir o array plano `nav` por uma estrutura que suporte itens aninhados.
- Itens com filhos renderizam um `DropdownMenu` no desktop, com o item pai como link principal e os filhos abaixo.
- No menu mobile (Sheet), exibir os filhos indentados/logo abaixo do pai, com seta/ícone para indicar expansão.
- Manter estilos atuais de hover/active e acessibilidade (ARIA labels, foco).
- Garantir que o item pai continue linkando para sua própria rota (`/dicas`, `/contato`, `/mototurismo`).

### Estrutura do menu
```text
- Mapas
- Rotas GPX
- Comunidade
- Dicas & Tutoriais
  ├─ Dicas & Tutoriais
  ├─ FAQ
  └─ Expedição
- Mototurismo
  ├─ Mototurismo
  └─ Guia do Viajante
- Contato
  ├─ Contato
  └─ Suporte
```

### 2. Rota `/mototurismo`
- Criar nova rota `src/routes/mototurismo.tsx` que exiba uma página introdutória de mototurismo.
- Incluir link destacado para o sub-item **Guia do Viajante** (`/guia`).
- Adicionar metadados de SEO (título, descrição, og, canonical).

### 3. Validação
- Verificar build do projeto sem erros.
- Confirmar que as rotas `/faq`, `/expedicao`, `/suporte`, `/guia` e `/mototurismo` continuam acessíveis diretamente por URL.
- Testar visualmente desktop e mobile para garantir que os sub-menus abrem/fecham corretamente.

## Fora do escopo
- Não alterar o rodapé, a menos que o usuário peça.
- Não renomear rotas existentes ou mudar slugs.
