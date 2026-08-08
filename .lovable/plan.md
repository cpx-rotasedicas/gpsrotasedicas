# Reorganizar home: Guia do Viajante em 2º e Tracksource em último

## Objetivo
Reordenar as seções da página inicial para que o **Guia do Viajante** permaneça como segunda seção de conteúdo e o **Projeto Colaborativo (Tracksource)** passe a ser a última seção de conteúdo, antes do CTA final.

## Ordem resultante
1. Hero + Highlights
2. **Guia do Viajante** (já implementado)
3. Dica do Dia
4. Rotas GPX
5. **Projeto Colaborativo / Tracksource** (novo posicionamento)
6. CTA final

## Mudanças propostas

### 1. Mover o Tracksource para o final
- Remover o bloco `{/* TRACKSOURCE */}` da posição atual (logo após o Guia do Viajante).
- Inseri-lo depois da seção `{/* GPX ROUTES SECTION */}` e antes do `{/* CTA */}`.
- Preservar todo o conteúdo, imagem, textos e botões do Tracksource inalterados.

### 2. Ajustar contrastes vizinhos
- Como o CTA final já usa fundo gradiente primário, manter o card Tracksource com seu estilo atual (`bg-card`, bordas sutis e imagem) para criar alternância visual entre as seções.
- Não aplicar gradiente no Tracksource para evitar fundo azul seguido de fundo azul.

### 3. Manter consistência
- Não alterar textos, imagens, links ou dados.
- Não mexer em outras seções além da reordenação.

## Arquivos envolvidos
- `src/routes/index.tsx`: reordenar as seções.

## Verificação
- Build da aplicação para garantir que não há erros de sintaxe.
- Screenshot da home para confirmar a nova ordem das seções.
