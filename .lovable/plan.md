# Reorganizar menu de navegação

## Objetivo
Transformar itens do menu principal em sub-menus, mantendo todas as rotas existentes acessíveis:
- FAQ e Expedição viram sub-itens de **Dicas & Tutoriais**
- Suporte vira sub-item de **Contato**

## Alterações previstas

### 1. `src/components/Header.tsx`
- Substituir o array plano `nav` por uma estrutura que suporte itens aninhados.
- Itens com filhos renderizam um `DropdownMenu` no desktop, com o item pai como link principal e os filhos abaixo.
- No menu mobile (Sheet), exibir os filhos indentados/logo abaixo do pai, com seta/ícone para indicar expansão.
- Manter estilos atuais de hover/active e acessibilidade (ARIA labels, foco).
- Garantir que o item pai continue linkando para sua própria rota (`/dicas`, `/contato`).

### Estrutura do menu
```text
- Home (logo)
- Mapas
- Rotas GPX
- Guia do Viajante
- Comunidade
- Dicas & Tutoriais
  ├─ Dicas & Tutoriais
  ├─ FAQ
  └─ Expedição
- Contato
  ├─ Contato
  └─ Suporte
```

### 2. Validação
- Verificar build do projeto sem erros.
- Confirmar que as rotas `/faq`, `/expedicao` e `/suporte` continuam acessíveis diretamente por URL.
- Testar visualmente desktop e mobile para garantir que os sub-menus abrem/fecham corretamente.

## Fora do escopo
- Não alterar o rodapé, a menos que o usuário peça.
- Não renomear rotas ou mudar slugs.
