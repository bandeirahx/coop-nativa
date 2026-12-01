<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { get } from 'svelte/store';
	import { untrack } from 'svelte';
	import Guard from '#lib/components/layout/Guard.svelte';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';
	import { recebimentos, compras } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { saldoCompra } from '#lib/utils/recebimento.ts';
	import { nomeInsumo, unidadeInsumo } from '#lib/utils/nomes.ts';
	import { toast } from '#lib/stores/toast.ts';
	import { ClipboardCheck, X, TriangleAlert, CircleCheck, MessageSquare } from 'lucide-svelte';

	const r = $derived($recebimentos.find((x) => x.id === Number(page.params.id)));
	let qtds = $state<Record<number, number | ''>>(untrack(() => Object.fromEntries(
		(get(recebimentos).find((x) => x.id === Number(page.params.id))?.itens ?? []).map((i) => [i.insumoId, i.entregue]))));
	let divergencia = $state('');
	let erro = $state('');

	function confirmar(e: SubmitEvent) {
		e.preventDefault();
		erro = '';
		if (!r || r.status !== 'Pendente de conferência') return;
		if (r.itens.some((i) => qtds[i.insumoId] === '' || Number(qtds[i.insumoId]) < 0)) return toast('Informe uma quantidade válida (zero ou mais) para todos os itens.', 'erro');
		if (r.itens.some((i) => Number(qtds[i.insumoId]) !== i.prevista) && !divergencia.trim()) return (erro = 'Descreva a divergência encontrada.');
		recebimentos.alterar(r.id, {
			status: 'Conferido',
			conferidoPor: $usuario?.nome ?? '—',
			divergencia: divergencia.trim(),
			itens: r.itens.map((i) => ({ ...i, conferida: Number(qtds[i.insumoId]) }))
		});
		const falta = saldoCompra(r.compraId).some((s) => s.pendente > 0);
		compras.alterar(r.compraId, { status: falta ? 'Recebida parcialmente' : 'Recebida' });
		toast('Conferência registrada. Agora registre a entrada no estoque.');
		goto(`/gestao/recebimento/${r.id}`);
	}
</script>

<Guard perfis={['operacional']}>
	{#if !r}<EmptyState titulo="Recebimento não encontrado" />
	{:else if r.status !== 'Pendente de conferência'}<EmptyState titulo="Recebimento já conferido" texto="Não há conferência pendente para este recebimento." />
	{:else}
		<PageHeader titulo="Conferir recebimento #{r.id}" uc="RF08: Gerenciar Recebimento de Insumos · UC08.3" />
		<form onsubmit={confirmar} novalidate class="flex max-w-4xl flex-col gap-6">
			<Card titulo="Conferência item a item" icone={ClipboardCheck}>
				<div class="flex flex-col gap-3">
					{#each r.itens as i (i.insumoId)}
						{@const q = Number(qtds[i.insumoId] || 0)}
						<div class="grid items-center gap-3 border-b border-borda pb-4 sm:grid-cols-[2fr_1fr_1fr_1.2fr]">
							<p class="font-semibold">{nomeInsumo(i.insumoId)}</p>
							<p class="text-sm"><span class="font-semibold text-marrom">Previsto</span><br />{i.prevista} {unidadeInsumo(i.insumoId)}</p>
							<Input id="k{i.insumoId}" label="Aceito" type="number" value={qtds[i.insumoId] ?? ''} oninput={(e) => (qtds[i.insumoId] = e.currentTarget.value === '' ? '' : Number(e.currentTarget.value))} />
							<p class="flex items-center gap-1 text-sm font-semibold {q === i.prevista ? 'text-verde-escuro' : 'text-aviso-texto'}">
								{#if q === i.prevista}<CircleCheck size={18} aria-hidden="true" />Conferido{:else}<TriangleAlert size={18} aria-hidden="true" />Divergência ({q - i.prevista > 0 ? '+' : ''}{q - i.prevista}){/if}</p>
						</div>
					{/each}
				</div>
				<div class="mt-4"><Input id="div" icone={MessageSquare} label="Descrição da divergência" bind:value={divergencia} erro={erro} dica="Obrigatória se algo estiver diferente do previsto (quantidade ou produto)." /></div>
			</Card>
			<div class="acoes flex justify-end gap-3"><Button variante="contorno" href="/gestao/recebimento/{r.id}"><X size={18} aria-hidden="true" />Cancelar</Button><Button type="submit"><ClipboardCheck size={18} aria-hidden="true" />Confirmar conferência</Button></div>
		</form>
	{/if}
</Guard>
