<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import { grupos, itemDashboard } from '#lib/nav.ts';
	let { titulo, uc = '', acoes }: { titulo: string; uc?: string; acoes?: Snippet } = $props();
	const todos = [...grupos.flatMap((g) => g.itens), itemDashboard];
	const secao = $derived(todos.find((i) => i === itemDashboard ? page.url.pathname === i.href : page.url.pathname.startsWith(i.href)));
</script>

<svelte:head><title>{titulo} · Nativa Coop</title></svelte:head>
<div class="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-borda pb-4">
	<h1 class="flex items-center gap-3 text-2xl sm:text-[1.75rem]">
		{#if secao}<secao.icone size={28} class="shrink-0 text-verde-escuro" aria-hidden="true" />{/if}<span>{titulo}</span>
	</h1>
	{#if acoes}<div class="acoes-topo flex flex-wrap gap-2">{@render acoes()}</div>{/if}
</div>
<!-- código do caso de uso (rastreabilidade): vai para o rodapé da tela, pois o main é flex-col -->
{#if uc}<p class="order-last mt-auto pt-8 text-right text-xs text-marrom">{uc}</p>{/if}
