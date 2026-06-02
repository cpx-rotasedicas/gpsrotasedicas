## Visão geral

Site moderno, responsivo, em português, com a paleta do logo (azul #0066CC + laranja #FF9500). Build totalmente em frontend (sem backend nesta fase). Logo enviada será usada no header e footer como asset.

## Estrutura de rotas (TanStack Start)

Cada seção vira uma rota própria — melhor SEO e cada página com `head()` próprio (title, description, og:*):

```
src/routes/
  __root.tsx        → shell + header + footer
  index.tsx         → Home (hero + destaques de mapas, dicas e CTA)
  mapas.tsx         → Mapas para Download (grid completo + busca/filtros)
  dicas.tsx         → Dicas & Tutoriais (cards, sem páginas internas)
  modelos.tsx       → Modelos de GPS (cards comparativos)
  suporte.tsx       → FAQ (accordion) + links externos
  contato.tsx       → Formulário (apenas visual) + dados de contato
```

Navegação via `<Link>` do TanStack Router, com estados ativos.

## Design system (src/styles.css)

Tokens semânticos em oklch:
- `--primary` ≈ azul #0066CC
- `--accent` ≈ laranja #FF9500
- Gradientes sutis (`--gradient-hero`, `--gradient-primary`)
- Sombras suaves (`--shadow-card`, `--shadow-elegant`)
- Fonte: Inter (Google Fonts) via @import no styles.css
- Radius médio, espaçamento generoso, hover suaves

Modo claro como padrão; suporte a dark mode via variáveis já existentes.

## Componentes

Reaproveitar shadcn já instalado: Button, Card, Input, Textarea, Select, Accordion, Badge, Sheet (menu mobile). Ícones via `lucide-react` (MapPin, Download, Wrench, HelpCircle, Mail, etc.).

Componentes próprios:
- `Header.tsx` — logo + nav desktop + Sheet hambúrguer mobile
- `Footer.tsx` — logo, links rápidos, legais, copyright
- `MapCard.tsx` — região, versão, data, tamanho, compatibilidade, botão "Baixar" (placeholder com toast "Em breve")
- `TipCard.tsx` — ícone, título, descrição (sem link "Ler mais" ativo)
- `ModelCard.tsx` — modelo, specs, mapas compatíveis
- `Hero.tsx` — título, subtítulo, CTA, imagem de fundo gerada

## Conteúdo (dados estáticos)

Arrays TypeScript em `src/data/`:
- `maps.ts` — América do Sul, Central, Norte, Europa (Mapa Garmin 2027, datas, tamanhos fictícios, compatibilidade)
- `tips.ts` — 6 dicas listadas no brief
- `models.ts` — Garmin Navigator V, VI, Zumo XT, +1
- `faq.ts` — 6 perguntas do brief
- Links externos: Suporte Garmin EUA, etc.

## Funcionalidades

- **Downloads**: botões "Baixar Mapa" → toast "Disponível em breve" (placeholder)
- **Busca/filtros** em `/mapas`: campo de busca + Select por região (filtragem client-side)
- **Formulário** em `/contato`: validação visual com react-hook-form + zod, ao submeter mostra toast "Mensagem registrada (demo)"
- **FAQ**: Accordion shadcn
- **Menu mobile**: Sheet com itens de nav
- **Imagem hero**: gerada via imagegen (tema mapa/estrada/navegação)
- **Logo**: salva como Lovable Asset a partir do upload

## SEO

- `head()` por rota com title/description/og em português
- H1 único por página
- Alt em todas as imagens
- Sitemap (`sitemap[.]xml.ts`) + `robots.txt`
- JSON-LD WebSite na home

## Fora de escopo (fica para depois)

- Arquivos reais de mapas / downloads funcionais
- Backend do formulário (envio por email/DB)
- Páginas individuais de artigos de dicas
- Analytics
- Autenticação / área de usuário

## Detalhes técnicos

- Stack: TanStack Start + React 19 + Tailwind v4 (já configurado)
- Sem novas dependências além das já presentes (shadcn, lucide, react-hook-form, zod, sonner)
- Logo embutida via `lovable-assets create` a partir de `/mnt/user-uploads/logo_gps_rotas.png`
- Hero image gerada (1920x1080, estrada/mapa/GPS, tom azul)
