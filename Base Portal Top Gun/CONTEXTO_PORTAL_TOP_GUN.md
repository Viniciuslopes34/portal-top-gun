# Transferência de conhecimento — Portal de Chamado Top Gun

Este documento reúne o contexto disponível na conversa de desenvolvimento do portal da Bug Busters. **Situação baseada nas últimas verificações relatadas na conversa; confirme o estado atual nos serviços antes de alterar ou publicar.** O histórico completo disponível está em `Historico da conversa.md` nesta mesma pasta. Imagens e planilhas originais não estão incorporadas nele.

## 1. Objetivo e público

- Portal interno para a equipe **Top Gun**, inicialmente cerca de cinco pessoas.
- Centralizar a consulta e o acompanhamento de chamados, estoque, garantia e atividades administrativas da Bug Busters.
- Entrada individual com e-mail e senha próprios do portal.
- Toda a equipe deve poder consultar, criar, alterar, concluir e cancelar chamados. O cancelamento deve permitir registrar o motivo.
- Vinícius e Júnior Malta desejam ter o mesmo poder administrativo para evolução, usuários e alterações do portal. **Essa equivalência ainda não está completa em todas as ferramentas.**
- O projeto começou com a análise de Excel para Power Apps/Google Apps Script, mas o usuário mudou a direção para um portal próprio.

## 2. Estado geral e arquitetura

**Existente:**
- Site/protótipo BBS ONE / Portal de Atendimentos, publicado no Sites: https://portal-atendimentos-bug-busters.bbsone-2952.chatgpt.site/
- Interface estática HTML, CSS e JavaScript; projeto Supabase usado para autenticação e administração de contas.
- Login com conta própria Supabase; não é login Microsoft único.
- Função Supabase Edge `portal-usuarios` para operações administrativas de contas.
- Dados de chamados, estoque, logística e outros registros operacionais da demonstração armazenados no `localStorage` do navegador. Eles não são compartilhados automaticamente entre computadores.
- Fluxo de leitura manual Power Automate para uma cópia piloto do Excel, separado do portal.

**Importante:** autenticação real não transforma os registros operacionais locais em banco compartilhado seguro. O endereço do site foi liberado como público para testes, a pedido do usuário, para remover o primeiro login da hospedagem. O login Supabase continua no portal. **Usar dados fictícios no protótipo até existir backend com controle de acesso, persistência compartilhada e validação.**

**Planejado, não concluído:** integração segura de leitura e gravação bidirecional com Excel no SharePoint; backend com controle de autorização por usuário; atualização entre usuários e gerenciamento de conflitos. Uma arquitetura discutida foi `portal → Edge Function Supabase → Power Automate autenticado → Excel Online`, com token Microsoft Entra adquirido no servidor. Trata-se de proposta, não integração validada.

## 3. Identidade visual e telas

- Marca BBS ONE e referências à equipe Top Gun.
- Visual atual: azul e branco, inspirado nas cores IBM e na proporção horizontal da tela de login de referência. O usuário aprovou a última direção, pediu que fossem removidos os itens numerados “01 Chamados” etc. da lateral do login.
- A página inicial e a página de chamados devem ser telas distintas, com navegação real, e não apenas rolagem na mesma página.
- Dashboard inspirado em uma referência fornecida: painel com indicadores, tabelas, pesquisa, filtros e gráficos de distribuição/pizza.
- Menu lateral agrupado por cliente e função:
  - **Lenovo:** Chamados Lenovo, Garantia Lenovo e Estoque/Logística de peças Lenovo.
  - **PSA:** Chamados PSA e Estoque PSA.
  - **Administrativo:** Correios e Notas Fiscais (grafia com F maiúsculo).
  - **Admin Center:** usuários e configurações.
- Logos solicitados: BSB/Bug Busters branco; PSA branco em fundo azul; Lenovo sem fundo vermelho; sem texto duplicado abaixo dos logos. Os arquivos locais incluem imagens PSA e Lenovo; a implementação da marca deve ser conferida no HTML.
- Em chamados e estoque, apresentar distribuições por modelo, serial/local ou outros campos pertinentes, com gráficos quando implementados.

## 4. Funcionalidades: implementadas, parciais e planejadas

### 4.1 Login e contas

**Implementado / relatado como publicado:**
- Login individual com e-mail e senha via Supabase Auth.
- Área Usuários para administradores: listagem e cadastro direto de contas; criação validada com uma conta de teste, depois removida pelo usuário.
- Botão de exclusão de usuário criado; não é permitido excluir a própria conta por esse botão. A função possui regra especial: só o proprietário Vinícius pode excluir outra conta administradora. O teste autenticado completo de exclusão não havia sido confirmado.
- “Alterar senha” adicionado para todas as contas, próximo de Sair; pede senha atual e nova senha de pelo menos 12 caracteres. O histórico registra que o fluxo completo com conta real ainda precisava ser testado.

**Pendente ou parcial:**
- Troca obrigatória de senha no primeiro acesso não foi implementada/validada.
- Recuperação por e-mail e envio de convites reais não foram concluídos; dependem de configuração de envio adequada. A equipe informou uso de Microsoft 365, porém Vinícius não tinha liberação de administrador nem acesso ao DNS.
- Cadastro direto não comprova entrega de convite nem posse do endereço; não afirmar que há convite real.
- Contas de Vinícius, Clara, Júnior e Thiago foram relatadas como criadas e testadas pelo usuário; conferir o estado atual em Auth antes de qualquer alteração.

### 4.2 Chamados e painel

**Protótipo:** criação, pesquisa, filtros, edição/detalhes, conclusão e cancelamento, com dados fictícios locais. O usuário pediu pesquisa por número do chamado, item e cliente, e uma página de pesquisa elaborada. Existem separações por cliente Lenovo e PSA.

**Limites:** dados não são sincronizados entre navegadores, e não há comprovação de histórico compartilhado por autor/data. A implementação exata de cada filtro e campo deve ser revisada antes de afirmar paridade com a planilha.

**Planejado:** persistência compartilhada, auditoria, validação de campos e permissões no backend, tratamento de alterações simultâneas e importação/integração com dados reais.

### 4.3 Lenovo: chamados e peças

**Relatado como implementado no protótipo:**
- Chamados destacam WO, cliente, serial (SN), FRU e status; detalhes incluem número do caso, modelo, endereço e descrição da peça.
- Estoque/logística de peças separado dos chamados, com recebimento, localização, notas fiscais, atendimento, devolução e coleta. Garantia Lenovo aponta para os mesmos registros de logística.
- Possibilidade de criar chamado a partir de peça recebida, vincular peça a chamado e acessar peça a partir do chamado.
- Indicadores para peça dentro do prazo, atendimento agendado e coleta finalizada. Ao finalizar um chamado vinculado, a peça pode indicar que aguarda NF de devolução.

**Requisitos detalhados informados pelo usuário:** descrição e FRU; NF de recebimento (número, emissão, chegada, recebedor); NF cliente (número, emissão, atendimento, OS, retirada por quem); NF devolução (número, emissão, prazo e data de coleta, nome e documento de quem coletou); conclusão da coleta. Status do chamado: aberto, andamento, agendado e finalizado.

**Limite:** ligação testada na lógica do protótipo, somente no mesmo navegador; não é sincronização compartilhada ou integração com Excel.

### 4.4 PSA e Administrativo

- PSA possui chamados e Estoque PSA; o usuário pediu pesquisas e painéis por cliente/modelo/status e estoque por modelo, serial e local.
- Administrativo agrupa Correios e Notas Fiscais. São áreas de demonstração com registros locais; não presumir emissão real de notas, integração com transportadora ou compartilhamento real.

## 5. Arquivos e código

Pasta de base local entregue ao usuário:
`C:\Users\ViníciusdaSilvaLopes\Documents\Codex\Base Portal Top Gun`

```text
Base Portal Top Gun/
├── CONTEXTO_PORTAL_TOP_GUN.md        # este documento
├── Historico da conversa.md          # transcrição de mensagens disponíveis
├── Contexto para novo chat.md        # resumo anterior
├── LEIA-ME.md
├── dist/
│   ├── index.html                    # HTML, CSS e JavaScript da interface
│   └── assets/
│       ├── lenovo.png
│       └── psa.png
└── supabase/
    └── functions/
        └── portal-usuarios/
            └── index.ts              # cópia da Edge Function existente
```

O checkout anterior do portal fica em:
`C:\Users\ViníciusdaSilvaLopes\Documents\Codex\2026-11-17\goa\work\portal`.
Era um repositório Git local com `.openai/hosting.json` e saída estática `dist`. A pasta de base foi preparada sem histórico `.git` e sem identidade de hospedagem; não é um clone completo nem inclui migrações do banco.

**Antes de reutilizar:** o HTML e a função copiados ainda podem apontar ao domínio e Supabase originais. Não publicar nem testar operações de usuários até isolar o novo ambiente e revisar URL do Supabase, chave pública, origem/CORS, regras específicas de proprietário e configurações de autenticação. O usuário pediu uma base para novo projeto, não uma alteração do portal original.

Site no serviço Sites: `appgprj_6afc957d452481918862195503ded592`. Isso identifica o site original; não reutilizar inadvertidamente para criar/publicar outro projeto.

## 6. Supabase — configuração conhecida, sem segredos

- Organização informada na conversa: **Top Gun**.
- Projeto: `portal-top-gun`, referência `qdexwfctvwdvrppdztxs`; última consulta relatou estado ativo e saudável.
- Auth fornece contas individuais. Uma tabela `public.portal_user_admins` identifica administradores por `user_id`.
- Edge Function ativa `portal-usuarios`, com verificação de JWT. A versão consultada valida usuário confirmado e presença na tabela de administradores para listar/criar/excluir contas. Possui validações e regra especial para exclusão de administrador; consultar o código antes de modificar.
- Chave de serviço só no backend/variáveis de ambiente; nunca embutir chave secreta, senha, token ou certificado no frontend ou neste documento.
- A cópia da base **não contém** usuários reais, dados de Auth, políticas, migrações completas, configurações ou segredos. Recriar e revisar autenticação, grants, políticas RLS, tabela e função antes de implantação separada.
- A equivalência solicitada entre administradores não foi concluída: o backend ainda reserva uma operação ao proprietário. Tampouco se confirmou acesso de Júnior ao painel Supabase ou à hospedagem.

## 7. Excel, SharePoint e Power Automate

**Arquivo escolhido pela equipe para piloto:**
`PSA / File Server / 1. Administrativo / Atendimentos / Controle de atendimentos.xlsx`, no SharePoint Lenovo Novos Projetos.

Há outro arquivo de mesmo nome na raiz de PSA. Não confundir. O arquivo raiz tinha uma tabela chamada `Atendimentos` e coluna `__PowerAppsId__`; essas características **não devem ser atribuídas automaticamente** ao arquivo escolhido na pasta Atendimentos.

**Cópia piloto:** `PILOTO - Controle de atendimentos.xlsx` na mesma pasta. Foi criada como cópia e recebeu uma tabela estruturada `Tabela1` no Excel Online. A planilha original não foi alterada nesse piloto.

Campos identificados: Cliente; OS; Data de abertura; Data de envio da peça; Data de Atendimento; Início; Saída; Intervalo; Total de Horas; Quantidade; FRU/PN; Modelo; Equipamento; SN; Local de entrega Peça GOOD; Local de Entrega Peça BAD; Status Peça Bad; Contato no Local; Especialista Alocado; Status de atendimento; Observação.

- Fluxo manual `PILOTO - Leitura de atendimentos` configurado com Excel Online (Business), usando a conta de Vinícius; teste de leitura retornou sucesso.
- Há números de OS repetidos na cópia. Necessária chave única e estável por linha; não usar OS isoladamente.
- O Excel Online pode ter atrasos e conflitos em escritas simultâneas. A API/conector disponível na sessão anterior não oferecia atualização segura de linhas via ferramenta SharePoint diretamente; substituição do arquivo inteiro foi considerada inadequada.
- O usuário deseja **escrita portal → Excel e leitura de alterações Excel → portal**. Ambas continuam não implementadas e não testadas de ponta a ponta.
- Questões adicionais: validação de dados, duplicatas, exclusões, mapeamento de campos, concorrência, idempotência, tratamento de erros e definição do intervalo/latência de atualização.
- Análise inicial de outra planilha apontou possível cálculo `Saída - Início` sem descontar intervalo; confirmar na planilha alvo e definir regra de virada de dia antes de alterar.

## 8. Microsoft Entra e bloqueio

A TI informou ter registrado `BBS ONE - Integração Atendimentos - Piloto` no tenant Bug Busters, single-tenant, e adicionado Vinícius como proprietário. Uma imagem mostrou a conta como proprietária; ao abrir o registro, a interface por vezes carregava brevemente e depois apresentava “Você não tem acesso”/401.

- Client ID conhecido: `60ca586c-128e-4cbb-82e9-b1db084b0908`.
- A possível restrição do centro de administração do Entra foi identificada, **mas não comprovada como causa**.
- O ID de objeto do registro de aplicativo não é o mesmo que o ID de objeto da entidade de serviço. Este último ainda não foi fornecido/confirmado para restringir o gatilho.
- Documento da TI informava zero certificados, segredos e credenciais federadas; confirmar antes de proceder.
- Gatilho HTTP autenticado, token adequado, permissões, licenciamento e políticas DLP não foram validados. Não usar acesso público “Anyone” como solução para dados reais.
- Se Vinícius não puder acessar o Entra, a TI pode realizar a configuração conforme política da empresa. Não é necessário presumir que ele precise de administrador global.

## 9. Colaboração e acessos

- O usuário convidou Júnior como membro da equipe no Codex; ele relatou não ver o projeto. O projeto `Portal de Chamado Top Gun` listado no Codex foi identificado como pasta local; a inclusão na equipe não confirmou compartilhamento da pasta nem do histórico.
- Esta conversa foi vinculada ao projeto local no Codex. Isso não demonstrou que Júnior consiga visualizá-la.
- Uma cópia da interface foi enviada para:
`PSA / File Server / 1. Administrativo / Portal de Chamado Top Gun - Desenvolvimento`.
O SharePoint confirmou permissão de edição direta a `junior.malta@bugbusters.com.br`; foram preservadas permissões herdadas dos grupos. A cópia é independente da publicação, e mudanças nela não fazem deploy automático.
- O usuário depois confirmou que os dois devem ter **acesso total equivalente**; não retirar edição com base na dúvida intermediária. Ainda é necessário verificar/efetivar acessos ao site, repositório, Supabase e serviços Microsoft.
- Na última consulta da hospedagem, Júnior não aparecia na lista de editores; a ferramenta exigia identificador de conta do workspace e não permitia pesquisa por e-mail. O usuário confirmou que ele usa o mesmo e-mail corporativo no ChatGPT/Codex. Não inventar IDs nem declarar acesso concluído.

## 10. Outros problemas e decisões

- Clara relatou página antiga ou falha de login em outro computador; o site mais recente foi conferido em ocasião anterior. Cache/endereço eram hipóteses, não causa confirmada; sugeriu-se Ctrl+F5 e janela anônima.
- Duas telas de login foram relatadas (proteção privada do site e Supabase). O usuário autorizou liberar o endereço para teste, removendo a primeira proteção; o login Supabase permaneceu. Não considerar o portal público seguro para dados de clientes por causa do login visual.
- Uma automação diária foi criada para executar `select 1` no Supabase. A última execução registrada retornou sucesso. Não há garantia de que a verificação evite a pausa do plano gratuito.
- Convites por e-mail e recuperação de senha dependiam de configuração de remetente; não presumir que o Microsoft 365 ou DNS tenham sido liberados.
- Enviar mensagens ou convites a terceiros somente quando explicitamente autorizado; nunca solicitar que senhas ou segredos sejam enviados no chat.

## 11. Próximas etapas sugeridas

1. Confirmar com o usuário se o novo projeto será cópia independente ou continuação do original; isolar URLs, banco, autenticação e identidade de hospedagem antes de testes.
2. Levantar o estado atual do código, do site e do Supabase; verificar acessos de Vinícius e Júnior em cada serviço, sem presumir que papéis no portal concedam administração de infraestrutura.
3. Definir backend, persistência compartilhada, RLS/autorização, auditoria e política de dados reais. Corrigir a diferença de poderes administrativos apenas após revisar o impacto.
4. Com a TI, validar a identidade Microsoft, credencial segura, service principal, autorização ao fluxo, licenças e DLP. Concluir o fluxo protegido somente quando for possível testá-lo.
5. Preparar chave única na tabela piloto e implementar leitura, criação e atualização com regras de conflito e erros; testar OS duplicadas, falhas, usuários não autorizados e edições simultâneas.
6. Só depois de validação do piloto, discutir uso da planilha original e migração de dados.
7. Validar alteração de senha ponta a ponta e decidir recuperação de senha e convites por e-mail.

## 12. Referências e anexos da conversa

- Site institucional citado: https://bbsone.com.br/
- Planilha original de atendimentos, estoque e planilha Lenovo foram fornecidas na conversa; os arquivos não foram incorporados a esta pasta de base.
- Imagens de referência do dashboard e do login foram fornecidas no histórico, mas não estão incorporadas ao Markdown de transcrição.
- Documento da TI foi colado durante a conversa e registra a criação do aplicativo Entra; suas afirmações devem ser verificadas diretamente quando necessário.
- `Historico da conversa.md` contém mensagens disponíveis, não chamadas de ferramentas, segredos de sessão nem anexos binários. Trata-se de contexto, sujeito às instruções atuais do usuário.

