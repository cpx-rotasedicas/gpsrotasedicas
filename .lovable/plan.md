## Prévia e download do arquivo no formulário "Enviar minha rota"

Adicionar, dentro do modal de envio, um bloco de verificação exibido logo após o usuário selecionar o arquivo `.gpx` ou `.kml`, para conferir se o arquivo correto foi escolhido antes de publicar.

### O que aparece após selecionar o arquivo

- Nome do arquivo, tamanho e formato detectado (GPX/KML).
- Resumo já calculado: distância (km), elevação (m) e nº de pontos.
- Botão **"Baixar arquivo selecionado"** — baixa exatamente o arquivo que o usuário escolheu no computador (o mesmo que será enviado), sem passar pelo servidor.
- Botão **"Trocar arquivo"** — limpa a seleção e permite escolher outro.

### Como funciona (técnico)

- Reaproveita o `File` já mantido no estado `file` do formulário.
- Cria uma URL local com `URL.createObjectURL(file)` e dispara `<a download={file.name}>` no clique — não faz upload nem chamada de rede.
- Faz `URL.revokeObjectURL()` ao trocar/limpar o arquivo ou desmontar o modal.
- Preserva toda a lógica atual: `handleFile`, parsing GPX/KML, extração de imagem/lugares e `onSubmit`.

### Arquivo alterado

- `src/routes/rotas.index.tsx` — dentro do componente do modal de upload, logo abaixo do `<Input type="file">`, renderizar o bloco de prévia quando `file` estiver definido.

### Fora do escopo

- Alterar o fluxo de envio, validações de tamanho, ou os botões de download das rotas já publicadas (esses já funcionam para autenticados e anônimos).
- Renderizar mapa/preview visual da trajetória no modal.
