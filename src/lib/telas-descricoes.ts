import type { Tela } from './telas.ts';

/** Descrição de cada tela, indexada por `UC|rota` (várias telas compartilham a mesma rota). */
export const descricoes: Record<string, string> = {
	'—|/': 'Página pública da cooperativa: apresentação da Nativa Coop, botões "Quero ser cooperado" e "Acessar o sistema", números da cooperativa (cooperados, municípios, produção da safra) e galeria de fotos.',
	'—|/login': 'Entrada do sistema: campos de CPF, CNPJ ou e-mail e senha, link "Esqueci minha senha" e acesso de demonstração com os três perfis (gestor, equipe operacional e agricultor).',
	'—|/design': 'Guia do design system: paleta de cores com os códigos, tipografia e componentes usados nas telas (botões, campos, selos de situação, tabelas).',
	'—|/gestao': 'Painel de gestão: indicadores (cooperados ativos, campanhas abertas, pedidos aguardando pagamento, insumos abaixo do mínimo, distribuições pendentes), lista "Precisa de atenção" e últimas movimentações de estoque.',
	'—|/produtor': 'Tela inicial do produtor (celular): saudação com o nome e a quantidade de cotas, e atalhos para Meus pedidos, Campanhas abertas e Minhas propriedades.',

	'UC01.1|/gestao/cooperados/nova': 'Cadastro de cooperado: tipo de pessoa (física ou jurídica), nome ou razão social, CPF/CNPJ, telefone, endereço, quantidade de cotas (define o limite de insumos por campanha) e situação.',
	'UC01.2|/gestao/cooperados/1/editar': 'Edição do cooperado José Almeida: mesmo formulário do cadastro, com os dados atuais, e o botão "Revisar alterações".',
	'UC01.3|/gestao/cooperados': 'Consulta de cooperados: busca e filtros por tipo e situação, e tabela com nome, tipo, CPF/CNPJ, cotas, situação e link "Ver".',
	'UC01.3|/gestao/cooperados/1': 'Detalhe do cooperado José Almeida: dados cadastrais, situação e histórico de alterações de cotas, com os botões Voltar e Editar.',
	'UC01.3|/produtor/dados': 'Meus dados (produtor, celular): nome, CPF, telefone, endereço, cotas e situação, somente leitura, com aviso para procurar a cooperativa se precisar alterar.',

	'UC02.1|/gestao/propriedades/nova': 'Cadastro de propriedade: cooperado responsável, nome, endereço, município, área total em hectares e tipo de produção.',
	'UC02.2|/gestao/propriedades/1/editar': 'Edição da propriedade Sítio Esperança, com o formulário preenchido com os dados atuais.',
	'UC02.3|/gestao/propriedades': 'Consulta de propriedades: busca e filtros por município e cooperado, e tabela com as propriedades cadastradas.',
	'UC02.3|/gestao/propriedades/1': 'Detalhe da propriedade Sítio Esperança: cooperado, endereço, município, área total (42 ha) e tipo de produção.',
	'UC02.3|/produtor/propriedades': 'Minhas propriedades (produtor, celular): propriedades do próprio produtor com município, área, produção e endereço, e botão "Ver o que posso produzir".',

	'UC03.1|/gestao/capacidade/nova': 'Registro de capacidade produtiva: propriedade, produto, quantidade, unidade de medida e período.',
	'UC03.2|/gestao/capacidade/1/editar': 'Edição de um registro de capacidade produtiva (Soja – Sítio Esperança).',
	'UC03.3|/gestao/capacidade': 'Consulta de capacidade produtiva: busca e filtros por cooperado, propriedade e unidade, botão "Limpar filtros", tabela com propriedade, produto, quantidade e período e contador de registros.',
	'UC03.3|/produtor/capacidade': 'O que posso produzir (produtor, celular): lista de produtos, quantidades, propriedade e período do próprio produtor, somente leitura.',

	'UC04.1|/gestao/campanhas/nova': 'Criação de campanha de compras: nome, datas de início e término, insumos com quantidade de referência e preço, e participantes.',
	'UC04.2|/gestao/campanhas/4/editar': 'Edição de uma campanha existente: dados, insumos e quantidade de referência.',
	'UC04.3|/gestao/campanhas': 'Consulta de campanhas: busca por nome, filtro por situação (aberta, em consolidação, em compra, encerrada, cancelada) e por período (de/até, campanhas cujo intervalo cruza o período), botão "Limpar filtros", tabela com período, número de insumos e situação e contador de registros; sem resultados, mostra "Nenhuma campanha encontrada para os filtros informados.".',
	'UC04.3|/gestao/campanhas/1': 'Detalhe da campanha Safra 2025/2026 – Plantio: período, situação (em compra) e insumos ofertados com preço unitário e quantidade de referência; ações Editar e Encerrar campanha.',
	'UC04.3|/produtor/campanhas': 'Campanhas abertas (produtor, celular): campanhas disponíveis para consulta, com prazo e insumos; o pedido é registrado pela cooperativa.',

	'UC05.1|/gestao/pedidos/nova': 'Registro de pedido de insumo: campanha aberta, cooperado e quantidade de cada insumo, respeitando o limite pelas cotas (RN10).',
	'UC05.2|/gestao/pedidos': 'Consulta de pedidos de insumos: filtros por campanha, cooperado e situação, e tabela de pedidos.',
	'UC05.2|/gestao/pedidos/3': 'Detalhe do pedido #3: cooperado, campanha, data, situação "Registrado" e avisos (pedido consolidado não pode ser editado; pagamento confirmado fora do sistema); botão Confirmar pagamento.',
	'UC05.2|/produtor/pedidos': 'Meus pedidos (produtor, celular): pedidos do próprio produtor com campanha, data, valor e situação (aguardando pagamento, aprovado e pago, entregue).',
	'UC05.3|/gestao/pedidos/13/editar': 'Edição do pedido #13 enquanto ainda pode ser alterado: campanha, cooperado e quantidades.',

	'UC06.1|/gestao/consolidacao/nova': 'Consolidar solicitações (Equipe Operacional ou Gestor): escolhe a campanha em consolidação e vê, por insumo, o código, a descrição, a unidade de medida e os pedidos com quantidade solicitada e saldo pendente; as quantidades vêm preenchidas e podem ser reduzidas ou esvaziadas. Se não houver pedidos ou saldo, mostra o aviso correspondente.',
	'UC06.2|/gestao/consolidacao': 'Consulta de consolidações: filtros por campanha, situação (Aberta/Fechada) e período (de/até), botão "Limpar filtros", tabela com número, campanha, data, quantidade de insumos, valor estimado e situação, link "Ver" e contador de registros; sem resultados, mostra "Nenhuma consolidação encontrada para os filtros informados.".',
	'UC06.2|/gestao/consolidacao/1': 'Detalhe da consolidação #1 (página inteira): cada insumo com código, descrição, unidade, total consolidado e valor, e os pedidos (cooperado e quantidade) que compõem o total; mostra o valor estimado ao final.',
	'UC06.3|/gestao/consolidacao/3': 'Consolidação #3 (Pecuária leiteira – Ração): produtos somados, com código, descrição, unidade e valor estimado, e botões Atualizar quantidades e Gerar compra coletiva (disponível à Equipe Operacional e ao Gestor).',
	'UC06.1.1|/gestao/consolidacao/3': 'Identificação do produto e lista de pedidos na consolidação #3: Ração para gado leiteiro (código INS-005, unidade saco), total consolidado e os pedidos que compõem a quantidade.',
	'UC06.1.2|/gestao/consolidacao/3': 'Identificação da lista de pedidos de cada produto na consolidação #3: cada pedido (cooperado e quantidade) que compõe o total consolidado.',
	'UC06.1.3|/gestao/consolidacao/3': 'Atualização da lista de pedidos: ao clicar em "Atualizar quantidades", a consolidação #3 mostra, por insumo (código, descrição e unidade), cada pedido com a quantidade solicitada, a pendente e um campo para informar quanto consolidar (campo vazio retira o item); botões Cancelar e "Salvar consolidação".',
	'—|/gestao/compras': 'Compras coletivas: filtros por fornecedor e situação, número, consolidação de origem, fornecedor, data, valor total e situação, com botão "Nova compra coletiva" e contador de registros.',
	'—|/gestao/compras/nova': 'Nova compra coletiva: escolhe a consolidação e o fornecedor e registra a compra.',

	'UC07.1|/gestao/fornecedores/nova': 'Cadastro de fornecedor: razão social, CNPJ, telefone e e-mail.',
	'UC07.2|/gestao/fornecedores/1/editar': 'Edição do fornecedor AgroInsumos Tocantins S.A.: razão social, CNPJ, telefone e e-mail.',
	'UC07.3|/gestao/fornecedores': 'Consulta de fornecedores: busca e tabela com fornecedor, CNPJ, telefone e e-mail.',

	'UC08.1|/gestao/recebimento/nova': 'Registro de recebimento: compra aguardando entrega, data, itens entregues (pendente de entrega ou entregue) e observação sobre avarias ou problemas.',
	'UC08.2|/gestao/recebimento': 'Consulta de recebimentos: filtros por situação (pendente de conferência, conferido, lançado no estoque), fornecedor e período (de/até), botão "Limpar filtros", tabela com número, compra, fornecedor, data e situação e contador de registros; sem resultados, mostra "Nenhum recebimento encontrado para os filtros informados.".',
	'UC08.3|/gestao/recebimento/3/conferir': 'Conferência do recebimento #3 (perfil operacional): confronta a quantidade prevista com a aceita, item a item, e exige descrição se houver divergência.',

	'UC09.1|/gestao/estoque/entrada': 'Entrada no estoque: escolhe um recebimento conferido e mostra, por insumo, o saldo atual, a quantidade de entrada e o saldo após a entrada.',
	'UC09.2|/gestao/estoque': 'Consulta de estoque: aba Saldos com busca de insumo pelo nome e filtro de situação (adequado ou estoque baixo), tabela com insumo, saldo, mínimo e situação; a aba Movimentações filtra por tipo, insumo e período (de/até). Ambas têm "Limpar filtros" e contador de registros; sem resultados, mostra "Nenhum insumo encontrado para os filtros informados.".',
	'UC09.3|/gestao/estoque': 'Processamento de movimentações de estoque: aba "Movimentações (RN11)" com o histórico de entradas e saídas, cada uma com identificador único, data, tipo, insumo, quantidade e descrição.',

	'UC10.1|/gestao/distribuicao/nova': 'Registro de distribuição: dados (cooperado, insumo, data) e verificação do sistema (cooperado ativo, insumo cadastrado, pedido autorizado com pagamento confirmado e estoque disponível).',
	'UC10.2|/gestao/distribuicao/2/quantidade': 'Registro da quantidade distribuída na distribuição #2: cooperado e cotas, insumo, quantidade prevista, pedido, estoque disponível e limite restante pelas cotas (RN10).',
	'UC10.3|/gestao/distribuicao': 'Consulta de distribuições: filtros por cooperado e insumo e tabela de distribuições.',

	'UC11.1|/gestao/producao/nova': 'Cadastro de produção: cooperado, produto, quantidade e unidade de medida.',
	'UC11.2|/gestao/producao/1/editar': 'Atualização de um registro de produção.',
	'UC11.3|/gestao/producao': 'Consulta de produção: busca e filtros por cooperado, situação (disponível, reservada, vendida) e período.',

	'UC12.1|/gestao/catalogo/nova': 'Cadastro de produto no catálogo: nome, descrição, unidade de medida, preço unitário e situação.',
	'UC12.2|/gestao/catalogo/1/editar': 'Atualização de produto do catálogo (Soja), com o botão "Revisar alterações".',
	'UC12.3|/gestao/catalogo': 'Consulta do catálogo: busca e filtro por situação, e tabela com produto, unidade, preço e situação.',

	'UC13.1|/gestao/comercializacao/nova': 'Registro de pedido do comprador: escolhe o comprador e as quantidades dos produtos do catálogo, com preço, disponibilidade (produção menos reservado) e subtotal.',
	'UC13.2|/gestao/comercializacao': 'Consulta de pedidos de comercialização: filtros por comprador, situação e período (de/até, data do pedido), botão "Limpar filtros", tabela com número, comprador, data, itens, valor total e situação e contador de registros.',
	'UC13.3|/gestao/comercializacao/2/editar': 'Atualização do pedido de comercialização #2: comprador e quantidades dos produtos do catálogo.',
	'—|/gestao/compradores': 'Compradores: busca e tabela com comprador, CPF/CNPJ, telefone e e-mail.'
};

/** O que a captura `-excecao` mostra, por rota. */
export const excecoes: Record<string, string> = {
	'/gestao/cooperados/nova': 'CPF inválido: o cadastro é recusado com mensagem de erro no campo.',
	'/gestao/pedidos/nova': 'quantidade acima do limite pelas cotas do cooperado (RN10): o pedido é recusado.',
	'/gestao/distribuicao/nova': 'pedido não autorizado, pois o pagamento não foi confirmado (RN09): a verificação do sistema bloqueia a distribuição.',
	'/gestao/distribuicao/2/quantidade': 'quantidade acima do limite restante pelas cotas (RN10): a confirmação é recusada.',
	'/gestao/producao/nova': 'cooperado inativo: o cadastro de produção é recusado.'
};

export const descricaoDe = (t: Tela) => descricoes[`${t.uc}|${t.rota.split('?')[0]}`] ?? '';
