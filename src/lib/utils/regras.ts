import type { Cooperado, Campanha, PedidoInsumo, Distribuicao } from '#lib/mock/tipos.ts';

export const totalPedido = (p: PedidoInsumo) => p.itens.reduce((s, i) => s + i.quantidade * i.valorUnit, 0);

/** RN10: limite do cooperado para um insumo numa campanha = cotas × limite por cota. */
export function limiteCotas(coop: Cooperado, camp: Campanha, insumoId: number): number {
	const item = camp.itens.find((i) => i.insumoId === insumoId);
	return item ? coop.qtdCotas * item.limitePorCota : 0;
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
