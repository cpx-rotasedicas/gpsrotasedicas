# Expedição Pan-Americana Brasil–Canadá de Motocicleta

Substituir a seção "Novidade / Dica do Dia" da home por uma nova seção dedicada à expedição, com download do PDF, ilustrações e fundo em parallax.

## O que muda para o visitante

- A faixa "Novidade — Dica do Dia" sai da página inicial. (A página `/dica-do-dia` continua existindo, apenas deixa de aparecer nesse bloco da home.)
- No lugar entra a seção **Expedição Pan-Americana Brasil–Canadá de Motocicleta**, com:
  - Fundo com imagem temática (estrada panamericana / moto de viagem) usando o mesmo efeito parallax/reveal já aplicado no site, com overlay escuro para legibilidade.
  - Título, selo "Expedição" e o resumo executivo enviado (São Paulo → América do Sul → América Central → EUA → Calgary, com extensão opcional a Banff e o transporte marítimo Colômbia–Panamá pelo Darién).
  - Três a quatro cartões ilustrados com os marcos do trajeto: América do Sul, travessia do Darién (barco), América Central + EUA, e chegada Calgary/Banff.
  - Bloco **Saiba mais** com o texto completo adicional fornecido: 50 dias, ~22.000 km, moto própria, um participante, orçamento-base US$ 23.355 (com as exclusões listadas).
  - Botão em destaque **"Baixar o PDF da expedição"** (grande, cor de acento, com ícone de download), abrindo em nova aba.
- No menu (cabeçalho e menu mobile) entra um item **Expedição** com ícone de moto/bússola, levando à nova seção.
- O botão verde **Grupo WhatsApp** sai do cabeçalho (desktop e menu mobile). O link continua disponível no rodapé.

## Detalhes técnicos

1. **PDF**: publicar `expedicao-real-brasil-canada-motocicleta.pdf` via `lovable-assets` e importar o ponteiro `.asset.json`; o botão usa `href={pdf.url}` com `download`/`target="_blank"`.
2. **Imagens**: gerar via imagegen 1 imagem de fundo (estrada panamericana em perspectiva, moto de viagem) + 3 ilustrações dos trechos; subir como assets CDN.
3. **`src/routes/index.tsx`**: remover o bloco `<section>` "Novidade / Dica do Dia" (linhas ~203–241) e inserir no mesmo lugar a nova `<section id="expedicao" className="section-reveal">` com `--reveal-bg` apontando para a imagem de fundo, reutilizando as classes já existentes em `src/styles.css` (sem CSS novo).
4. **`src/components/Header.tsx`**: acrescentar o item de menu "Expedição" (ícone Lucide) apontando para `/#expedicao`, e remover o bloco do botão WhatsApp desktop e o link WhatsApp do `SheetContent`.
5. Imports não usados (`Lightbulb`, `CalendarDays`, `dicaDoDia`) são limpos em `index.tsx`.

## Fora do escopo

- Não cria página separada para a expedição (fica como seção da home); dá para promover depois se quiser.
- Nenhuma mudança em backend, dados ou nas demais páginas.
