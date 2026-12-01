<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import ConfirmDialog from '#lib/components/ui/ConfirmDialog.svelte';
	import { compras, recebimentos } from '#lib/stores/dados.ts';
	import { saldoCompra, aguardandoConferencia } from '#lib/utils/recebimento.ts';
	import { nomeFornecedor, nomeInsumo, unidadeInsumo } from '#lib/utils/nomes.ts';
	import { toast } from '#lib/stores/toast.ts';
	import { PackageCheck, X, MessageSquare, ShoppingCart, ClipboardList, Calendar } from 'lucide-svelte';

	let compraId = $state(page.url.searchParams.get('compra') ?? '');
	let dataRec = $state(new Date().toISOString().slice(0, 10));
	let obs = $state('');
	let entregues = $state<Record<number, number | ''>>({});
	let erro = $state('');
	let resumo = $state(false);

	const compra = $derived($compras.find((c) => c.id === +compraId));
	const saldos = $derived(compra ? saldoCompra(compra.id).filter((s) => s.pendente > 0) : []);
	const aberto = $derived((void $recebimentos, compra ? aguardandoConferencia(compra.id) : undefined));
	$effect(() => { entregues = Object.fromEntries(saldos.map((s) => [s.insumoId, s.pendente])); });
	const disponiveis = $derived((void $recebimentos, $compras.filter((c) => c.status !== 'Recebida' && !aguardandoConferencia(c.id))));

	function revisar(e: SubmitEvent) {
		e.preventDefault();
		erro = '';
		if (!compra) return (erro = 'Escolha a compra que está sendo recebida.');
		if (!dataRec) return toast('Informe a data do recebimento.', 'erro');
		if (saldos.some((s) => entregues[s.insumoId] === '' || Number(entregues[s.insumoId]) < 0)) return toast('Informe uma quantidade válida (zero ou mais) para todos os itens.', 'erro');
		if (!saldos.some((s) => Number(entregues[s.insumoId]) > 0)) return toast('Informe a quantidade entregue de pelo menos um item.', 'erro');
		resumo = true;
	}
	function registrar() {
		if (!compra || aguardandoConferencia(compra.id)) return;
		const itens = saldos.map((s) => ({ insumoId: s.insumoId, prevista: s.pendente, entregue: Number(entregues[s.insumoId]), conferida: null }));
		const id = recebimentos.adicionar({ compraId: compra.id, data: dataRec, observacao: obs, status: 'Pendente de conferência', itens });
		toast('Recebimento registrado. Falta conferir antes de entrar no estoque.');
		goto(`/gestao/recebimento/${id}`);
	}
</script>

<PageHeader titulo="Registrar recebimento" uc="RF08: Gerenciar Recebimento de Insumos · UC08.1" />
<form onsubmit={revisar} novalidate class="flex max-w-4xl flex-col gap-6">
	<Card><div class="grid gap-4 sm:grid-cols-2">
		<Select id="compra" icone={ShoppingCart} label="Compra aguardando entrega" bind:value={compraId} erro={erro} required
			opcoes={disponiveis.map((c) => ({ valor: c.id, texto: `#${c.id} · ${nomeFornecedor(c.fornecedorId)}` }))} />
		<Input id="dt" icone={Calendar} label="Data do recebimento" type="date" bind:value={dataRec} required />
	</div></Card>
	{#if aberto}
		<p role="alert" class="rounded-md bg-aviso-claro p-4 font-medium text-aviso-texto">Esta compra já tem o <a class="link" href="/gestao/recebimento/{aberto.id}">recebimento #{aberto.id}</a> aguardando conferência.</p>
	{:else if compra}
		<Card titulo="Itens entregues" icone={ClipboardList}>
			<div class="flex flex-col gap-3">
				{#each saldos as s (s.insumoId)}
					<div class="grid items-center gap-3 border-b border-borda pb-4 sm:grid-cols-[2fr_1fr_1fr]">
						<p class="font-semibold">{nomeInsumo(s.insumoId)}</p>
						<p class="text-sm"><span class="font-semibold text-marrom">Pendente de entrega</span><br />{s.pendente} {unidadeInsumo(s.insumoId)}</p>
						<Input id="r{s.insumoId}" label="Entregue" type="number" value={entregues[s.insumoId] ?? ''} oninput={(e) => (entregues[s.insumoId] = e.currentTarget.value === '' ? '' : Number(e.currentTarget.value))} />
					</div>
				{/each}
			</div>
			<div class="mt-4"><Input id="obs" icone={MessageSquare} label="Observação" bind:value={obs} dica="Descreva avarias ou problemas na entrega, se houver." /></div>
		</Card>
	{/if}
	<div class="acoes flex justify-end gap-3"><Button variante="contorno" href="/gestao/recebimento"><X size={18} aria-hidden="true" />Cancelar</Button><Button type="submit" disabled={!!aberto}><PackageCheck size={18} aria-hidden="true" />Confirmar recebimento</Button></div>
</form>
<ConfirmDialog bind:aberto={resumo} titulo="Registrar este recebimento?" confirmar="Registrar"
	mensagem="{saldos.map((s) => `${nomeInsumo(s.insumoId)}: ${entregues[s.insumoId]}`).join(' · ')}. O estoque ainda não muda: o recebimento fica pendente de conferência."
	onconfirmar={registrar} />
