<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import FormField from './FormField.svelte';
	import type { Info } from 'lucide-svelte';
	type Props = HTMLInputAttributes & { label: string; id: string; erro?: string; dica?: string; icone?: typeof Info; value?: string | number | null };
	let { label, id, erro = '', dica = '', icone, value = $bindable(''), required, ...resto }: Props = $props();
</script>

<FormField {label} {id} {erro} {dica} {icone} obrigatorio={!!required}>
	{#snippet children(aria)}
		<input {id} bind:value {required} {...aria} {...resto}
			class="min-h-11 w-full rounded-md border bg-branco px-3 text-base text-marrom-escuro placeholder:text-marrom/80 {erro ? 'border-2 border-erro' : 'border-controle'}" />
	{/snippet}
</FormField>
