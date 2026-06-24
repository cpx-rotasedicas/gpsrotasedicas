## Objetivo
As perguntas do FAQ estão falhando com `402 Payment Required` porque os créditos do gateway de IA da Lovable acabaram. Para tornar 100% gratuito, vou trocar o provedor pela **API pública do Google AI Studio (Gemini)**, que tem **tier gratuito generoso** (15 requisições/min, 1500/dia no `gemini-2.0-flash`) sem custo nenhum.

## Como funciona (passo a passo para o usuário)
1. Você acessa https://aistudio.google.com/apikey (login com qualquer conta Google).
2. Clica em "Create API key" → copia a chave (começa com `AIza...`).
3. Cola a chave quando eu pedir; ela fica guardada como segredo `GEMINI_API_KEY` no backend (nunca exposta no navegador).
4. Pronto — perguntas ilimitadas dentro do tier gratuito, sem consumir créditos Lovable.

## O que vou alterar no código

### 1. Backend — `src/lib/faq.functions.ts`
- Remover a dependência do `LOVABLE_API_KEY` / `ai-gateway.server.ts`.
- Chamar diretamente o endpoint público do Google:
  `POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=GEMINI_API_KEY`
- Manter o mesmo system prompt (especialista em motociclismo / GPS / roteiros) e o mesmo formato de retorno `{ answer: string }`, para o frontend não precisar mudar.
- Tratar erros específicos do Google (`429` = limite por minuto, `403` = chave inválida) com mensagens claras.

### 2. Frontend — `src/routes/faq.tsx`
- Pequeno ajuste nas mensagens de erro do toast para refletir os novos códigos (429 do Google = "muitas perguntas, aguarde 1 minuto"; 403 = "chave inválida").
- Nenhuma mudança visual.

### 3. Segredo
- Adicionar `GEMINI_API_KEY` via fluxo seguro de secrets (após sua confirmação).

### 4. Limpeza
- `src/lib/ai-gateway.server.ts` deixa de ser usado pelo FAQ. Vou mantê-lo no projeto (não remover) caso outra parte futura queira voltar a usar o gateway Lovable.

## Alternativas consideradas (não recomendadas)
- **Comprar créditos Lovable AI**: funciona, mas não é gratuito.
- **Respostas estáticas sem IA**: gratuito, mas perde a busca livre que você pediu antes.
- **Outros provedores grátis** (Groq, OpenRouter free): exigem cadastro igual; Google AI Studio é o mais simples e estável em português.

## Próximo passo
Se aprovar este plano, ao entrar em modo build eu já peço a `GEMINI_API_KEY` pelo fluxo seguro e faço as alterações acima.
