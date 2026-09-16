# Corrigir o fundo da animação SOS

## Objetivo
Fazer a animação se integrar ao fundo de cada página, sem quadro branco, bege ou qualquer contorno colorido ao redor do mapa após o botão ser acionado.

## Alterações
- Remover do vídeo toda a área de fundo ao redor do mapa, preservando somente o botão SOS, o mapa do Brasil, as ondas de rádio e os marcadores.
- Refinar a transparência nas bordas do mapa e dos efeitos para evitar halos brancos ou coloridos.
- Manter a animação automática, contínua, silenciosa e com o mesmo conteúdo atual.
- Usar a versão transparente nas duas exibições: página principal e página SOS Motociclistas.
- Manter a imagem estática acessível para pessoas que desativam animações, também sem um quadro destoante.

## Validação
- Conferir momentos antes e depois do acionamento do botão para garantir que não surja nenhuma moldura ou cor de fundo.
- Verificar nas duas páginas, em computador e celular, que a área externa acompanha visualmente o fundo da seção.
- Confirmar reprodução automática, repetição contínua e ausência de erros.

## Detalhes técnicos
A correção será feita criando um vídeo WebM com canal alfa real e tratamento de bordas. O MP4 atual ficará apenas como alternativa para navegadores sem transparência, com tratamento visual para não exibir o quadro branco.
