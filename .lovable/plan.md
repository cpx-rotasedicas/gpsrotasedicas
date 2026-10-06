# Onde ficam os dados dos interessados no curso

## Resposta à pergunta

**Onde os dados são gravados:**
- Os contatos enviados pelo formulário da página do Curso On/Off-Road ficam gravados na tabela `course_interests` do banco de dados do projeto (Lovable Cloud).
- Cada registro guarda: nome, WhatsApp, e-mail, origem da campanha, data do consentimento e data do cadastro.
- A tabela é protegida: ninguém consegue ler os contatos sem estar autorizado — nem visitantes, nem usuários comuns logados.

**Como ter acesso:**
1. Entre no site com a conta autorizada: **computronixmg@gmail.com** (já configurada como administradora).
2. Acesse a página privada: **https://gpsrotasedicas.com.br/interessados-curso**
3. Lá aparece a lista completa com data, nome, WhatsApp, e-mail e origem de cada interessado.
- Sem login, a página mostra apenas um aviso para entrar na conta. Com outra conta, mostra "Acesso não autorizado".

## Nenhuma alteração de código necessária

Tudo já está implementado e testado. Este plano é apenas informativo — aprovar não muda nada no site.

## Detalhes técnicos

- Tabela: `public.course_interests` (RLS ativo; leitura apenas via `has_role(auth.uid(), 'admin')`).
- Gravação: RPC `register_course_interest` (security definer, valida nome/telefone/e-mail/consentimento, ignora duplicados por telefone).
- Leitura: server function `listCourseInterests` com `requireSupabaseAuth` + verificação de role admin.
- Página: `src/routes/interessados-curso.tsx` (noindex, não aparece em buscadores).
- Conta admin: user_id `e4b3c5cb-5229-4050-8395-461432e19574` em `user_roles` (role `admin`).
