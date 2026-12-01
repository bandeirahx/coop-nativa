import { get } from 'svelte/store';
import { pedidos, campanhas, consolidacoes } from '#lib/stores/dados.ts';
import type { Consolidacao, ItemConsolidado } from '#lib/mock/tipos.ts';

export type LinhaPendente = { chave: string; pedidoId: number; cooperadoId: number; insumoId: number; solicitada: number; pendente: number };
export type GrupoInsumo = { insumoId: number; total: number; precoUnit: number; pedidos: { pedidoId: number; cooperadoId: number; quantidade: number }[] };

export const chaveItem = (pedidoId: number, insumoId: number) => `${pedidoId}-${insumoId}`;

/** Quantidade de um item de pedido já consolidada (ignorando a consolidação informada). */
function consolidada(pedidoId: number, insumoId: number, ignorarId?: number) {
	return get(consolidacoes)
		.filter((c) => c.id !== ignorarId)
		.flatMap((c) => c.itens)
		.filter((i) => i.pedidoId === pedidoId && i.insumoId === insumoId)
		.reduce((s, i) => s + i.quantidade, 0);
}

/** Pedidos com alguma quantidade consolidada: não podem mais ser editados (UC05.3). */
export const idsConsolidados = () => new Set(get(consolidacoes).flatMap((c) => c.itens.map((i) => i.pedidoId)));

/** Itens de pedidos da campanha com saldo pendente de consolidação (UC06.1.1). */
export function linhasPendentes(campanhaId: number, ignorarId?: number): LinhaPendente[] {
	return get(pedidos)
		.filter((p) => p.campanhaId === campanhaId && p.status !== 'Cancelado')
		.flatMap((p) =>
			p.itens.map((i) => ({
				chave: chaveItem(p.id, i.insumoId), pedidoId: p.id, cooperadoId: p.cooperadoId, insumoId: i.insumoId,
				solicitada: i.quantidade, pendente: i.quantidade - consolidada(p.id, i.insumoId, ignorarId)
			}))
		)
		.filter((l) => l.pendente > 0);
}

/** RN06: soma por insumo (código e unidade) os itens informados. */
export function agrupar(campanhaId: number, itens: ItemConsolidado[]): GrupoInsumo[] {
	const camp = get(campanhas).find((c) => c.id === campanhaId);
	const mapa = new Map<number, GrupoInsumo>();
	for (const i of itens) {
		const pedido = get(pedidos).find((p) => p.id === i.pedidoId);
		const g = mapa.get(i.insumoId) ?? { insumoId: i.insumoId, total: 0, precoUnit: camp?.itens.find((x) => x.insumoId === i.insumoId)?.precoUnit ?? 0, pedidos: [] };
		g.total += i.quantidade;
		g.pedidos.push({ pedidoId: i.pedidoId, cooperadoId: pedido?.cooperadoId ?? 0, quantidade: i.quantidade });
		mapa.set(i.insumoId, g);
	}
	return [...mapa.values()];
}
export const gruposDe = (c: Consolidacao) => agrupar(c.campanhaId, c.itens);
export const valorGrupos = (g: GrupoInsumo[]) => g.reduce((s, x) => s + x.total * x.precoUnit, 0);

/**
 * Converte os campos digitados em itens consolidados. Campo vazio = não incluir;
 * zero, negativo ou acima do saldo pendente é erro (UC06.1).
 */
export function validarQuantidades(linhas: LinhaPendente[], qtds: Record<string, number | '' | null | undefined>) {
	const erros: Record<string, string> = {};
	const itens: ItemConsolidado[] = [];
	for (const l of linhas) {
		const bruto = qtds[l.chave];
		if (bruto === '' || bruto === null || bruto === undefined) continue;
		const q = Number(bruto);
		if (!(q > 0)) erros[l.chave] = 'Informe um valor maior que zero ou deixe vazio.';
		else if (q > l.pendente) erros[l.chave] = `Acima do saldo pendente (${l.pendente}).`;
		else itens.push({ pedidoId: l.pedidoId, insumoId: l.insumoId, quantidade: q });
	}
	return { erros, itens };
}
