<script lang="ts">
	import '@fontsource/inter/400.css';
	import '@fontsource/inter/500.css';
	import '@fontsource/inter/600.css';
	import '@fontsource/inter/700.css';
	import '@fontsource/plus-jakarta-sans/600.css';
	import '@fontsource/plus-jakarta-sans/700.css';
	import '@fontsource/plus-jakarta-sans/800.css';
	import './layout.css';
	import { tick } from 'svelte';
	import Toast from '#lib/components/ui/Toast.svelte';
	import '#lib/stores/acessibilidade.ts';
	import type { LayoutProps } from './$types';
	let { children }: LayoutProps = $props();

	// depois de um envio com erro, leva o foco ao primeiro campo inválido
	async function focarErro() {
		await tick();
		document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
	}
</script>

<svelte:window onsubmit={focarErro} />

<a href="#conteudo" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-marrom-escuro focus:px-4 focus:py-2 focus:text-branco">Pular para o conteúdo</a>
{@render children()}
<Toast />
