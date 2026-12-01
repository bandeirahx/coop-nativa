<script lang="ts">
	import { MapPinned, Ruler, Sprout, MapPin, Wheat } from 'lucide-svelte';
	import { propriedades } from '#lib/stores/dados.ts';
	import { meuCoop } from '#lib/stores/produtor.ts';
	const minhas = $derived($propriedades.filter((p) => p.cooperadoId === $meuCoop?.id));
</script>

<svelte:head><title>Minhas propriedades · Nativa Coop</title></svelte:head>
<h1 class="mb-5 flex items-center gap-3 text-3xl"><MapPinned size={32} class="shrink-0 text-verde-escuro" aria-hidden="true" />Minhas propriedades</h1>
{#if !minhas.length}<p class="rounded-md bg-branco p-6 text-center">Nenhuma propriedade cadastrada.</p>{/if}
<ul class="flex flex-col gap-4">
	{#each minhas as p}
		<li class="rounded-[var(--radius-card)] border border-borda bg-branco p-5"><h2 class="text-xl">{p.nome}</h2>
			<p class="mt-2 flex items-start gap-2 text-marrom"><Ruler size={20} class="mt-1 shrink-0" aria-hidden="true" />{p.municipio} · {p.areaTotal} hectares</p>
			<p class="flex items-start gap-2"><Sprout size={20} class="mt-1 shrink-0" aria-hidden="true" /><span>Produção: <strong>{p.tipoProducao}</strong></span></p>
			<p class="flex items-start gap-2 text-marrom"><MapPin size={20} class="mt-1 shrink-0" aria-hidden="true" />{p.endereco}</p></li>
	{/each}
</ul>
<a href="/produtor/capacidade" class="mt-5 inline-flex min-h-14 w-full items-center justify-center rounded-md bg-verde-escuro px-6 text-center text-xl font-bold text-branco"><Wheat size={24} class="mr-2 shrink-0" aria-hidden="true" />Ver o que posso produzir</a>
<p class="order-last mt-8 text-right text-xs text-marrom">UC02.3 · somente consulta</p>
