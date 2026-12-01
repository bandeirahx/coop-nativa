<script lang="ts">
	import { page } from '$app/state';
	import { get } from 'svelte/store';
	import PedidoComForm from '#lib/components/layout/PedidoComForm.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';
	import { pedidosCom } from '#lib/stores/dados.ts';
	const p = $derived(get(pedidosCom).find((x) => x.id === Number(page.params.id)));
</script>

{#if p && p.status === 'Registrado'}{#key p.id}<PedidoComForm original={p} />{/key}
{:else if p}<EmptyState titulo="Pedido não pode ser editado" texto={`O pedido está "${p.status}". Só pedidos "Registrado" podem ser alterados.`} />
{:else}<EmptyState titulo="Pedido não encontrado" />{/if}
