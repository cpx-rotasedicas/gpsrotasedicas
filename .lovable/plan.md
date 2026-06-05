# Plano: Comunidade GPS Rotas com login Google, edição e IA

Implementação em 4 blocos. Confirme antes de eu seguir.

## 1. Autenticação Google + perfis de comunidade

- Ativar Sign in with Google (Lovable Cloud managed).
- Criar tabela `profiles` (id = auth.users.id, display_name, avatar_url, bio) + trigger para auto-criar no signup.
- Adicionar coluna `user_id uuid` em `routes` e `route_comments` (referência a auth.users) para identificar o autor.
- RLS atualizada:
  - `routes`: SELECT público; INSERT só autenticado (user_id = auth.uid()); UPDATE/DELETE só pelo dono.
  - `route_comments`: SELECT público; INSERT só autenticado.
  - `profiles`: SELECT público; UPDATE só pelo dono.
- Página `/auth` com botão "Entrar com Google" + página `/comunidade` listando usuários (avatar, nome, nº de rotas, nº de comentários).
- Header mostra avatar + menu (Meu perfil / Sair) quando logado.

## 2. Upload protegido + extração via IA

- Botões "Enviar rota" e "Baixar .gpx" exigem login (caso contrário abrem modal "Entrar com Google").
- No upload do `.gpx`:
  1. Parse client-side do XML para extrair pontos (lat/lon/ele).
  2. Calcular automaticamente:
     - **Distância** (Haversine somando segmentos) → `distance_km`
     - **Elevação** (ganho acumulado) → `elevation_m`
     - **Bounding box** + ponto inicial/final
  3. Gerar **imagem estática do trajeto** via **Google Static Maps API** desenhando o polyline da rota (requer `GOOGLE_MAPS_API_KEY` como secret — vou pedir depois de aprovar o plano). Salva em `gpx-files/photos/{slug}.png` e vira a foto da rota.
  4. Chamar **Lovable AI** (`google/gemini-3-flash-preview`) passando coordenadas-chave + reverse geocoding para identificar **locais importantes** (cidades/POIs por onde a rota passa) → texto pré-preenchido em `description`.
- Todos os campos ficam pré-preenchidos e editáveis no formulário antes de salvar.
- Usuário ainda pode subir foto própria que substitui a gerada.

## 3. Edição da rota pelo autor

- Em `/rotas/$slug`: se `route.user_id === auth.user.id`, mostrar botão **Editar**.
- Dialog de edição com title, description, region, difficulty, distance_km, elevation_m e troca de foto.
- Server function `updateRoute` validando ownership (RLS reforça).

## 4. UX de fotos e comentários

- Foto do card: clique abre **Dialog com imagem ampliada** (lightbox simples).
- Em cada card e na página de detalhe: ícone `MessageSquare` com **contador de comentários** (subquery `count` no select).
- Clique no ícone do card rola até / abre a seção de comentários da rota.

## Detalhes técnicos

- Migração SQL única com: tabela `profiles`, colunas `user_id`, novas policies, trigger `handle_new_user`, GRANTs.
- Cliente: `supabase.auth.signInWithOAuth({provider: 'google'})` via helper `lovable.auth` (Cloud managed).
- Static Maps URL: `https://maps.googleapis.com/maps/api/staticmap?size=800x500&path=enc:{polyline}&key=...` — encode via algoritmo polyline padrão.
- Lovable AI: prompt curto com lista de coordenadas amostradas (max ~10 pontos) pedindo JSON `{places: string[], summary: string}`.
- Rotas existentes (sem `user_id`) ficam visíveis mas não editáveis.

## Pergunta antes de começar

Preciso do **Google Maps Static API key** (para gerar a imagem do trajeto). Posso seguir e te peço a key na hora certa, OK? Ou prefere pular a imagem automática e deixar só foto enviada pelo usuário?
