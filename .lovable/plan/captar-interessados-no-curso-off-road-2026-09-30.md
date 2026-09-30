# Captar interessados no Curso Off-Road

## O que será entregue
- Incluir na página do curso, em destaque perto do aviso “Em breve”, um formulário curto para nome, WhatsApp e e-mail, com consentimento explícito para contato sobre o curso.
- Ao enviar, salvar o interesse e mostrar a confirmação; depois abrir uma conversa no WhatsApp **+55 31 99981-1881** com mensagem pronta sobre o Curso Off-Road Kssim. Se a conversa não abrir, oferecer um botão para abri-la manualmente. A captura será considerada concluída somente após a confirmação do salvamento, não após o envio da mensagem no WhatsApp.
- Disponibilizar uma lista privada dos interessados, com data, dados de contato e origem da campanha, somente para uma conta autorizada. A lista não ficará acessível ao público nem aos demais membros.
- Preservar os botões de compartilhamento existentes e o aviso “Em breve”; não ativar matrícula nem cobrança.

## Detalhes técnicos
- Criar tabela de interessados no Lovable Cloud com permissões explícitas e proteção de acesso; permitir o envio público com validação no servidor, mas nunca leitura pública de contatos. Registrar consentimento e data; minimizar duplicatas por contato.
- Separar a autorização administrativa em tabela de papéis, com verificação no servidor, e atribuir acesso apenas à conta do responsável identificada de forma segura. Se ainda não houver uma conta responsável identificável, manter a lista bloqueada até essa autorização ser definida.
- Criar uma função de envio validada, com proteção básica contra abuso, e uma função de leitura restrita para a lista. O link `wa.me` apenas abre a conversa; não requer integração com WhatsApp Business nem envia mensagens automaticamente.
- Verificar em computador e celular o preenchimento real, a gravação, o destino do WhatsApp, a confirmação e o bloqueio de leitura sem autorização.
