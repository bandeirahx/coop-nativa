import { get } from 'svelte/store';
import { compras, consolidacoes, recebimentos } from '#lib/stores/dados.ts';
import { gruposDe } from './consolidacao.ts';

/** Comprado, aceito nas conferências e pendente de cada insumo de uma compra (RN11). */
export function saldoCompra(compraId: number) {
	const compra = get(compras).find((c) => c.id === compraId);
	const cons = get(consolidacoes).find((c) => c.id === compra?.consolidacaoId);
	if (!cons) return [];
	const conferidos = get(recebimentos).filter((r) => r.compraId === compraId && r.status !== 'Pendente de conferência').flatMap((r) => r.itens);
	return gruposDe(cons).map((g) => {
		const aceita = conferidos.filter((i) => i.insumoId === g.insumoId).reduce((s, i) => s + (i.conferida ?? 0), 0);
		return { insumoId: g.insumoId, comprada: g.total, aceita, pendente: Math.max(0, g.total - aceita) };
	});
}

/** Há um recebimento desta compra esperando conferência? */
export const aguardandoConferencia = (compraId: number) => get(recebimentos).find((r) => r.compraId === compraId && r.status === 'Pendente de conferência');
