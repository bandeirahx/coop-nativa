<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Filter, ChevronDown } from 'lucide-svelte';
	let { children, class: cls = '', ativos = 0 }: { children: Snippet; class?: string; ativos?: number } = $props();
	const id = $props.id();
	let aberto = $state(false);
</script>

<!-- no celular os filtros ficam recolhidos para a lista aparecer logo; no computador, sempre visíveis -->
<div class="mb-4">
	<button type="button" class="flex min-h-12 w-full items-center gap-2 rounded-md border border-controle bg-branco px-4 font-semibold sm:hidden"
		aria-expanded={aberto} aria-controls={id} onclick={() => (aberto = !aberto)}>
		<Filter size={18} aria-hidden="true" />
		<span class="flex-1 text-left">Filtrar e buscar{#if ativos} <span class="font-normal text-marrom">({ativos} em uso)</span>{/if}</span>
		<ChevronDown size={18} class="transition-transform {aberto ? 'rotate-180' : ''}" aria-hidden="true" />
	</button>
	<div {id} class="gap-3 rounded-[var(--radius-card)] border border-borda bg-branco p-4 max-sm:mt-2 sm:grid {aberto ? 'grid' : 'hidden'} {cls}">
		{@render children()}
	</div>
</div>
