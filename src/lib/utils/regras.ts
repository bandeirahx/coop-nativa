import type { Campanha, PedidoInsumo, Distribuicao } from '#lib/mock/tipos.ts';

export const totalPedido = (p: PedidoInsumo) => p.itens.reduce((s, i) => s + i.quantidade * i.valorUnit, 0);

/**
 * RN10: (cotas do cooperado ÷ total de cotas dos participantes) × quantidade de referência.
 * Unidades indivisíveis arredondam para baixo; tonelada aceita duas casas.
 */
export function limiteCotas(camp: Campanha, coopId: number, insumoId: number, unidade = ''): number {
	const referencia = camp.itens.find((i) => i.insumoId === insumoId)?.referencia ?? 0;
	const cotas = camp.participantes.find((p) => p.cooperadoId === coopId)?.cotas ?? 0;
	const total = camp.participantes.reduce((s, p) => s + p.cotas, 0);
	if (!referencia || !total) return 0;
	const bruto = (cotas * referencia) / total;
	return unidade === 'tonelada' ? Math.floor(bruto * 100) / 100 : Math.floor(bruto);
}

/** Quanto o cooperado já pediu (pedidos não cancelados) de um insumo numa campanha. */
export function jaPedido(pedidos: PedidoInsumo[], coopId: number, campId: number, insumoId: number, ignorarId?: number) {
	return pedidos
		.filter((p) => p.cooperadoId === coopId && p.campanhaId === campId && p.status !== 'Cancelado' && p.id !== ignorarId)
		.flatMap((p) => p.itens)
		.filter((i) => i.insumoId === insumoId)
		.reduce((s, i) => s + i.quantidade, 0);
}

/** Quanto de um insumo ainda falta entregar em um pedido. */
export function faltaEntregar(pedido: PedidoInsumo, insumoId: number, distribuicoes: Distribuicao[]) {
	const pedida = pedido.itens.filter((i) => i.insumoId === insumoId).reduce((s, i) => s + i.quantidade, 0);
	const entregue = distribuicoes
		.filter((d) => d.pedidoId === pedido.id)
		.flatMap((d) => d.itens)
		.filter((i) => i.insumoId === insumoId)
		.reduce((s, i) => s + i.distribuida, 0);
	return Math.max(0, pedida - entregue);
}

/** RN09: autorizado para entrega quando há confirmação externa registrada. */
export const autorizado = (p: PedidoInsumo | undefined) => !!p?.autorizacao && p.status !== 'Cancelado';

/** Rótulo exibido: junta o estado operacional com a liberação de pagamento, que são guardados à parte. */
export const situacaoPedido = (p: PedidoInsumo) => (p.status === 'Registrado' && p.autorizacao ? 'Aprovado/Pago' : p.status);
