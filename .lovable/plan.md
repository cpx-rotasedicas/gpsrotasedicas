# Mover o botão do WhatsApp na página /rotas e trocar o favicon

## 1. Botão "Entrar no grupo do WhatsApp" na página /rotas

Hoje o botão "Entrar no grupo" fica no canto direito da área do título "Rotas GPX", ao lado do botão "Enviar rota".

Ele sai dessa posição e passa para logo abaixo da faixa azul "Comunidade ativa de viajantes", fora da faixa e antes do título "Rotas GPX".

- Botão verde compacto, centralizado, com o ícone do WhatsApp.
- Abre em nova aba, com o convite atual do grupo.
- Não vira uma faixa de ponta a ponta: é um botão centralizado, com a própria largura.
- O botão da posição antiga é removido, para não aparecer duas vezes.
- Os três botões da faixa azul (Envie, Baixe, Comente), o botão "Enviar rota" e as páginas individuais dos roteiros ficam exatamente como estão.

```text
[ faixa azul: Comunidade ativa de viajantes   ]
[   Envie   |   Baixe   |   Comente           ]
[ (fim da faixa azul)                         ]
[          ( WhatsApp ) Entrar no grupo       ]   <- novo, centralizado
[ Comunidade                                  ]
[ Rotas GPX                                   ]
```

## 2. Favicon da aba do navegador

A imagem foi recebida: símbolo de localização azul com centro vermelho, detalhes turquesa e círculo verde sobre fundo branco. Ela será usada somente no ícone da aba do navegador.

Com a imagem enviada:

- Reduzir margens externas se necessário e redimensionar preservando as proporções (sem esticar nem cortar o símbolo), mantendo o fundo branco, para ler bem em 16x16 e 32x32.
- Gerar uma nova versão dos arquivos de favicon e apontar o site para ela, com nome novo na URL, para o navegador não mostrar o ícone antigo guardado em cache.
- Conferir a legibilidade renderizando o ícone no tamanho real da aba.
- O logo do cabeçalho e os ícones do app instalado (apple-touch-icon, icon-192, icon-512 e o manifest) não são alterados.

## Detalhes técnicos

### Botão do WhatsApp
- Arquivo: `src/routes/rotas.index.tsx`.
- Remover o `<Button asChild ...>Entrar no grupo</Button>` do bloco de ações do hero (linhas ~432-436), mantendo o botão "Enviar rota" sozinho ali.
- Inserir um novo bloco entre o fechamento da seção da faixa azul (linha ~408) e a abertura da seção HERO (linha ~411): um contêiner centralizado (`container mx-auto flex justify-center px-4 py-4`) com um `Button asChild size="sm"` verde (token `--success` do tema, o mesmo verde já usado em outros botões do site) e `WhatsAppIcon` + o texto "Entrar no grupo do WhatsApp".
- O link usa `RIDING_GROUP_INVITE_URL` (já importado na linha 2) com `target="_blank" rel="noopener noreferrer"`.
- `WhatsAppIcon` já está definido no próprio arquivo (linha 30) e é reaproveitado.

### Favicon
- Gerar `public/favicon-v2.png` (64x64, proporção preservada com margens) e `public/favicon-v2.ico` (16x16, 32x32 e 48x48) a partir de `/mnt/user-uploads/projects/701cc51e-9d2c-4ce2-8a47-33909a65ed41/image-14.png`.
- Atualizar as duas entradas de `links` em `src/routes/__root.tsx` (linhas 117-118) para apontar para os arquivos novos.
- Sobrescrever `public/favicon.png` e `public/favicon.ico` com a mesma arte, para que os nomes antigos também fiquem atualizados.
- Não tocar em `public/manifest.webmanifest`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png` nem em `src/components/Header.tsx`.
- Preservar também `public/icon-maskable-512.png` e o arquivo de verificação `public/google14eeda2745df0120.html`.

### Validação
- Playwright em desktop e celular: conferir que o botão aparece uma única vez, centralizado, entre a faixa azul e o título "Rotas GPX", com `target="_blank"` e o convite correto; conferir que os três botões da faixa e o "Enviar rota" continuam no lugar.
- Conferir no HTML servido que o `<link rel="icon">` aponta para o arquivo novo, e inspecionar visualmente o ícone em 16x16.
