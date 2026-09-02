# POI de Radar gratuito para membros

## O que muda para o usuário

1. **Na seção "Não tome mais multa por radar" (home)** entra um aviso em destaque:
   *"POI Gratuito para membros da comunidade."* — em faixa destacada, com um botão
   **"Baixar POI grátis"** que leva para a nova página de download.

2. **Nova página `/poi-radar`** com o download do arquivo `POI_Radar_Brasil.gpi`:
   - Visitante **não logado**: vê a explicação do que é o arquivo, como instalar no Garmin,
     e um botão **"Entrar para baixar"** (login Google já existente no site).
   - **Membro logado**: vê o botão **"Baixar POI de Radares (.gpi)"**, com tamanho do arquivo
     e data de atualização, mais o passo a passo de instalação e um CTA de WhatsApp
     para quem quiser ajuda.

3. O item também fica acessível pelo menu junto com os demais conteúdos de radar/POI.

## Como funciona por trás

- O arquivo enviado (`POI_Radar_Brasil.gpi`, ~3 MB) vai para um bucket **privado** no backend
  (`poi-files`), então o link direto não pode ser adivinhado nem indexado.
- Uma função de servidor `signPoiFile` valida que existe uma sessão autenticada
  (middleware de auth) e só então devolve uma URL assinada de curta duração (2 min).
  Sem login, a chamada retorna erro — a proteção é no servidor, não só na tela.
- A página `/poi-radar` usa o `useAuth` já existente para decidir entre
  "Entrar para baixar" e o botão de download.
- `head()` próprio na página (título, descrição, og:title/og:description) e inclusão no sitemap.
- Sem consumo de IA, sem novas dependências, usando os tokens de cor já existentes
  (azul `--gradient-primary`, verde WhatsApp `#22C55E`).
