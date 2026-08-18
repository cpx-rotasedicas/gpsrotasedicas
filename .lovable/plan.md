# Remover o ScrollIndicator

## Objetivo
Excluir o componente de indicador de scroll lateral (`ScrollIndicator`) do aplicativo, já que ele não está ficando visível como desejado e o usuário optou por removê-lo.

## Passos

1. **Remover o componente da árvore de rotas**
   - Em `src/routes/__root.tsx`, remover o import de `ScrollIndicator` e a chamada `<ScrollIndicator />` dentro de `RootComponent`.

2. **Excluir o arquivo do componente**
   - Remover `src/components/ScrollIndicator.tsx`.

3. **Limpeza de estilos (se necessário)**
   - Verificar `src/styles.css` para garantir que não haja regras de scrollbar criadas exclusivamente para o `ScrollIndicator`. As regras globais de scrollbar nativa, se existirem, podem ser mantidas ou ajustadas conforme o projeto.

4. **Validação**
   - Rodar o build para garantir que não há erros de importação ou referências órfãs.
   - Verificar visualmente que o indicador desapareceu em desktop e mobile.

## Arquivos envolvidos
- `src/routes/__root.tsx`
- `src/components/ScrollIndicator.tsx`
- `src/styles.css` (apenas para verificação)
