<script lang="ts">
	import { Layers, Megaphone, X } from 'lucide-svelte';
	import { goto } from '$app/navigation';
	import Guard from '#lib/components/layout/Guard.svelte';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import ConsolidacaoItens from '#lib/components/layout/ConsolidacaoItens.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { campanhas, consolidacoes, pedidos } from '#lib/stores/dados.ts';
	import { linhasPendentes, validarQuantidades } from '#lib/utils/consolidacao.ts';
	import { toast } from '#lib/stores/toast.ts';

	let campId = $state('');
	let qtds = $state<Record<string, number | '' | null>>({});
	let erros = $state<Record<string, string>>({});
	let erro = $state('');
	const linhas = $derived((void $pedidos, void $consolidacoes, campId ? linhasPendentes(+campId) : []));
	const temPedidos = $derived($pedidos.some((p) => p.campanhaId === +campId && p.status !== 'Cancelado'));
	// começa com o saldo pendente inteiro; o gestor reduz ou esvazia para consolidar só uma parte
	$effect(() => { qtds = Object.fromEntries(linhas.map((l) => [l.chave, l.pendente])); erros = {}; erro = ''; });

	function consolidar(e: SubmitEvent) {
		e.preventDefault();
		erro = '';
		if (!campId) return (erro = 'Escolha a campanha que será consolidada.');
		const r = validarQuantidades(linhas, qtds);
		erros = r.erros;
		if (Object.keys(r.erros).length) return toast('Corrija os campos destacados.', 'erro');
		if (!r.itens.length) return toast('Informe a quantidade de pelo menos um item.', 'erro');
		const id = consolidacoes.adicionar({ campanhaId: +campId, data: new Date().toISOString().slice(0, 10), status: 'Aberta', itens: r.itens });
		toast('Solicitações consolidadas com sucesso.');
		goto(`/gestao/consolidacao/${id}`);
	}
</script>

<Guard perfis={['gestor', 'operacional']}>
	<PageHeader titulo="Consolidar solicitações" uc="RF06 · UC06.1 · UC06.1.1 · UC06.1.2" />
	<form onsubmit={consolidar} novalidate class="flex flex-col gap-4">
		<Card class="max-w-xl"><Select id="camp" icone={Megaphone} label="Campanha em consolidação" bind:value={campId} erro={erro} required
			dica="Para consolidar, encerre antes os pedidos na tela da campanha."
			opcoes={$campanhas.filter((c) => c.status === 'Em consolidação').map((c) => ({ valor: c.id, texto: c.nome }))} /></Card>
		{#if campId && linhas.length}
			<ConsolidacaoItens {linhas} bind:qtds {erros} />
		{:else if campId}
			<p role="alert" class="rounded-md bg-aviso-claro p-4 font-medium text-aviso-texto">{temPedidos
				? 'Os pedidos desta campanha já foram consolidados por completo. Não há quantidade disponível para uma nova consolidação.'
				: 'Não há pedidos registrados nesta campanha para consolidação.'}</p>
		{/if}
		<div class="acoes flex justify-end gap-3"><Button variante="contorno" href="/gestao/consolidacao"><X size={18} aria-hidden="true" />Cancelar</Button>
			<Button type="submit"><Layers size={18} aria-hidden="true" />Consolidar</Button></div>
	</form>
</Guard>
