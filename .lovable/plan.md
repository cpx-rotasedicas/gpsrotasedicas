# Lista de interessados: acesso + exportação em PDF e planilha

## Resposta à pergunta (onde estão os dados e como acessar)

- Os contatos do formulário do curso ficam gravados na tabela `course_interests` do banco do projeto (Lovable Cloud): nome, WhatsApp, e-mail, origem da campanha, consentimento e data.
- Acesso: entrar no site com a conta autorizada **computronixmg@gmail.com** (já é admin) e abrir **https://gpsrotasedicas.com.br/interessados-curso**. Sem login, a página só pede entrar na conta; outras contas veem "Acesso não autorizado".

## O que será implementado (exportação)

Dois botões na página privada `/interessados-curso`, acima da tabela, visíveis apenas quando a lista carrega:

1. **"Exportar planilha (.xlsx)"** — baixa um arquivo Excel com todas as colunas da lista (Data, Nome, WhatsApp, E-mail, Origem).
2. **"Exportar PDF"** — baixa um PDF com título, data de geração, total de interessados e a tabela completa.

Detalhes:
- A exportação é feita no navegador a partir dos dados já carregados na página (a mesma lista autorizada) — nenhum dado novo fica exposto.
- O PDF usa acentuação correta (fonte Unicode) e cabeçalho da marca.
- Nada muda no formulário, na lista ou nas permissões atuais.

## Arquivos tocados

- `src/routes/interessados-curso.tsx` — botões de exportação e lógica de download.
- Nova dependência: `xlsx` (planilha) e `jspdf` + `jspdf-autotable` (PDF), instaladas via bun.

## Validação

- Playwright: entrar com a conta admin, gerar os dois arquivos e conferir conteúdo (linhas, colunas, acentos).
- Build do projeto OK.
