<script lang="ts">
	import { page } from '$app/state';
	import { get } from 'svelte/store';
	import Guard from '#lib/components/layout/Guard.svelte';
	import PedidoForm from '#lib/components/layout/PedidoForm.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';
	import { pedidos } from '#lib/stores/dados.ts';
	import { idsConsolidados } from '#lib/utils/consolidacao.ts';
	const p = $derived(get(pedidos).find((x) => x.id === Number(page.params.id)));
</script>

<Guard perfis={['gestor']}>
	{#if p && p.status === 'Registrado' && !idsConsolidados().has(p.id)}{#key p.id}<PedidoForm original={p} />{/key}
	{:else if p}<EmptyState titulo="Pedido não pode ser editado" texto="Somente pedidos registrados e ainda não consolidados podem ser alterados." />
	{:else}<EmptyState titulo="Pedido não encontrado" />{/if}
</Guard>
