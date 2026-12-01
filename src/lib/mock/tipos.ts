export type StatusCoop = 'Ativo' | 'Inativo';
export type Cooperado = { id: number; tipoPessoa: 'PF' | 'PJ'; nome: string; documento: string; telefone: string; endereco: string; qtdCotas: number; status: StatusCoop };
export type Propriedade = { id: number; cooperadoId: number; nome: string; endereco: string; municipio: string; areaTotal: number; tipoProducao: string };
export type Capacidade = { id: number; propriedadeId: number; produto: string; quantidade: number; unidade: string; periodo: string };
export type Insumo = { id: number; nome: string; descricao: string; unidade: string };

/** RN10: quantidade de referência de cada insumo para toda a campanha. */
export type ItemCampanha = { insumoId: number; precoUnit: number; referencia: number };
/** RN10: cotas registradas no momento em que o cooperado entrou na campanha. */
export type Participante = { cooperadoId: number; cotas: number };
export type RevisaoBase = { versao: number; justificativa: string; por: string; em: string };
export type StatusCampanha = 'Aberta' | 'Em consolidação' | 'Em compra' | 'Encerrada' | 'Cancelada';
export type Campanha = { id: number; nome: string; dataInicio: string; dataFim: string; status: StatusCampanha; itens: ItemCampanha[]; participantes: Participante[]; revisoes: RevisaoBase[] };

export type StatusPedido = 'Registrado' | 'Distribuído' | 'Cancelado';
export type ItemPedido = { insumoId: number; quantidade: number; valorUnit: number };
/** RN09: confirmação externa do pagamento, separada do estado operacional do pedido. */
export type Autorizacao = { referencia: string; data: string; responsavel: string };
export type PedidoInsumo = { id: number; cooperadoId: number; campanhaId: number; data: string; status: StatusPedido; itens: ItemPedido[]; autorizacao?: Autorizacao };

/** Vínculo entre a quantidade consolidada e o pedido de origem (RN06). */
export type ItemConsolidado = { pedidoId: number; insumoId: number; quantidade: number };
export type Consolidacao = { id: number; campanhaId: number; data: string; status: 'Aberta' | 'Fechada'; itens: ItemConsolidado[] };

export type Fornecedor = { id: number; nome: string; cnpj: string; telefone: string; email: string };
export type CompraColetiva = { id: number; consolidacaoId: number; fornecedorId: number; data: string; status: 'Pendente' | 'Recebida parcialmente' | 'Recebida'; valorTotal: number };

export type StatusRecebimento = 'Pendente de conferência' | 'Conferido' | 'Lançado no estoque';
export type ItemRecebimento = { insumoId: number; prevista: number; entregue: number; conferida: number | null };
export type Recebimento = { id: number; compraId: number; data: string; observacao: string; status: StatusRecebimento; itens: ItemRecebimento[]; divergencia?: string; conferidoPor?: string; entradaPor?: string };

export type EstoqueItem = { insumoId: number; qtd: number; minimo: number };
export type Movimentacao = { id: string; data: string; tipo: 'entrada' | 'saida'; insumoId: number; quantidade: number; descricao: string; origem: string };
export type Distribuicao = { id: number; cooperadoId: number; pedidoId: number; data: string; status: 'Registrada' | 'Distribuído'; observacao: string; itens: { insumoId: number; prevista: number; distribuida: number }[] };
export type Producao = { id: number; cooperadoId: number; produto: string; quantidade: number; unidade: string; dataRegistro: string; status: 'Disponível' | 'Reservada' | 'Vendida' };
export type ProdutoCatalogo = { id: number; nome: string; descricao: string; unidade: string; preco: number; status: 'Ativo' | 'Inativo' };
export type Comprador = { id: number; nome: string; documento: string; telefone: string; email: string };
export type StatusPedidoCom = 'Registrado' | 'Em preparação' | 'Concluído' | 'Cancelado';
export type PedidoCom = { id: number; compradorId: number; data: string; status: StatusPedidoCom; itens: { produto: string; quantidade: number; valorUnit: number }[] };
export type LogCotas = { id: number; cooperadoId: number; de: number; para: number; justificativa: string; por: string; em: string };
