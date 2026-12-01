<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Info } from 'lucide-svelte';
	let { label, id, erro = '', dica = '', obrigatorio = false, icone: Icone, children }: {
		label: string; id: string; erro?: string; dica?: string; obrigatorio?: boolean; icone?: typeof Info;
		children: Snippet<[{ 'aria-describedby': string | undefined; 'aria-invalid': boolean }]>;
	} = $props();
	const desc = $derived(erro ? `${id}-erro` : dica ? `${id}-dica` : undefined);
</script>

<div class="flex flex-col gap-1.5">
	<label for={id} class="flex items-center gap-1.5 text-sm font-semibold text-marrom">
		{#if Icone}<Icone size={16} class="shrink-0" aria-hidden="true" />{/if}{label}{#if obrigatorio}<span class="text-erro" aria-hidden="true"> *</span>{/if}
	</label>
	{@render children({ 'aria-describedby': desc, 'aria-invalid': !!erro })}
	{#if erro}<p id="{id}-erro" role="alert" class="text-sm font-medium text-erro">{erro}</p>
	{:else if dica}<p id="{id}-dica" class="text-sm text-marrom">{dica}</p>{/if}
</div>
