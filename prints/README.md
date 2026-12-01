# Prints das telas — Nativa Coop

Gerado por `npm run prints` (não editar à mão). Telas de gestão em 1440×900; telas do produtor em 390×844 (celular). Descrições em `src/lib/telas-descricoes.ts`.

## Geral — páginas públicas e design

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [Geral-Landing-page.png](Geral-Landing-page.png) | Landing page | — | Tela | `/` | Público | 1440×900 (página inteira) | Página pública da cooperativa: apresentação da Nativa Coop, botões "Quero ser cooperado" e "Acessar o sistema", números da cooperativa (cooperados, municípios, produção da safra) e galeria de fotos. |
| [Geral-Login.png](Geral-Login.png) | Login | — | Tela | `/login` | Público | 1440×900 | Entrada do sistema: campos de CPF, CNPJ ou e-mail e senha, link "Esqueci minha senha" e acesso de demonstração com os três perfis (gestor, equipe operacional e agricultor). |
| [Geral-Design-system.png](Geral-Design-system.png) | Design system | — | Tela | `/design` | Público | 1440×900 (página inteira) | Guia do design system: paleta de cores com os códigos, tipografia e componentes usados nas telas (botões, campos, selos de situação, tabelas). |
| [Geral-Painel-de-gestao.png](Geral-Painel-de-gestao.png) | Painel de gestão | — | Tela | `/gestao` | Gestor | 1440×900 | Painel de gestão: indicadores (cooperados ativos, campanhas abertas, pedidos aguardando pagamento, insumos abaixo do mínimo, distribuições pendentes), lista "Precisa de atenção" e últimas movimentações de estoque. |
| [Geral-Inicio-do-produtor.png](Geral-Inicio-do-produtor.png) | Início do produtor | — | Tela | `/produtor` | Agricultor (produtor) | 390×844 (página inteira) | Tela inicial do produtor (celular): saudação com o nome e a quantidade de cotas, e atalhos para Meus pedidos, Campanhas abertas e Minhas propriedades. |

## RF01 — Gerenciar Cooperados

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF01-UC01.1-Cadastrar-Cooperado.png](RF01-UC01.1-Cadastrar-Cooperado.png) | Cadastrar Cooperado | UC01.1 | Tela | `/gestao/cooperados/nova` | Gestor | 1440×900 | Cadastro de cooperado: tipo de pessoa (física ou jurídica), nome ou razão social, CPF/CNPJ, telefone, endereço, quantidade de cotas (define o limite de insumos por campanha) e situação. |
| [RF01-UC01.1-Cadastrar-Cooperado-preenchido.png](RF01-UC01.1-Cadastrar-Cooperado-preenchido.png) | Cadastrar Cooperado | UC01.1 | Preenchida | `/gestao/cooperados/nova` | Gestor | 1440×900 (página inteira) | Cadastro de cooperado: tipo de pessoa (física ou jurídica), nome ou razão social, CPF/CNPJ, telefone, endereço, quantidade de cotas (define o limite de insumos por campanha) e situação. Capturada com o formulário preenchido com dados de exemplo. |
| [RF01-UC01.1-Cadastrar-Cooperado-excecao.png](RF01-UC01.1-Cadastrar-Cooperado-excecao.png) | Cadastrar Cooperado | UC01.1 | Exceção | `/gestao/cooperados/nova` | Gestor | 1440×900 (página inteira) | Cadastro de cooperado: tipo de pessoa (física ou jurídica), nome ou razão social, CPF/CNPJ, telefone, endereço, quantidade de cotas (define o limite de insumos por campanha) e situação. Fluxo de exceção: CPF inválido: o cadastro é recusado com mensagem de erro no campo. |
| [RF01-UC01.2-Editar-Cooperado.png](RF01-UC01.2-Editar-Cooperado.png) | Editar Cooperado | UC01.2 | Tela | `/gestao/cooperados/1/editar` | Gestor | 1440×900 | Edição do cooperado José Almeida: mesmo formulário do cadastro, com os dados atuais, e o botão "Revisar alterações". |
| [RF01-UC01.3-Consultar-Cooperado.png](RF01-UC01.3-Consultar-Cooperado.png) | Consultar Cooperado | UC01.3 | Tela | `/gestao/cooperados` | Gestor | 1440×900 | Consulta de cooperados: busca e filtros por tipo e situação, e tabela com nome, tipo, CPF/CNPJ, cotas, situação e link "Ver". |
| [RF01-UC01.3-Detalhe-do-Cooperado.png](RF01-UC01.3-Detalhe-do-Cooperado.png) | Detalhe do Cooperado | UC01.3 | Tela | `/gestao/cooperados/1` | Gestor | 1440×900 | Detalhe do cooperado José Almeida: dados cadastrais, situação e histórico de alterações de cotas, com os botões Voltar e Editar. |
| [RF01-UC01.3-Meus-dados-produtor.png](RF01-UC01.3-Meus-dados-produtor.png) | Meus dados (produtor) | UC01.3 | Tela | `/produtor/dados` | Agricultor (produtor) | 390×844 (página inteira) | Meus dados (produtor, celular): nome, CPF, telefone, endereço, cotas e situação, somente leitura, com aviso para procurar a cooperativa se precisar alterar. |

## RF02 — Gerenciar Propriedades

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF02-UC02.1-Cadastrar-Propriedade.png](RF02-UC02.1-Cadastrar-Propriedade.png) | Cadastrar Propriedade | UC02.1 | Tela | `/gestao/propriedades/nova` | Gestor | 1440×900 | Cadastro de propriedade: cooperado responsável, nome, endereço, município, área total em hectares e tipo de produção. |
| [RF02-UC02.1-Cadastrar-Propriedade-preenchido.png](RF02-UC02.1-Cadastrar-Propriedade-preenchido.png) | Cadastrar Propriedade | UC02.1 | Preenchida | `/gestao/propriedades/nova` | Gestor | 1440×900 (página inteira) | Cadastro de propriedade: cooperado responsável, nome, endereço, município, área total em hectares e tipo de produção. Capturada com o formulário preenchido com dados de exemplo. |
| [RF02-UC02.2-Editar-Propriedade.png](RF02-UC02.2-Editar-Propriedade.png) | Editar Propriedade | UC02.2 | Tela | `/gestao/propriedades/1/editar` | Gestor | 1440×900 | Edição da propriedade Sítio Esperança, com o formulário preenchido com os dados atuais. |
| [RF02-UC02.3-Consultar-Propriedade.png](RF02-UC02.3-Consultar-Propriedade.png) | Consultar Propriedade | UC02.3 | Tela | `/gestao/propriedades` | Gestor | 1440×900 | Consulta de propriedades: busca e filtros por município e cooperado, e tabela com as propriedades cadastradas. |
| [RF02-UC02.3-Detalhe-da-Propriedade.png](RF02-UC02.3-Detalhe-da-Propriedade.png) | Detalhe da Propriedade | UC02.3 | Tela | `/gestao/propriedades/1` | Gestor | 1440×900 | Detalhe da propriedade Sítio Esperança: cooperado, endereço, município, área total (42 ha) e tipo de produção. |
| [RF02-UC02.3-Minhas-propriedades-produtor.png](RF02-UC02.3-Minhas-propriedades-produtor.png) | Minhas propriedades (produtor) | UC02.3 | Tela | `/produtor/propriedades` | Agricultor (produtor) | 390×844 (página inteira) | Minhas propriedades (produtor, celular): propriedades do próprio produtor com município, área, produção e endereço, e botão "Ver o que posso produzir". |

## RF03 — Gerenciar Capacidade Produtiva

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF03-UC03.1-Registrar-Capacidade-Produtiva.png](RF03-UC03.1-Registrar-Capacidade-Produtiva.png) | Registrar Capacidade Produtiva | UC03.1 | Tela | `/gestao/capacidade/nova` | Gestor | 1440×900 | Registro de capacidade produtiva: propriedade, produto, quantidade, unidade de medida e período. |
| [RF03-UC03.1-Registrar-Capacidade-Produtiva-preenchido.png](RF03-UC03.1-Registrar-Capacidade-Produtiva-preenchido.png) | Registrar Capacidade Produtiva | UC03.1 | Preenchida | `/gestao/capacidade/nova` | Gestor | 1440×900 (página inteira) | Registro de capacidade produtiva: propriedade, produto, quantidade, unidade de medida e período. Capturada com o formulário preenchido com dados de exemplo. |
| [RF03-UC03.2-Editar-Capacidade-Produtiva.png](RF03-UC03.2-Editar-Capacidade-Produtiva.png) | Editar Capacidade Produtiva | UC03.2 | Tela | `/gestao/capacidade/1/editar` | Gestor | 1440×900 | Edição de um registro de capacidade produtiva (Soja – Sítio Esperança). |
| [RF03-UC03.3-Consultar-Capacidade-Produtiva.png](RF03-UC03.3-Consultar-Capacidade-Produtiva.png) | Consultar Capacidade Produtiva | UC03.3 | Tela | `/gestao/capacidade` | Gestor | 1440×900 | Consulta de capacidade produtiva: busca e filtros por cooperado, propriedade e unidade, botão "Limpar filtros", tabela com propriedade, produto, quantidade e período e contador de registros. |
| [RF03-UC03.3-Capacidade-produtiva-produtor.png](RF03-UC03.3-Capacidade-produtiva-produtor.png) | Capacidade produtiva (produtor) | UC03.3 | Tela | `/produtor/capacidade` | Agricultor (produtor) | 390×844 (página inteira) | O que posso produzir (produtor, celular): lista de produtos, quantidades, propriedade e período do próprio produtor, somente leitura. |

## RF04 — Gerenciar Campanhas de Compras

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF04-UC04.1-Criar-Campanha.png](RF04-UC04.1-Criar-Campanha.png) | Criar Campanha | UC04.1 | Tela | `/gestao/campanhas/nova` | Gestor | 1440×900 | Criação de campanha de compras: nome, datas de início e término, insumos com quantidade de referência e preço, e participantes. |
| [RF04-UC04.1-Criar-Campanha-preenchido.png](RF04-UC04.1-Criar-Campanha-preenchido.png) | Criar Campanha | UC04.1 | Preenchida | `/gestao/campanhas/nova` | Gestor | 1440×900 (página inteira) | Criação de campanha de compras: nome, datas de início e término, insumos com quantidade de referência e preço, e participantes. Capturada com o formulário preenchido com dados de exemplo. |
| [RF04-UC04.2-Editar-Campanha.png](RF04-UC04.2-Editar-Campanha.png) | Editar Campanha | UC04.2 | Tela | `/gestao/campanhas/4/editar` | Gestor | 1440×900 | Edição de uma campanha existente: dados, insumos e quantidade de referência. |
| [RF04-UC04.3-Consultar-Campanha.png](RF04-UC04.3-Consultar-Campanha.png) | Consultar Campanha | UC04.3 | Tela | `/gestao/campanhas` | Gestor | 1440×900 | Consulta de campanhas: busca por nome, filtro por situação (aberta, em consolidação, em compra, encerrada, cancelada) e por período (de/até, campanhas cujo intervalo cruza o período), botão "Limpar filtros", tabela com período, número de insumos e situação e contador de registros; sem resultados, mostra "Nenhuma campanha encontrada para os filtros informados.". |
| [RF04-UC04.3-Detalhe-da-Campanha.png](RF04-UC04.3-Detalhe-da-Campanha.png) | Detalhe da Campanha | UC04.3 | Tela | `/gestao/campanhas/1` | Gestor | 1440×900 | Detalhe da campanha Safra 2025/2026 – Plantio: período, situação (em compra) e insumos ofertados com preço unitário e quantidade de referência; ações Editar e Encerrar campanha. |
| [RF04-UC04.3-Campanhas-abertas-produtor.png](RF04-UC04.3-Campanhas-abertas-produtor.png) | Campanhas abertas (produtor) | UC04.3 | Tela | `/produtor/campanhas` | Agricultor (produtor) | 390×844 (página inteira) | Campanhas abertas (produtor, celular): campanhas disponíveis para consulta, com prazo e insumos; o pedido é registrado pela cooperativa. |

## RF05 — Gerenciar Pedidos de Insumos

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF05-UC05.1-Registrar-Pedido-de-Insumo.png](RF05-UC05.1-Registrar-Pedido-de-Insumo.png) | Registrar Pedido de Insumo | UC05.1 | Tela | `/gestao/pedidos/nova` | Gestor | 1440×900 | Registro de pedido de insumo: campanha aberta, cooperado e quantidade de cada insumo, respeitando o limite pelas cotas (RN10). |
| [RF05-UC05.1-Registrar-Pedido-de-Insumo-preenchido.png](RF05-UC05.1-Registrar-Pedido-de-Insumo-preenchido.png) | Registrar Pedido de Insumo | UC05.1 | Preenchida | `/gestao/pedidos/nova` | Gestor | 1440×900 (página inteira) | Registro de pedido de insumo: campanha aberta, cooperado e quantidade de cada insumo, respeitando o limite pelas cotas (RN10). Capturada com o formulário preenchido com dados de exemplo. |
| [RF05-UC05.1-Registrar-Pedido-de-Insumo-excecao.png](RF05-UC05.1-Registrar-Pedido-de-Insumo-excecao.png) | Registrar Pedido de Insumo | UC05.1 | Exceção | `/gestao/pedidos/nova` | Gestor | 1440×900 (página inteira) | Registro de pedido de insumo: campanha aberta, cooperado e quantidade de cada insumo, respeitando o limite pelas cotas (RN10). Fluxo de exceção: quantidade acima do limite pelas cotas do cooperado (RN10): o pedido é recusado. |
| [RF05-UC05.2-Consultar-Pedido-de-Insumo.png](RF05-UC05.2-Consultar-Pedido-de-Insumo.png) | Consultar Pedido de Insumo | UC05.2 | Tela | `/gestao/pedidos` | Gestor | 1440×900 | Consulta de pedidos de insumos: filtros por campanha, cooperado e situação, e tabela de pedidos. |
| [RF05-UC05.2-Detalhe-do-Pedido.png](RF05-UC05.2-Detalhe-do-Pedido.png) | Detalhe do Pedido | UC05.2 | Tela | `/gestao/pedidos/3` | Gestor | 1440×900 | Detalhe do pedido #3: cooperado, campanha, data, situação "Registrado" e avisos (pedido consolidado não pode ser editado; pagamento confirmado fora do sistema); botão Confirmar pagamento. |
| [RF05-UC05.2-Meus-pedidos-produtor.png](RF05-UC05.2-Meus-pedidos-produtor.png) | Meus pedidos (produtor) | UC05.2 | Tela | `/produtor/pedidos` | Agricultor (produtor) | 390×844 (página inteira) | Meus pedidos (produtor, celular): pedidos do próprio produtor com campanha, data, valor e situação (aguardando pagamento, aprovado e pago, entregue). |
| [RF05-UC05.3-Editar-Pedido-de-Insumo.png](RF05-UC05.3-Editar-Pedido-de-Insumo.png) | Editar Pedido de Insumo | UC05.3 | Tela | `/gestao/pedidos/13/editar` | Gestor | 1440×900 | Edição do pedido #13 enquanto ainda pode ser alterado: campanha, cooperado e quantidades. |

## RF06 — Gerenciar Compras Coletivas

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF06-UC06.1-Consolidar-Solicitacoes.png](RF06-UC06.1-Consolidar-Solicitacoes.png) | Consolidar Solicitações | UC06.1 | Tela | `/gestao/consolidacao/nova` | Gestor | 1440×900 | Consolidar solicitações (Equipe Operacional ou Gestor): escolhe a campanha em consolidação e vê, por insumo, o código, a descrição, a unidade de medida e os pedidos com quantidade solicitada e saldo pendente; as quantidades vêm preenchidas e podem ser reduzidas ou esvaziadas. Se não houver pedidos ou saldo, mostra o aviso correspondente. |
| [RF06-UC06.1-Consolidar-Solicitacoes-preenchido.png](RF06-UC06.1-Consolidar-Solicitacoes-preenchido.png) | Consolidar Solicitações | UC06.1 | Preenchida | `/gestao/consolidacao/nova` | Gestor | 1440×900 (página inteira) | Consolidar solicitações (Equipe Operacional ou Gestor): escolhe a campanha em consolidação e vê, por insumo, o código, a descrição, a unidade de medida e os pedidos com quantidade solicitada e saldo pendente; as quantidades vêm preenchidas e podem ser reduzidas ou esvaziadas. Se não houver pedidos ou saldo, mostra o aviso correspondente. Capturada com o formulário preenchido com dados de exemplo. |
| [RF06-UC06.2-Consultar-Solicitacoes-Consolidadas.png](RF06-UC06.2-Consultar-Solicitacoes-Consolidadas.png) | Consultar Solicitações Consolidadas | UC06.2 | Tela | `/gestao/consolidacao` | Gestor | 1440×900 | Consulta de consolidações: filtros por campanha, situação (Aberta/Fechada) e período (de/até), botão "Limpar filtros", tabela com número, campanha, data, quantidade de insumos, valor estimado e situação, link "Ver" e contador de registros; sem resultados, mostra "Nenhuma consolidação encontrada para os filtros informados.". |
| [RF06-UC06.2-Detalhe-da-Consolidacao.png](RF06-UC06.2-Detalhe-da-Consolidacao.png) | Detalhe da Consolidação | UC06.2 | Tela | `/gestao/consolidacao/1` | Gestor | 1440×900 (página inteira) | Detalhe da consolidação #1 (página inteira): cada insumo com código, descrição, unidade, total consolidado e valor, e os pedidos (cooperado e quantidade) que compõem o total; mostra o valor estimado ao final. |
| [RF06-UC06.3-Atualizar-Consolidacao.png](RF06-UC06.3-Atualizar-Consolidacao.png) | Atualizar Consolidação | UC06.3 | Tela | `/gestao/consolidacao/3` | Gestor | 1440×900 | Consolidação #3 (Pecuária leiteira – Ração): produtos somados, com código, descrição, unidade e valor estimado, e botões Atualizar quantidades e Gerar compra coletiva (disponível à Equipe Operacional e ao Gestor). |
| [RF06-UC06.1.1-Identificar-Produto-Lista-de-Pedidos-RF06.1.png](RF06-UC06.1.1-Identificar-Produto-Lista-de-Pedidos-RF06.1.png) | Identificar Produto / Lista de Pedidos (RF06.1) | UC06.1.1 | Tela | `/gestao/consolidacao/3` | Gestor | 1440×900 | Identificação do produto e lista de pedidos na consolidação #3: Ração para gado leiteiro (código INS-005, unidade saco), total consolidado e os pedidos que compõem a quantidade. |
| [RF06-UC06.1.2-Identificar-Lista-de-Pedidos.png](RF06-UC06.1.2-Identificar-Lista-de-Pedidos.png) | Identificar Lista de Pedidos | UC06.1.2 | Tela | `/gestao/consolidacao/3` | Gestor | 1440×900 | Identificação da lista de pedidos de cada produto na consolidação #3: cada pedido (cooperado e quantidade) que compõe o total consolidado. |
| [RF06-UC06.1.3-Atualizar-Lista-de-Pedidos.png](RF06-UC06.1.3-Atualizar-Lista-de-Pedidos.png) | Atualizar Lista de Pedidos | UC06.1.3 | Tela | `/gestao/consolidacao/3` | Gestor | 1440×900 | Atualização da lista de pedidos: ao clicar em "Atualizar quantidades", a consolidação #3 mostra, por insumo (código, descrição e unidade), cada pedido com a quantidade solicitada, a pendente e um campo para informar quanto consolidar (campo vazio retira o item); botões Cancelar e "Salvar consolidação". |
| [RF06-Compras-coletivas.png](RF06-Compras-coletivas.png) | Compras coletivas | — | Tela | `/gestao/compras` | Gestor | 1440×900 | Compras coletivas: filtros por fornecedor e situação, número, consolidação de origem, fornecedor, data, valor total e situação, com botão "Nova compra coletiva" e contador de registros. |
| [RF06-Nova-compra-coletiva.png](RF06-Nova-compra-coletiva.png) | Nova compra coletiva | — | Tela | `/gestao/compras/nova` | Gestor | 1440×900 | Nova compra coletiva: escolhe a consolidação e o fornecedor e registra a compra. |

## RF07 — Gerenciar Fornecedores

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF07-UC07.1-Cadastrar-Fornecedor.png](RF07-UC07.1-Cadastrar-Fornecedor.png) | Cadastrar Fornecedor | UC07.1 | Tela | `/gestao/fornecedores/nova` | Gestor | 1440×900 | Cadastro de fornecedor: razão social, CNPJ, telefone e e-mail. |
| [RF07-UC07.1-Cadastrar-Fornecedor-preenchido.png](RF07-UC07.1-Cadastrar-Fornecedor-preenchido.png) | Cadastrar Fornecedor | UC07.1 | Preenchida | `/gestao/fornecedores/nova` | Gestor | 1440×900 (página inteira) | Cadastro de fornecedor: razão social, CNPJ, telefone e e-mail. Capturada com o formulário preenchido com dados de exemplo. |
| [RF07-UC07.2-Editar-Fornecedor.png](RF07-UC07.2-Editar-Fornecedor.png) | Editar Fornecedor | UC07.2 | Tela | `/gestao/fornecedores/1/editar` | Gestor | 1440×900 | Edição do fornecedor AgroInsumos Tocantins S.A.: razão social, CNPJ, telefone e e-mail. |
| [RF07-UC07.3-Consultar-Fornecedor.png](RF07-UC07.3-Consultar-Fornecedor.png) | Consultar Fornecedor | UC07.3 | Tela | `/gestao/fornecedores` | Gestor | 1440×900 | Consulta de fornecedores: busca e tabela com fornecedor, CNPJ, telefone e e-mail. |

## RF08 — Gerenciar Recebimento de Insumos

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF08-UC08.1-Registrar-Recebimento.png](RF08-UC08.1-Registrar-Recebimento.png) | Registrar Recebimento | UC08.1 | Tela | `/gestao/recebimento/nova?compra=1` | Gestor | 1440×900 | Registro de recebimento: compra aguardando entrega, data, itens entregues (pendente de entrega ou entregue) e observação sobre avarias ou problemas. |
| [RF08-UC08.1-Registrar-Recebimento-preenchido.png](RF08-UC08.1-Registrar-Recebimento-preenchido.png) | Registrar Recebimento | UC08.1 | Preenchida | `/gestao/recebimento/nova?compra=1` | Gestor | 1440×900 (página inteira) | Registro de recebimento: compra aguardando entrega, data, itens entregues (pendente de entrega ou entregue) e observação sobre avarias ou problemas. Capturada com o formulário preenchido com dados de exemplo. |
| [RF08-UC08.2-Consultar-Recebimento.png](RF08-UC08.2-Consultar-Recebimento.png) | Consultar Recebimento | UC08.2 | Tela | `/gestao/recebimento` | Gestor | 1440×900 | Consulta de recebimentos: filtros por situação (pendente de conferência, conferido, lançado no estoque), fornecedor e período (de/até), botão "Limpar filtros", tabela com número, compra, fornecedor, data e situação e contador de registros; sem resultados, mostra "Nenhum recebimento encontrado para os filtros informados.". |
| [RF08-UC08.3-Conferir-Insumos-Recebidos.png](RF08-UC08.3-Conferir-Insumos-Recebidos.png) | Conferir Insumos Recebidos | UC08.3 | Tela | `/gestao/recebimento/3/conferir` | Operacional | 1440×900 | Conferência do recebimento #3 (perfil operacional): confronta a quantidade prevista com a aceita, item a item, e exige descrição se houver divergência. |

## RF09 — Gerenciar Estoque

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF09-UC09.1-Registrar-Entrada-de-Insumo-no-Estoque.png](RF09-UC09.1-Registrar-Entrada-de-Insumo-no-Estoque.png) | Registrar Entrada de Insumo no Estoque | UC09.1 | Tela | `/gestao/estoque/entrada?recebimento=2` | Gestor | 1440×900 | Entrada no estoque: escolhe um recebimento conferido e mostra, por insumo, o saldo atual, a quantidade de entrada e o saldo após a entrada. |
| [RF09-UC09.2-Consultar-Estoque.png](RF09-UC09.2-Consultar-Estoque.png) | Consultar Estoque | UC09.2 | Tela | `/gestao/estoque` | Gestor | 1440×900 | Consulta de estoque: aba Saldos com busca de insumo pelo nome e filtro de situação (adequado ou estoque baixo), tabela com insumo, saldo, mínimo e situação; a aba Movimentações filtra por tipo, insumo e período (de/até). Ambas têm "Limpar filtros" e contador de registros; sem resultados, mostra "Nenhum insumo encontrado para os filtros informados.". |
| [RF09-UC09.3-Processar-Movimentacao-de-Estoque.png](RF09-UC09.3-Processar-Movimentacao-de-Estoque.png) | Processar Movimentação de Estoque | UC09.3 | Tela | `/gestao/estoque` | Gestor | 1440×900 | Processamento de movimentações de estoque: aba "Movimentações (RN11)" com o histórico de entradas e saídas, cada uma com identificador único, data, tipo, insumo, quantidade e descrição. |

## RF10 — Gerenciar Distribuição de Insumos

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF10-UC10.1-Registrar-Distribuicao.png](RF10-UC10.1-Registrar-Distribuicao.png) | Registrar Distribuição | UC10.1 | Tela | `/gestao/distribuicao/nova` | Gestor | 1440×900 | Registro de distribuição: dados (cooperado, insumo, data) e verificação do sistema (cooperado ativo, insumo cadastrado, pedido autorizado com pagamento confirmado e estoque disponível). |
| [RF10-UC10.1-Registrar-Distribuicao-preenchido.png](RF10-UC10.1-Registrar-Distribuicao-preenchido.png) | Registrar Distribuição | UC10.1 | Preenchida | `/gestao/distribuicao/nova` | Gestor | 1440×900 (página inteira) | Registro de distribuição: dados (cooperado, insumo, data) e verificação do sistema (cooperado ativo, insumo cadastrado, pedido autorizado com pagamento confirmado e estoque disponível). Capturada com o formulário preenchido com dados de exemplo. |
| [RF10-UC10.1-Registrar-Distribuicao-excecao.png](RF10-UC10.1-Registrar-Distribuicao-excecao.png) | Registrar Distribuição | UC10.1 | Exceção | `/gestao/distribuicao/nova` | Gestor | 1440×900 (página inteira) | Registro de distribuição: dados (cooperado, insumo, data) e verificação do sistema (cooperado ativo, insumo cadastrado, pedido autorizado com pagamento confirmado e estoque disponível). Fluxo de exceção: pedido não autorizado, pois o pagamento não foi confirmado (RN09): a verificação do sistema bloqueia a distribuição. |
| [RF10-UC10.2-Registrar-Quantidade-Distribuida.png](RF10-UC10.2-Registrar-Quantidade-Distribuida.png) | Registrar Quantidade Distribuída | UC10.2 | Tela | `/gestao/distribuicao/2/quantidade` | Gestor | 1440×900 | Registro da quantidade distribuída na distribuição #2: cooperado e cotas, insumo, quantidade prevista, pedido, estoque disponível e limite restante pelas cotas (RN10). |
| [RF10-UC10.2-Registrar-Quantidade-Distribuida-preenchido.png](RF10-UC10.2-Registrar-Quantidade-Distribuida-preenchido.png) | Registrar Quantidade Distribuída | UC10.2 | Preenchida | `/gestao/distribuicao/2/quantidade` | Gestor | 1440×900 (página inteira) | Registro da quantidade distribuída na distribuição #2: cooperado e cotas, insumo, quantidade prevista, pedido, estoque disponível e limite restante pelas cotas (RN10). Capturada com o formulário preenchido com dados de exemplo. |
| [RF10-UC10.2-Registrar-Quantidade-Distribuida-excecao.png](RF10-UC10.2-Registrar-Quantidade-Distribuida-excecao.png) | Registrar Quantidade Distribuída | UC10.2 | Exceção | `/gestao/distribuicao/2/quantidade` | Gestor | 1440×900 (página inteira) | Registro da quantidade distribuída na distribuição #2: cooperado e cotas, insumo, quantidade prevista, pedido, estoque disponível e limite restante pelas cotas (RN10). Fluxo de exceção: quantidade acima do limite restante pelas cotas (RN10): a confirmação é recusada. |
| [RF10-UC10.3-Consultar-Distribuicao.png](RF10-UC10.3-Consultar-Distribuicao.png) | Consultar Distribuição | UC10.3 | Tela | `/gestao/distribuicao` | Gestor | 1440×900 | Consulta de distribuições: filtros por cooperado e insumo e tabela de distribuições. |

## RF11 — Gerenciar Produção

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF11-UC11.1-Cadastrar-Producao.png](RF11-UC11.1-Cadastrar-Producao.png) | Cadastrar Produção | UC11.1 | Tela | `/gestao/producao/nova` | Gestor | 1440×900 | Cadastro de produção: cooperado, produto, quantidade e unidade de medida. |
| [RF11-UC11.1-Cadastrar-Producao-preenchido.png](RF11-UC11.1-Cadastrar-Producao-preenchido.png) | Cadastrar Produção | UC11.1 | Preenchida | `/gestao/producao/nova` | Gestor | 1440×900 (página inteira) | Cadastro de produção: cooperado, produto, quantidade e unidade de medida. Capturada com o formulário preenchido com dados de exemplo. |
| [RF11-UC11.1-Cadastrar-Producao-excecao.png](RF11-UC11.1-Cadastrar-Producao-excecao.png) | Cadastrar Produção | UC11.1 | Exceção | `/gestao/producao/nova` | Gestor | 1440×900 (página inteira) | Cadastro de produção: cooperado, produto, quantidade e unidade de medida. Fluxo de exceção: cooperado inativo: o cadastro de produção é recusado. |
| [RF11-UC11.2-Atualizar-Producao.png](RF11-UC11.2-Atualizar-Producao.png) | Atualizar Produção | UC11.2 | Tela | `/gestao/producao/1/editar` | Gestor | 1440×900 | Atualização de um registro de produção. |
| [RF11-UC11.3-Consultar-Producao.png](RF11-UC11.3-Consultar-Producao.png) | Consultar Produção | UC11.3 | Tela | `/gestao/producao` | Gestor | 1440×900 | Consulta de produção: busca e filtros por cooperado, situação (disponível, reservada, vendida) e período. |

## RF12 — Gerenciar Catálogo

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF12-UC12.1-Cadastrar-Produtos-no-Catalogo.png](RF12-UC12.1-Cadastrar-Produtos-no-Catalogo.png) | Cadastrar Produtos no Catálogo | UC12.1 | Tela | `/gestao/catalogo/nova` | Gestor | 1440×900 | Cadastro de produto no catálogo: nome, descrição, unidade de medida, preço unitário e situação. |
| [RF12-UC12.1-Cadastrar-Produtos-no-Catalogo-preenchido.png](RF12-UC12.1-Cadastrar-Produtos-no-Catalogo-preenchido.png) | Cadastrar Produtos no Catálogo | UC12.1 | Preenchida | `/gestao/catalogo/nova` | Gestor | 1440×900 (página inteira) | Cadastro de produto no catálogo: nome, descrição, unidade de medida, preço unitário e situação. Capturada com o formulário preenchido com dados de exemplo. |
| [RF12-UC12.2-Atualizar-Produtos-no-Catalogo.png](RF12-UC12.2-Atualizar-Produtos-no-Catalogo.png) | Atualizar Produtos no Catálogo | UC12.2 | Tela | `/gestao/catalogo/1/editar` | Gestor | 1440×900 | Atualização de produto do catálogo (Soja), com o botão "Revisar alterações". |
| [RF12-UC12.3-Consultar-Produtos-no-Catalogo.png](RF12-UC12.3-Consultar-Produtos-no-Catalogo.png) | Consultar Produtos no Catálogo | UC12.3 | Tela | `/gestao/catalogo` | Gestor | 1440×900 | Consulta do catálogo: busca e filtro por situação, e tabela com produto, unidade, preço e situação. |

## RF13 — Gerenciar Pedidos de Comercialização

| Print | Tela | UC | Variante | Rota | Perfil | Formato | Descrição |
|---|---|---|---|---|---|---|---|
| [RF13-UC13.1-Registrar-Pedido-do-Comprador.png](RF13-UC13.1-Registrar-Pedido-do-Comprador.png) | Registrar Pedido do Comprador | UC13.1 | Tela | `/gestao/comercializacao/nova` | Gestor | 1440×900 | Registro de pedido do comprador: escolhe o comprador e as quantidades dos produtos do catálogo, com preço, disponibilidade (produção menos reservado) e subtotal. |
| [RF13-UC13.1-Registrar-Pedido-do-Comprador-preenchido.png](RF13-UC13.1-Registrar-Pedido-do-Comprador-preenchido.png) | Registrar Pedido do Comprador | UC13.1 | Preenchida | `/gestao/comercializacao/nova` | Gestor | 1440×900 (página inteira) | Registro de pedido do comprador: escolhe o comprador e as quantidades dos produtos do catálogo, com preço, disponibilidade (produção menos reservado) e subtotal. Capturada com o formulário preenchido com dados de exemplo. |
| [RF13-UC13.2-Consultar-Pedido.png](RF13-UC13.2-Consultar-Pedido.png) | Consultar Pedido | UC13.2 | Tela | `/gestao/comercializacao` | Gestor | 1440×900 | Consulta de pedidos de comercialização: filtros por comprador, situação e período (de/até, data do pedido), botão "Limpar filtros", tabela com número, comprador, data, itens, valor total e situação e contador de registros. |
| [RF13-UC13.3-Atualizar-Pedido.png](RF13-UC13.3-Atualizar-Pedido.png) | Atualizar Pedido | UC13.3 | Tela | `/gestao/comercializacao/2/editar` | Gestor | 1440×900 (página inteira) | Atualização do pedido de comercialização #2: comprador e quantidades dos produtos do catálogo. |
| [RF13-Compradores.png](RF13-Compradores.png) | Compradores | — | Tela | `/gestao/compradores` | Gestor | 1440×900 | Compradores: busca e tabela com comprador, CPF/CNPJ, telefone e e-mail. |
