# Restringir download do POI de Radar a membros, com cadastro para visitantes

## Objetivo
Em `/poi-radar`, garantir que só membros da comunidade baixem o arquivo POI de Radares. Visitante (não logado) deve ser convidado a se cadastrar para fazer parte da comunidade antes de baixar.

## Estado atual
- `src/lib/poiFiles.functions.ts` (`signPoiRadarFile`) já exige sessão autenticada (`requireSupabaseAuth`) — o download já é bloqueado no servidor. Nada a mudar aqui.
- `src/routes/poi-radar.tsx` já esconde o botão de download para visitante, mas o bloco convida apenas a "Entre com sua conta Google", sem falar em cadastro/comunidade.

## Alterações
1. **Bloco de visitante em `src/routes/poi-radar.tsx`** — reescrever com chamada de cadastro:
   - Título: "Conteúdo exclusivo para membros da comunidade"
   - Texto: convite para cadastrar-se grátis e fazer parte da comunidade GPS Rotas (benefícios: baixar o POI de radares, enviar rotas GPX, comentar).
   - Botão principal "Cadastre-se grátis com Google" (mantém `signInGoogle("/poi-radar")`, que já retorna à página após o login).
   - Link secundário "Já sou membro? Entrar" apontando para `/auth`.
2. **`src/routes/auth.tsx`** — pequeno ajuste de texto para reforçar que entrar com Google cria o cadastro automaticamente ("não precisa de senha").
3. **Segurança confirmada** — manter a validação no servidor: qualquer tentativa de download sem sessão continua retornando erro, mesmo chamando o endpoint direto.

## Validação
- `bun run build`.
- Preview: acessar `/poi-radar` deslogado → ver bloco de cadastro (sem botão de download); logado → botão "Baixar POI de Radares (.gpi)" funcionando.
