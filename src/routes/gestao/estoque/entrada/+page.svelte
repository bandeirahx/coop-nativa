<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import ConfirmDialog from '#lib/components/ui/ConfirmDialog.svelte';
	import { recebimentos } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { movimentar, saldo } from '#lib/utils/estoque.ts';
	import { nomeInsumo, unidadeInsumo } from '#lib/utils/nomes.ts';
	import { data } from '#lib/utils/formato.ts';
	import { toast } from '#lib/stores/toast.ts';
	import { PackageCheck, X, Warehouse } from 'lucide-svelte';

	let recId = $state(page.url.searchParams.get('recebimento') ?? '');
	let erro = $state('');
	let confirmando = $state(false);
	const conferidos = $derived($recebimentos.filter((r) => r.status === 'Conferido'));
	const r = $derived(conferidos.find((x) => x.id === +recId));
	const itens = $derived((r?.itens ?? []).filter((i) => (i.conferida ?? 0) > 0));

	function revisar(e: SubmitEvent) {
		e.preventDefault();
		erro = '';
		if (!r) return (erro = 'Escolha um recebimento conferido.');
		confirmando = true;
	}
	function registrar() {
		if (!r || r.status !== 'Conferido') return toast('Este recebimento já foi registrado no estoque.', 'erro');
		const alvo = r, lista = itens;
		// muda o estado antes das movimentações para a mesma origem não ser lançada duas vezes (RN11)
		recebimentos.alterar(alvo.id, { status: 'Lançado no estoque', entradaPor: $usuario?.nome ?? '—' });
		for (const i of lista) movimentar('entrada', i.insumoId, i.conferida!, `Recebimento #${alvo.id} da compra #${alvo.compraId}`, `Compra coletiva #${alvo.compraId}`);
		toast('Entrada registrada e estoque atualizado.');
		goto('/gestao/estoque');
	}
</script>

<PageHeader titulo="Registrar entrada no estoque" uc="RF09: Gerenciar Estoque · UC09.1" />
{#if !conferidos.length}
	<p class="mb-4 rounded-md bg-aviso-claro p-4 font-medium text-aviso-texto">Não há insumos conferidos aguardando entrada no estoque.</p>
{/if}
<form onsubmit={revisar} novalidate class="flex max-w-3xl flex-col gap-6">
	<Card><Select id="rec" icone={Warehouse} label="Recebimento conferido" bind:value={recId} erro={erro} required
		opcoes={conferidos.map((x) => ({ valor: x.id, texto: `#${x.id} · compra #${x.compraId} · ${data(x.data)}` }))} /></Card>
	{#if r}
		<Table colunas={['Insumo', 'Saldo atual', 'Entrada', 'Saldo após']}>
			{#each itens as i}<tr><td data-label="Insumo">{nomeInsumo(i.insumoId)}</td><td data-label="Saldo atual">{saldo(i.insumoId)}</td><td data-label="Entrada">{i.conferida} {unidadeInsumo(i.insumoId)}</td><td data-label="Saldo após">{saldo(i.insumoId) + (i.conferida ?? 0)}</td></tr>{/each}
		</Table>
	{/if}
	<div class="acoes flex justify-end gap-3"><Button variante="contorno" href="/gestao/estoque"><X size={18} aria-hidden="true" />Cancelar</Button><Button type="submit"><PackageCheck size={18} aria-hidden="true" />Registrar entrada</Button></div>
</form>
<ConfirmDialog bind:aberto={confirmando} titulo="Confirmar entrada no estoque?" mensagem="A entrada é registrada uma única vez." confirmar="Confirmar entrada" onconfirmar={registrar} />
