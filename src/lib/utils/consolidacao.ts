import { get } from 'svelte/store';
import { pedidos, campanhas, consolidacoes } from '#lib/stores/dados.ts';
import type { Consolidacao } from '#lib/mock/tipos.ts';

export type GrupoInsumo = { insumoId: number; total: number; precoUnit: number; pedidos: { pedidoId: number; cooperadoId: number; quantidade: number; excluido: boolean }[] };

/** Pedidos que já fazem parte de alguma consolidação (ignorando a informada). */
export function idsConsolidados(ignorarId?: number): Set<number> {
	return new Set(get(consolidacoes).filter((c) => c.id !== ignorarId).flatMap((c) => c.candidatos.filter((id) => !c.excluidos.includes(id))));
}

/** Pedidos da campanha que ainda podem entrar numa nova consolidação. */
export function pendentesDeConsolidar(campanhaId: number): number[] {
	const usados = idsConsolidados();
	return get(pedidos).filter((p) => p.campanhaId === campanhaId && p.status !== 'Cancelado' && !usados.has(p.id)).map((p) => p.id);
}

/** UC06.1.1 e UC06.1.2: agrupa por insumo os pedidos informados. */
export function agrupar(campanhaId: number, candidatos: number[], excluidos: number[], fechada = false): GrupoInsumo[] {
	const camp = get(campanhas).find((c) => c.id === campanhaId);
	const mapa = new Map<number, GrupoInsumo>();
	for (const p of get(pedidos).filter((p) => candidatos.includes(p.id) && (fechada || p.status !== 'Cancelado')))
		for (const i of p.itens) {
			const g = mapa.get(i.insumoId) ?? { insumoId: i.insumoId, total: 0, precoUnit: camp?.itens.find((x) => x.insumoId === i.insumoId)?.precoUnit ?? i.valorUnit, pedidos: [] };
			const excluido = excluidos.includes(p.id);
			if (!excluido) g.total += i.quantidade;
			g.pedidos.push({ pedidoId: p.id, cooperadoId: p.cooperadoId, quantidade: i.quantidade, excluido });
			mapa.set(i.insumoId, g);
		}
	return [...mapa.values()];
}
/** Itens de uma consolidação já registrada. */
export function gruposDe(c: Consolidacao): GrupoInsumo[] {
	const outras = idsConsolidados(c.id);
	return agrupar(c.campanhaId, c.candidatos.filter((id) => !outras.has(id)), c.excluidos, c.status === 'Fechada');
}
export const valorGrupos = (g: GrupoInsumo[]) => g.reduce((s, x) => s + x.total * x.precoUnit, 0);
