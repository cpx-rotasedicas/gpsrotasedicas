# Login automático

Objetivo: quem já entrou uma vez volta ao site já logado, sem clicar em "Entrar com Google" e sem rever a tela de permissão.

## O que muda

1. **Sessão restaurada sozinha**
   - A sessão já fica salva no navegador; hoje ela é lida, mas a página `/auth` só entra depois do clique.
   - Ao abrir o site, se houver sessão válida, o usuário já aparece logado no cabeçalho e a página `/auth` redireciona direto para o destino, sem mostrar o botão.

2. **Tentativa silenciosa de login**
   - Se não houver sessão local mas o usuário já autorizou o app antes no Google, tentar um login silencioso (sem tela de permissão e sem escolher conta).
   - Se o silencioso falhar (usuário nunca autorizou, ou deslogou do Google), nada aparece de erro: o botão "Entrar com Google" continua disponível normalmente.
   - Após sair ("Sair"), o login silencioso fica desativado até o próximo login manual — para não reentrar sozinho contra a vontade do usuário.

3. **Sem tela de permissão repetida**
   - O pedido de OAuth deixa de forçar nova autorização; passa a reaproveitar o consentimento já dado.

4. **Voltar para onde estava**
   - Hoje o login sempre joga o usuário em `/rotas`. Passa a guardar a página de origem e voltar para ela após entrar (só caminhos internos do próprio site).

## Detalhes técnicos

- `src/lib/useAuth.tsx`: `signInGoogle` passa a aceitar destino; `redirect_uri` continua sendo `window.location.origin` (rota pública) e o caminho pretendido vai em `sessionStorage`; novo efeito de tentativa silenciosa (`extraParams: { prompt: "none" }`) executado uma vez por sessão do navegador, apenas quando `getSession()` retorna vazio e existe a flag de "já logou antes" (`localStorage`), com erro ignorado silenciosamente; `signOut` limpa essa flag.
- `src/routes/auth.tsx`: ao detectar sessão, navegar para o destino salvo (fallback `/rotas`) com `replace: true`; enquanto o estado de auth carrega, mostrar apenas um indicador em vez do botão.
- Nenhuma mudança de banco de dados ou de política de acesso.

## Limitação

O login silencioso depende de o usuário ainda estar logado na conta Google no navegador. Em navegadores com bloqueio forte de cookies de terceiros, ele pode falhar e o botão manual será usado — o fluxo nunca fica travado.
