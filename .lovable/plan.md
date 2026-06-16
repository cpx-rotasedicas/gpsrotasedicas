## Plano: Cabeçalho desktop igual ao mobile

### Objetivo
Fazer o cabeçalho na versão desktop exibir apenas a logo ampliada (sem textos), exatamente como está no mobile.

### Mudanças no `src/components/Header.tsx`
1. Remover o bloco desktop atual:
   - Remover a imagem `logo` (favgps.png) com classe `hidden md:block`
   - Remover os textos "GPS Rotas" e "Dicas · Atualizações" com classe `hidden md:flex`
2. Remover a classe `md:hidden` da imagem mobile (`logoMobile` / logo33.png) para que ela apareça em todos os breakpoints
3. Remover o import não utilizado `logo` se ficar sem uso
4. Verificar build TypeScript

### Resultado esperado
Desktop e mobile exibem a mesma logo ampliada (logo33.png) sem textos ao lado.