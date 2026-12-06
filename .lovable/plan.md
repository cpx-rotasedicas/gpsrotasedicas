# Aviso de nova rota na seção principal

## O que muda
- No topo da seção principal da página inicial, aparece um aviso em destaque: "Nova rota: <título> — enviada por <autor>" com o link "Ver rota" para a página da rota.
- O aviso mostra sempre a rota mais recente enviada.
- Ele só aparece para rotas enviadas nos últimos 7 dias, para não ficar uma novidade antiga.
- Quando alguém envia uma rota, o aviso atualiza na hora para quem está com a página aberta.
- O visitante pode fechar o aviso. Ele volta quando outra rota for enviada.
- Ícone do veículo (moto, carro etc.) ao lado do título.
- Funciona no computador e no celular, centralizado e sem empurrar o restante do conteúdo.

## Detalhes técnicos
- `src/routes/index.tsx`: novo componente `NewRouteBanner` no início da primeira `<section>` (linha ~65); lê `routes` (`slug, title, author_name, vehicle, created_at`), ordenado por `created_at desc` com limite 1, e filtra no cliente por 7 dias.
- Link para `/rotas/$slug`.
- Atualiza ao vivo pelo realtime da tabela `routes` (INSERT), seguindo o skill cloud-realtime.
- A rota fechada fica guardada em `localStorage` pelo id (só no navegador, protegido para SSR).
- Nenhuma alteração no acesso aos dados: a leitura de rotas já é pública.
