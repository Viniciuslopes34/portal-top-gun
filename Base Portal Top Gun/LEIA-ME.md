# Base do Portal Top Gun

Esta pasta reúne uma cópia dos arquivos existentes para servir de base a outro projeto.

- `dist/index.html`: interface, estilos e código JavaScript do portal.
- `dist/assets/`: imagens dos clientes.
- `supabase/functions/portal-usuarios/index.ts`: cópia do código da função que administra usuários no Supabase atual.

## Antes de utilizar em outro projeto

A interface e a função ainda fazem referência ao projeto Supabase, ao domínio e às configurações do portal original. Não publique nem teste operações de usuários nessa cópia sem primeiro trocar as referências e configurar um ambiente separado: ela pode operar sobre usuários do projeto original.

O código da função depende de uma tabela `public.portal_user_admins`, das contas do Supabase Auth, da configuração de segredos do servidor e das permissões existentes no projeto original. Esses recursos e seus dados não estão incluídos; precisam ser recriados e revisados no novo projeto. A função contém regras específicas da conta do proprietário, que também devem ser revistas.

Os chamados e demais registros exibidos na versão original são de demonstração e armazenados no navegador. A sincronização bidirecional com o Excel ainda não foi implementada. Os arquivos Excel e as credenciais privadas não foram copiados.

Esta pasta não contém o histórico Git, a identidade do site original nem dados de usuários. A cópia não atualiza automaticamente o site publicado.

