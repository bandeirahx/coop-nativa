<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Info } from 'lucide-svelte';
	let { titulo = '', icone: Icone, children, class: cls = '' }: { titulo?: string; icone?: typeof Info; children: Snippet; class?: string } = $props();
</script>

<section class="rounded-[var(--radius-card)] border border-borda bg-branco p-5 sm:p-6 {cls}">
	{#if titulo}<h2 class="mb-4 flex items-center gap-2 text-lg">{#if Icone}<Icone size={20} class="shrink-0 text-verde-escuro" aria-hidden="true" />{/if}{titulo}</h2>{/if}
	{@render children()}
</section>
