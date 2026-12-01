<script lang="ts">
	import { page } from '$app/state';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import GruposConsolidados from '#lib/components/layout/GruposConsolidados.svelte';
	import ConsolidacaoItens from '#lib/components/layout/ConsolidacaoItens.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';
	import { consolidacoes, campanhas, pedidos } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { podeEscrever } from '#lib/nav.ts';
	import { gruposDe, valorGrupos, linhasPendentes, validarQuantidades, chaveItem } from '#lib/utils/consolidacao.ts';
	import { toast } from '#lib/stores/toast.ts';
	import { nomeCampanha } from '#lib/utils/nomes.ts';
	import { moeda, data } from '#lib/utils/formato.ts';
	import { ArrowLeft, ShoppingCart, Pencil, Save, X } from 'lucide-svelte';

	const c = $derived($consolidacoes.find((x) => x.id === Number(page.params.id)));
	const camp = $derived($campanhas.find((x) => x.id === c?.campanhaId));
	const grupos = $derived((void $pedidos, c ? gruposDe(c) : []));
	const gestor = $derived(podeEscrever($usuario?.perfil, 'consolidacao'));
	// UC06.3: só com a campanha em consolidação e antes de a compra ser feita
	const editavel = $derived(gestor && c?.status === 'Aberta' && camp?.status === 'Em consolidação');

	let editando = $state(false);
	let qtds = $state<Record<string, number | '' | null>>({});
	let erros = $state<Record<string, string>>({});
	const linhas = $derived(c && editando ? linhasPendentes(c.campanhaId, c.id) : []);

	function editar() {
		qtds = Object.fromEntries((c?.itens ?? []).map((i) => [chaveItem(i.pedidoId, i.insumoId), i.quantidade]));
		erros = {};
		editando = true;
	}
	function salvar(e: SubmitEvent) {
		e.preventDefault();
		if (!c) return;
		const r = validarQuantidades(linhas, qtds);
		erros = r.erros;
		if (Object.keys(r.erros).length) return toast('Corrija os campos destacados.', 'erro');
		if (!r.itens.length) return toast('A consolidação precisa ter ao menos um item.', 'erro');
		consolidacoes.alterar(c.id, { itens: r.itens });
		editando = false;
		toast('Consolidação atualizada.');
	}
</script>

{#if !c}<EmptyState titulo="Consolidação não encontrada" />{:else}
	<PageHeader titulo="Consolidação #{c.id} · {nomeCampanha(c.campanhaId)}" uc="RF06 · UC06.2 · UC06.3 · UC06.1.3">
		{#snippet acoes()}<Button href="/gestao/consolidacao" variante="contorno"><ArrowLeft size={16} aria-hidden="true" />Voltar</Button>
			{#if editavel && !editando}<Button variante="contorno" onclick={editar}><Pencil size={16} aria-hidden="true" />Atualizar quantidades</Button>{/if}
			{#if c.status === 'Aberta' && !editando}<Button href="/gestao/compras/nova?consolidacao={c.id}"><ShoppingCart size={16} aria-hidden="true" />Gerar compra coletiva</Button>{/if}{/snippet}
	</PageHeader>
	<p class="mb-4 flex items-center gap-3 text-sm">Data: {data(c.data)} <Badge status={c.status} /></p>
	{#if editando}
		<form onsubmit={salvar} novalidate class="flex flex-col gap-4">
			<p class="text-sm text-marrom">Deixe o campo vazio para tirar o item desta consolidação. O que sobrar continua pendente.</p>
			<ConsolidacaoItens {linhas} bind:qtds {erros} />
			<div class="acoes flex justify-end gap-3"><Button variante="contorno" onclick={() => (editando = false)}><X size={18} aria-hidden="true" />Cancelar</Button><Button type="submit"><Save size={18} aria-hidden="true" />Salvar consolidação</Button></div>
		</form>
	{:else}
		<GruposConsolidados {grupos} />
		<p class="mt-4 text-right font-titulo text-xl font-bold text-marrom">Valor estimado: {moeda(valorGrupos(grupos))}</p>
	{/if}
{/if}
