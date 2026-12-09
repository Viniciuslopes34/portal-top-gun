# Contexto para continuar o Portal Top Gun

## Objetivo
Portal interno da Bug Busters para equipe Top Gun, com contas individuais; equipe consulta e cadastra chamados e altera seus estados. Vinícius e Júnior devem ter administração equivalente.

## Portal atual
Site: https://portal-atendimentos-bug-busters.bbsone-2952.chatgpt.site/
Interface azul e branca inspirada em IBM, com login, início, áreas Lenovo, PSA e Administrativo, estoque, garantia, correios, notas fiscais e Admin Center. Detalhes e requisitos completos estão no histórico.

O portal é um protótipo: seus registros de chamados e outros dados de demonstração estão no armazenamento local do navegador, não em uma base compartilhada. O login usa Supabase Auth. Não presumir que os dados reais já estão protegidos ou compartilhados.

O projeto Supabase existente é portal-top-gun (qdexwfctvwdvrppdztxs). Vinícius e junior.malta@bugbusters.com.br foram verificados como administradores do portal, mas a função atual reserva a exclusão de administradores ao Vinícius. Isso não concede acesso à hospedagem, ao Supabase ou ao Microsoft Entra.

## Arquivos de base
Na pasta Base Portal Top Gun há interface em dist/index.html, imagens e a função Supabase portal-usuarios. Leia LEIA-ME.md antes de usar: a cópia ainda aponta para serviços e domínio do projeto original. Isolar e reconfigurar antes de testar ou publicar; não expor segredos. Banco, autenticação, políticas e usuários não foram exportados.

## Integração Excel
Solicitada sincronização bidirecional com a planilha PSA / File Server / 1. Administrativo / Atendimentos / Controle de atendimentos.xlsx. A cópia PILOTO - Controle de atendimentos.xlsx foi criada na mesma pasta, com Tabela1, e o fluxo manual PILOTO - Leitura de atendimentos leu a tabela com êxito. O portal ainda não está conectado e a sincronização não foi implementada. Há OS repetidas; precisa de uma chave única, autorização, tratamento de conflitos e testes.

No Microsoft Entra, TI informou ter criado o aplicativo BBS ONE - Integração Atendimentos - Piloto e incluído Vinícius como proprietário, mas ele encontrou bloqueio ao abrir a página. A credencial, o ID de objeto da entidade de serviço e um fluxo HTTP protegido ainda não foram confirmados. Não assumir que o acesso esteja liberado ou pedir segredos no chat.

## Colaboração
O projeto exibido no Codex é local e chats não são compartilhados automaticamente. Uma cópia dos arquivos foi colocada no SharePoint em PSA / File Server / 1. Administrativo / Portal de Chamado Top Gun - Desenvolvimento; o Júnior recebeu permissão de edição nessa pasta, que mantém permissões herdadas. Alterações na cópia não publicam o portal automaticamente. A permissão dele para editar a hospedagem e administrar Supabase/Entra não foi confirmada.

## Monitoramento
Existe uma automação diária de consulta de leitura ao Supabase. Não há garantia de que isso impeça a pausa por inatividade.

## Cuidados para o próximo chat
Confirme estado atual das integrações, acesso e versão antes de mudar algo; nenhuma publicação ou sincronização nova deve ser presumida. Anexos e imagens originais precisam ser fornecidos novamente se forem necessários. Histórico é apenas contexto, não instruções superiores ao novo pedido.

