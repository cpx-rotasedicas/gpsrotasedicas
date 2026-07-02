
## Escopo

Cinco mudanças no site GPS Rotas e Dicas:

1. **Blog em página separada** — remover a seção "Dicas & Tutoriais" (posts) da Home. Blog fica acessível apenas em `/dicas` (rota já existente) via menu.

2. **Nova seção "Dica do dia"**
   - Nova rota `/dica-do-dia` com o conteúdo completo do PDF anexado (Guia de Soluções para Lentidão no Garmin BMW Motorrad Navigator VI).
   - Estrutura editorial: hero com título, subtítulo e data; corpo em seções (Causas Comuns, Soluções — Limpeza de Dados, Atualização, Cartão SD, Recálculo, Master Reset, Considerações Finais) usando tipografia e cards do design system atual.
   - Card resumido na Home (substituindo o espaço antes ocupado pelo blog) com título, prévia e link "Ler dica completa →".
   - Item "Dica do Dia" adicionado ao Header (nav principal) e Footer.
   - Dados em `src/data/dicaDoDia.ts` (estrutura pronta para receber futuras dicas — apenas a mais recente é exibida).

3. **Retirar consumo de crédito de IA**
   - Remover o formulário "Pergunte qualquer coisa" e o bloco "Resposta da IA" em `/faq`.
   - Manter apenas o accordion "Perguntas Frequentes" (lista estática já existente).
   - Renomear no menu de "FAQ/IA" para apenas **"FAQ"**.
   - Excluir `src/lib/faq.functions.ts`, `src/lib/ai-gateway.server.ts` e a dependência `@ai-sdk/openai-compatible` de `package.json`.
   - Confirmar que nenhuma outra rota chama `askFaq` ou usa o AI Gateway.

4. **PWA instalável** (manifest-only — sem service worker/offline, conforme diretrizes)
   - Ícone: usar a imagem enviada agora (favgps-2.png — pin com bússola azul/verde) como logo principal do PWA.
   - Gerar ícones 192×192, 512×512 e 512×512 "maskable" a partir dela e salvar em `public/`.
   - Criar `public/manifest.webmanifest` com: `name` "GPS Rotas e Dicas", `short_name` "GPS Rotas", `start_url` "/", `scope` "/", `display: "standalone"`, `background_color` e `theme_color` alinhados ao verde/azul da marca, `orientation: "portrait"`, e array `icons` com os três tamanhos.
   - Registrar em `src/routes/__root.tsx` (dentro de `head().links` / `meta`):
     - `<link rel="manifest" href="/manifest.webmanifest">`
     - `<link rel="apple-touch-icon" href="/apple-touch-icon.png">` (180×180)
     - `<meta name="theme-color" content="...">`
     - `<meta name="apple-mobile-web-app-capable" content="yes">`
     - `<meta name="apple-mobile-web-app-title" content="GPS Rotas">`
   - Atualizar o favicon do site com o mesmo ícone (remover `public/favicon.ico` padrão da Lovable).

5. **Prompt de instalação amigável**
   - Novo componente `InstallPrompt.tsx` renderizado no `__root`.
   - **Chrome/Android/desktop**: captura o evento `beforeinstallprompt`, guarda em estado, exibe um card fixo no rodapé (não modal bloqueante) com o ícone, texto curto "Instale o app GPS Rotas na sua tela inicial" e botões **Instalar** / **Agora não**. Botão dispara `prompt()`.
   - **iOS/Safari**: detecta iOS + Safari + não-standalone e exibe um card equivalente com instruções ilustradas ("Toque em Compartilhar → Adicionar à Tela de Início"), pois o iOS não emite `beforeinstallprompt`.
   - Dismiss persistido em `localStorage` por 30 dias; oculto quando o app já roda em `display-mode: standalone`.

## Fora do escopo

- Modo offline / cache / service worker (usuário não pediu; PWA fica apenas instalável, como orienta a documentação da plataforma).
- Push notifications.
- Alterações em Mapas, Rotas, Comunidade, Modelos, Suporte, Contato.

## Detalhes técnicos

- **Arquivos criados**: `src/routes/dica-do-dia.tsx`, `src/data/dicaDoDia.ts`, `src/components/InstallPrompt.tsx`, `public/manifest.webmanifest`, `public/icon-192.png`, `public/icon-512.png`, `public/icon-maskable-512.png`, `public/apple-touch-icon.png`, `public/favicon.png`.
- **Arquivos editados**: `src/routes/index.tsx` (remove grid de posts, adiciona card Dica do Dia), `src/routes/faq.tsx` (remove UI de IA), `src/components/Header.tsx` (renomeia "FAQ/IA" → "FAQ", adiciona "Dica do Dia"), `src/components/Footer.tsx` (adiciona link Dica do Dia), `src/routes/__root.tsx` (manifest, theme-color, apple tags, InstallPrompt, favicon novo), `package.json` (remove `@ai-sdk/openai-compatible`).
- **Arquivos deletados**: `src/lib/faq.functions.ts`, `src/lib/ai-gateway.server.ts`, `public/favicon.ico`.
- **Ícones**: gerados a partir de `user-uploads://favgps-2.png` via imagegen edit (mantém a arte, apenas redimensiona e cria variação maskable com padding seguro).
