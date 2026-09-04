# Duas opções de download do POI de Radar (ícones grandes e pequenos)

## O que muda para o usuário

Na página `/poi-radar`, o bloco de download deixa de ter um botão único e passa a ter um quadro com **2 opções**:

1. **Radares com ícones grandes (XT e XT2)** — arquivo `Radar_72px.gpi` (~2,9 MB)
2. **Radares com ícones pequenos (GPS mais antigos)** — arquivo `Radar_24px.gpi` (~2,9 MB)

Cada opção exibe a **data da última atualização** do arquivo (data de modificação lida do armazenamento no momento da geração do link).

Abaixo das opções, um quadro de **AVISO** em destaque (laranja, mesmo estilo do aviso já existente na página):

> Os GPS mais antigos não aceitam os arquivos com ícone grande; já os mais novos e modernos, tipo da linha XT, aceitam formatos maiores.

Regra de uso: **só é permitido um download por vez** — enquanto um arquivo está sendo gerado/baixado, o outro botão fica desabilitado.

A proteção continua igual: só membros logados conseguem baixar; visitante vê o convite de cadastro.

## Por trás (técnico)

1. **Arquivos no backend (bucket privado `poi-files`)**:
   - Apagar o arquivo antigo `radar/POI_Radar_Brasil.gpi` do bucket.
   - Enviar os dois novos arquivos enviados pelo usuário: `radar/Radar_72px.gpi` e `radar/Radar_24px.gpi`.
2. **`src/lib/poiFiles.functions.ts`**: `signPoiRadarFile` passa a receber a variante (`"72px" | "24px"`), validada com zod, e devolve a URL assinada (2 min) do arquivo correspondente, junto com a data de última atualização do arquivo (metadado `updated_at` do storage). Continua exigindo login no servidor.
3. **`src/routes/poi-radar.tsx`**:
   - Substituir o botão único por um quadro com 2 cards de opção (título, público-alvo, nome/tamanho do arquivo e botão de download).
   - Estado `downloading: "72px" | "24px" | null` — enquanto um download está em andamento, o outro botão fica desabilitado (um download por vez).
   - Incluir o quadro de AVISO logo abaixo das opções.
   - Ajustar o passo a passo de instalação para mencionar os dois nomes de arquivo.
4. **Validação**: `bun run build` e conferência da página no preview (logado e deslogado).
