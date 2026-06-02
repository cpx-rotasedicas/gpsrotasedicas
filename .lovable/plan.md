## Ajustes no escopo

### 1. Mapas não são gratuitos
- Remover qualquer menção a "gratuito" / "grátis" nos textos (home, página `/mapas`, meta description de `mapas.tsx`).
- Em `MapCard.tsx`: adicionar um campo/área de preço ou badge "Pago" (sem valor fixo, apenas indicar que é um serviço pago — confirmar abaixo se prefere mostrar valor ou só "Consulte").
- Atualizar o subtítulo da hero/CTA da home para não prometer downloads gratuitos.

### 2. Página `/mapas` — botão "Saiba mais"
- Em `MapCard.tsx`, trocar o botão **"Baixar Mapa"** (com ícone `Download`) por **"Saiba mais"** (ícone `ArrowRight` ou `Info`).
- Ao clicar: por enquanto, abre um `Dialog` (modal) com detalhes do mapa (região, países, versão, compatibilidade, observação "Entre em contato para adquirir") + botão secundário "Falar no contato" que leva para `/contato`. Sem toast de "em breve".

### 3. Dicas & Tutoriais → Blog real
Transformar `/dicas` em um blog de verdade, com páginas individuais e conteúdo já redigido.

**Estrutura de rotas:**
```
src/routes/dicas.tsx           → listagem (cards do blog)
src/routes/dicas.$slug.tsx     → página do post (artigo completo)
```

**Mudanças no conteúdo (`src/data/tips.ts` → vira `posts.ts` com corpo do artigo):**
- **Remover**: "Como atualizar seu GPS em 5 passos".
- **Editar "Resolvendo o Ghost Touch"**: reescrever para orientar o usuário a **encaminhar o GPS para a Garmin** para troca da tela, explicando sintomas, riscos de tentar consertar por conta própria e como acionar o suporte oficial (link para `support.garmin.com`).
- **Manter e expandir com texto completo (3–6 parágrafos cada)** os demais posts:
  - Dicas para GPS em climas frios
  - Manutenção preventiva do seu GPS
  - Como instalar mapas customizados
  - Configurações recomendadas para viagens
- **Adicionar 1–2 posts novos** para o blog ficar mais robusto, ex.: "Diferença entre mapas originais e customizados" e "Cuidados ao usar GPS em viagens longas de moto".

**Página do post (`dicas.$slug.tsx`):**
- Hero com título, categoria, data, tempo de leitura.
- Corpo do artigo em prosa (HTML semântico, `prose`/tipografia consistente com o design system).
- CTA final: "Veja outros posts" e link para `/contato`.
- `head()` próprio com title/description/og:* por post.

**Listagem (`dicas.tsx`):**
- `TipCard` passa a ser `PostCard`: clicar leva para `/dicas/{slug}` (link real, não toast).
- Manter o grid responsivo atual.

### 4. Ajustes de SEO/coerência
- Sitemap (`sitemap[.]xml.ts`): incluir cada post `/dicas/{slug}`.
- Meta da home: remover "gratuito".
- FAQ (`faq.ts`): manter — já está coerente.

## Pergunta antes de implementar

- **Preço dos mapas**: prefere mostrar **valor fixo por região** (ex.: "R$ 49"), apenas um badge **"Pago"** sem valor, ou **"Consulte valores no contato"**?

Posso seguir com "Consulte valores no contato" como padrão se não houver preferência.
