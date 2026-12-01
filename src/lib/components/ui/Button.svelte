<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	type Props = HTMLButtonAttributes & {
		variante?: 'primario' | 'secundario' | 'contorno' | 'perigo';
		grande?: boolean;
		href?: string;
		children: Snippet;
	};
	let { variante = 'primario', grande = false, href, children, class: cls = '', type = 'button', ...resto }: Props = $props();

	const base =
		'inline-flex items-center justify-center gap-2 rounded-md border text-center font-semibold leading-tight transition-colors disabled:cursor-not-allowed disabled:opacity-50';
	const tam = $derived(grande ? 'min-h-13 px-6 py-2 text-lg' : 'min-h-11 px-4 py-2 text-[0.9375rem]');
	// verde-escuro com texto branco: contraste 5,2:1 (AA em qualquer tamanho)
	const cor = $derived(
		{
			primario: 'border-transparent bg-verde-escuro text-branco hover:brightness-85',
			secundario: 'border-transparent bg-marrom text-branco hover:bg-marrom-escuro',
			contorno: 'border-controle bg-branco text-marrom-escuro hover:bg-marrom-claro',
			perigo: 'border-transparent bg-erro text-branco hover:brightness-85'
		}[variante]
	);
</script>

{#if href}
	<a {href} class="{base} {tam} {cor} {cls}">{@render children()}</a>
{:else}
	<button {type} class="{base} {tam} {cor} {cls}" {...resto}>{@render children()}</button>
{/if}
