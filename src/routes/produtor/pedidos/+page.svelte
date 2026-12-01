<script lang="ts">
	import { ClipboardList, Megaphone, Calendar, Eye } from 'lucide-svelte';
	import { pedidos } from '#lib/stores/dados.ts';
	import { meuCoop } from '#lib/stores/produtor.ts';
	import StatusGrande from '#lib/components/ui/StatusGrande.svelte';
	import { totalPedido, situacaoPedido } from '#lib/utils/regras.ts';
	import { nomeCampanha } from '#lib/utils/nomes.ts';
	import { data, moeda } from '#lib/utils/formato.ts';
	const meus = $derived($pedidos.filter((p) => p.cooperadoId === $meuCoop?.id).reverse());
</script>

<svelte:head><title>Meus pedidos · Nativa Coop</title></svelte:head>
<h1 class="mb-5 flex items-center gap-3 text-3xl"><ClipboardList size={32} class="text-verde-escuro" aria-hidden="true" />Meus pedidos</h1>
{#if !meus.length}<p class="rounded-md bg-branco p-6 text-center">Você ainda não fez nenhum pedido.</p>{/if}
<ul class="flex flex-col gap-4">
	{#each meus as p}
		<li><a href="/produtor/pedidos/{p.id}" class="block rounded-[var(--radius-card)] border border-borda bg-branco p-5  hover:border-verde">
			<p class="flex items-center gap-2 text-xl font-bold"><ClipboardList size={24} class="text-verde-escuro" aria-hidden="true" />Pedido #{p.id}</p>
			<p class="mt-1 flex items-start gap-2 text-marrom"><Megaphone size={18} class="mt-1.5 shrink-0" aria-hidden="true" />{nomeCampanha(p.campanhaId)}</p>
			<p class="flex items-center gap-2 text-marrom"><Calendar size={18} class="shrink-0" aria-hidden="true" />{data(p.data)}</p>
			<p class="my-2 font-titulo text-2xl font-extrabold">{moeda(totalPedido(p))}</p><StatusGrande status={situacaoPedido(p)} />
			<span class="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-md border border-controle font-bold text-verde-escuro"><Eye size={22} aria-hidden="true" />Ver detalhes</span></a></li>
	{/each}
</ul>
<p class="order-last mt-8 text-right text-xs text-marrom">UC05.2</p>
