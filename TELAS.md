# TELAS — Nativa Coop

Formato do documento do grupo (RF → UC → rota). Gerado por `npm run telas`.


Geral: Páginas públicas e design
—: Landing page — rota /
    Página pública da cooperativa: apresentação da Nativa Coop, botões "Quero ser cooperado" e "Acessar o sistema", números da cooperativa (cooperados, municípios, produção da safra) e galeria de fotos.
—: Login — rota /login
    Entrada do sistema: campos de CPF, CNPJ ou e-mail e senha, link "Esqueci minha senha" e acesso de demonstração com os três perfis (gestor, equipe operacional e agricultor).
—: Design system — rota /design
    Guia do design system: paleta de cores com os códigos, tipografia e componentes usados nas telas (botões, campos, selos de situação, tabelas).
—: Painel de gestão — rota /gestao
    Painel de gestão: indicadores (cooperados ativos, campanhas abertas, pedidos aguardando pagamento, insumos abaixo do mínimo, distribuições pendentes), lista "Precisa de atenção" e últimas movimentações de estoque.
—: Início do produtor — rota /produtor
    Tela inicial do produtor (celular): saudação com o nome e a quantidade de cotas, e atalhos para Meus pedidos, Campanhas abertas e Minhas propriedades.

RF01: Gerenciar Cooperados
UC01.1: Cadastrar Cooperado — rota /gestao/cooperados/nova
    Cadastro de cooperado: tipo de pessoa (física ou jurídica), nome ou razão social, CPF/CNPJ, telefone, endereço, quantidade de cotas (define o limite de insumos por campanha) e situação.
UC01.2: Editar Cooperado — rota /gestao/cooperados/1/editar
    Edição do cooperado José Almeida: mesmo formulário do cadastro, com os dados atuais, e o botão "Revisar alterações".
UC01.3: Consultar Cooperado — rota /gestao/cooperados
    Consulta de cooperados: busca e filtros por tipo e situação, e tabela com nome, tipo, CPF/CNPJ, cotas, situação e link "Ver".
UC01.3: Detalhe do Cooperado — rota /gestao/cooperados/1
    Detalhe do cooperado José Almeida: dados cadastrais, situação e histórico de alterações de cotas, com os botões Voltar e Editar.
UC01.3: Meus dados (produtor) — rota /produtor/dados
    Meus dados (produtor, celular): nome, CPF, telefone, endereço, cotas e situação, somente leitura, com aviso para procurar a cooperativa se precisar alterar.

RF02: Gerenciar Propriedades
UC02.1: Cadastrar Propriedade — rota /gestao/propriedades/nova
    Cadastro de propriedade: cooperado responsável, nome, endereço, município, área total em hectares e tipo de produção.
UC02.2: Editar Propriedade — rota /gestao/propriedades/1/editar
    Edição da propriedade Sítio Esperança, com o formulário preenchido com os dados atuais.
UC02.3: Consultar Propriedade — rota /gestao/propriedades
    Consulta de propriedades: busca e filtros por município e cooperado, e tabela com as propriedades cadastradas.
UC02.3: Detalhe da Propriedade — rota /gestao/propriedades/1
    Detalhe da propriedade Sítio Esperança: cooperado, endereço, município, área total (42 ha) e tipo de produção.
UC02.3: Minhas propriedades (produtor) — rota /produtor/propriedades
    Minhas propriedades (produtor, celular): propriedades do próprio produtor com município, área, produção e endereço, e botão "Ver o que posso produzir".

RF03: Gerenciar Capacidade Produtiva
UC03.1: Registrar Capacidade Produtiva — rota /gestao/capacidade/nova
    Registro de capacidade produtiva: propriedade, produto, quantidade, unidade de medida e período.
UC03.2: Editar Capacidade Produtiva — rota /gestao/capacidade/1/editar
    Edição de um registro de capacidade produtiva (Soja – Sítio Esperança).
UC03.3: Consultar Capacidade Produtiva — rota /gestao/capacidade
    Consulta de capacidade produtiva: busca e filtros por cooperado, propriedade e unidade, botão "Limpar filtros", tabela com propriedade, produto, quantidade e período e contador de registros.
UC03.3: Capacidade produtiva (produtor) — rota /produtor/capacidade
    O que posso produzir (produtor, celular): lista de produtos, quantidades, propriedade e período do próprio produtor, somente leitura.

RF04: Gerenciar Campanhas de Compras
UC04.1: Criar Campanha — rota /gestao/campanhas/nova
    Criação de campanha de compras: nome, datas de início e término, insumos com quantidade de referência e preço, e participantes.
UC04.2: Editar Campanha — rota /gestao/campanhas/4/editar
    Edição de uma campanha existente: dados, insumos e quantidade de referência.
UC04.3: Consultar Campanha — rota /gestao/campanhas
    Consulta de campanhas: busca por nome, filtro por situação (aberta, em consolidação, em compra, encerrada, cancelada) e por período (de/até, campanhas cujo intervalo cruza o período), botão "Limpar filtros", tabela com período, número de insumos e situação e contador de registros; sem resultados, mostra "Nenhuma campanha encontrada para os filtros informados.".
UC04.3: Detalhe da Campanha — rota /gestao/campanhas/1
    Detalhe da campanha Safra 2025/2026 – Plantio: período, situação (em compra) e insumos ofertados com preço unitário e quantidade de referência; ações Editar e Encerrar campanha.
UC04.3: Campanhas abertas (produtor) — rota /produtor/campanhas
    Campanhas abertas (produtor, celular): campanhas disponíveis para consulta, com prazo e insumos; o pedido é registrado pela cooperativa.

RF05: Gerenciar Pedidos de Insumos
UC05.1: Registrar Pedido de Insumo — rota /gestao/pedidos/nova
    Registro de pedido de insumo: campanha aberta, cooperado e quantidade de cada insumo, respeitando o limite pelas cotas (RN10).
UC05.2: Consultar Pedido de Insumo — rota /gestao/pedidos
    Consulta de pedidos de insumos: filtros por campanha, cooperado e situação, e tabela de pedidos.
UC05.2: Detalhe do Pedido — rota /gestao/pedidos/3
    Detalhe do pedido #3: cooperado, campanha, data, situação "Registrado" e avisos (pedido consolidado não pode ser editado; pagamento confirmado fora do sistema); botão Confirmar pagamento.
UC05.2: Meus pedidos (produtor) — rota /produtor/pedidos
    Meus pedidos (produtor, celular): pedidos do próprio produtor com campanha, data, valor e situação (aguardando pagamento, aprovado e pago, entregue).
UC05.3: Editar Pedido de Insumo — rota /gestao/pedidos/13/editar
    Edição do pedido #13 enquanto ainda pode ser alterado: campanha, cooperado e quantidades.

RF06: Gerenciar Compras Coletivas
UC06.1: Consolidar Solicitações — rota /gestao/consolidacao/nova
    Consolidar solicitações (Equipe Operacional ou Gestor): escolhe a campanha em consolidação e vê, por insumo, o código, a descrição, a unidade de medida e os pedidos com quantidade solicitada e saldo pendente; as quantidades vêm preenchidas e podem ser reduzidas ou esvaziadas. Se não houver pedidos ou saldo, mostra o aviso correspondente.
UC06.2: Consultar Solicitações Consolidadas — rota /gestao/consolidacao
    Consulta de consolidações: filtros por campanha, situação (Aberta/Fechada) e período (de/até), botão "Limpar filtros", tabela com número, campanha, data, quantidade de insumos, valor estimado e situação, link "Ver" e contador de registros; sem resultados, mostra "Nenhuma consolidação encontrada para os filtros informados.".
UC06.2: Detalhe da Consolidação — rota /gestao/consolidacao/1
    Detalhe da consolidação #1 (página inteira): cada insumo com código, descrição, unidade, total consolidado e valor, e os pedidos (cooperado e quantidade) que compõem o total; mostra o valor estimado ao final.
UC06.3: Atualizar Consolidação — rota /gestao/consolidacao/3
    Consolidação #3 (Pecuária leiteira – Ração): produtos somados, com código, descrição, unidade e valor estimado, e botões Atualizar quantidades e Gerar compra coletiva (disponível à Equipe Operacional e ao Gestor).
UC06.1.1: Identificar Produto / Lista de Pedidos (RF06.1) — rota /gestao/consolidacao/3
    Identificação do produto e lista de pedidos na consolidação #3: Ração para gado leiteiro (código INS-005, unidade saco), total consolidado e os pedidos que compõem a quantidade.
UC06.1.2: Identificar Lista de Pedidos — rota /gestao/consolidacao/3
    Identificação da lista de pedidos de cada produto na consolidação #3: cada pedido (cooperado e quantidade) que compõe o total consolidado.
UC06.1.3: Atualizar Lista de Pedidos — rota /gestao/consolidacao/3
    Atualização da lista de pedidos: ao clicar em "Atualizar quantidades", a consolidação #3 mostra, por insumo (código, descrição e unidade), cada pedido com a quantidade solicitada, a pendente e um campo para informar quanto consolidar (campo vazio retira o item); botões Cancelar e "Salvar consolidação".
—: Compras coletivas — rota /gestao/compras
    Compras coletivas: filtros por fornecedor e situação, número, consolidação de origem, fornecedor, data, valor total e situação, com botão "Nova compra coletiva" e contador de registros.
—: Nova compra coletiva — rota /gestao/compras/nova
    Nova compra coletiva: escolhe a consolidação e o fornecedor e registra a compra.

RF07: Gerenciar Fornecedores
UC07.1: Cadastrar Fornecedor — rota /gestao/fornecedores/nova
    Cadastro de fornecedor: razão social, CNPJ, telefone e e-mail.
UC07.2: Editar Fornecedor — rota /gestao/fornecedores/1/editar
    Edição do fornecedor AgroInsumos Tocantins S.A.: razão social, CNPJ, telefone e e-mail.
UC07.3: Consultar Fornecedor — rota /gestao/fornecedores
    Consulta de fornecedores: busca e tabela com fornecedor, CNPJ, telefone e e-mail.

RF08: Gerenciar Recebimento de Insumos
UC08.1: Registrar Recebimento — rota /gestao/recebimento/nova
    Registro de recebimento: compra aguardando entrega, data, itens entregues (pendente de entrega ou entregue) e observação sobre avarias ou problemas.
UC08.2: Consultar Recebimento — rota /gestao/recebimento
    Consulta de recebimentos: filtros por situação (pendente de conferência, conferido, lançado no estoque), fornecedor e período (de/até), botão "Limpar filtros", tabela com número, compra, fornecedor, data e situação e contador de registros; sem resultados, mostra "Nenhum recebimento encontrado para os filtros informados.".
UC08.3: Conferir Insumos Recebidos — rota /gestao/recebimento/3/conferir
    Conferência do recebimento #3 (perfil operacional): confronta a quantidade prevista com a aceita, item a item, e exige descrição se houver divergência.

RF09: Gerenciar Estoque
UC09.1: Registrar Entrada de Insumo no Estoque — rota /gestao/estoque/entrada
    Entrada no estoque: escolhe um recebimento conferido e mostra, por insumo, o saldo atual, a quantidade de entrada e o saldo após a entrada.
UC09.2: Consultar Estoque — rota /gestao/estoque
    Consulta de estoque: aba Saldos com busca de insumo pelo nome e filtro de situação (adequado ou estoque baixo), tabela com insumo, saldo, mínimo e situação; a aba Movimentações filtra por tipo, insumo e período (de/até). Ambas têm "Limpar filtros" e contador de registros; sem resultados, mostra "Nenhum insumo encontrado para os filtros informados.".
UC09.3: Processar Movimentação de Estoque — rota /gestao/estoque
    Processamento de movimentações de estoque: aba "Movimentações (RN11)" com o histórico de entradas e saídas, cada uma com identificador único, data, tipo, insumo, quantidade e descrição.

RF10: Gerenciar Distribuição de Insumos
UC10.1: Registrar Distribuição — rota /gestao/distribuicao/nova
    Registro de distribuição: dados (cooperado, insumo, data) e verificação do sistema (cooperado ativo, insumo cadastrado, pedido autorizado com pagamento confirmado e estoque disponível).
UC10.2: Registrar Quantidade Distribuída — rota /gestao/distribuicao/2/quantidade
    Registro da quantidade distribuída na distribuição #2: cooperado e cotas, insumo, quantidade prevista, pedido, estoque disponível e limite restante pelas cotas (RN10).
UC10.3: Consultar Distribuição — rota /gestao/distribuicao
    Consulta de distribuições: filtros por cooperado e insumo e tabela de distribuições.

RF11: Gerenciar Produção
UC11.1: Cadastrar Produção — rota /gestao/producao/nova
    Cadastro de produção: cooperado, produto, quantidade e unidade de medida.
UC11.2: Atualizar Produção — rota /gestao/producao/1/editar
    Atualização de um registro de produção.
UC11.3: Consultar Produção — rota /gestao/producao
    Consulta de produção: busca e filtros por cooperado, situação (disponível, reservada, vendida) e período.

RF12: Gerenciar Catálogo
UC12.1: Cadastrar Produtos no Catálogo — rota /gestao/catalogo/nova
    Cadastro de produto no catálogo: nome, descrição, unidade de medida, preço unitário e situação.
UC12.2: Atualizar Produtos no Catálogo — rota /gestao/catalogo/1/editar
    Atualização de produto do catálogo (Soja), com o botão "Revisar alterações".
UC12.3: Consultar Produtos no Catálogo — rota /gestao/catalogo
    Consulta do catálogo: busca e filtro por situação, e tabela com produto, unidade, preço e situação.

RF13: Gerenciar Pedidos de Comercialização
UC13.1: Registrar Pedido do Comprador — rota /gestao/comercializacao/nova
    Registro de pedido do comprador: escolhe o comprador e as quantidades dos produtos do catálogo, com preço, disponibilidade (produção menos reservado) e subtotal.
UC13.2: Consultar Pedido — rota /gestao/comercializacao
    Consulta de pedidos de comercialização: filtros por comprador, situação e período (de/até, data do pedido), botão "Limpar filtros", tabela com número, comprador, data, itens, valor total e situação e contador de registros.
UC13.3: Atualizar Pedido — rota /gestao/comercializacao/2/editar
    Atualização do pedido de comercialização #2: comprador e quantidades dos produtos do catálogo.
—: Compradores — rota /gestao/compradores
    Compradores: busca e tabela com comprador, CPF/CNPJ, telefone e e-mail.
