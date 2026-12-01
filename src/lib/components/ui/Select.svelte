<script lang="ts">
	import type { HTMLSelectAttributes } from 'svelte/elements';
	import FormField from './FormField.svelte';
	import type { Info } from 'lucide-svelte';
	type Props = HTMLSelectAttributes & {
		label: string; id: string; erro?: string; dica?: string; icone?: typeof Info; value?: string | number;
		opcoes: { valor: string | number; texto: string }[]; placeholder?: string;
	};
	let { label, id, erro = '', dica = '', icone, value = $bindable(''), opcoes, placeholder = 'Selecione', required, ...resto }: Props = $props();
</script>

<FormField {label} {id} {erro} {dica} {icone} obrigatorio={!!required}>
	{#snippet children(aria)}
		<select {id} bind:value {required} {...aria} {...resto}
			class="min-h-11 w-full rounded-md border bg-branco px-3 text-base text-marrom-escuro {erro ? 'border-2 border-erro' : 'border-controle'}">
			<option value="">{placeholder}</option>
			{#each opcoes as o (o.valor)}<option value={o.valor}>{o.texto}</option>{/each}
		</select>
	{/snippet}
</FormField>
