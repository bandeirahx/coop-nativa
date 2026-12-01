<script lang="ts">
	import type { Snippet } from 'svelte';
	import {
		cooperados, campanhas, pedidos, compras, estoque, distribuicoes, pedidosCom
	} from '#lib/stores/dados.ts';

	type Modulo = 'cooperados' | 'compras' | 'estoque' | 'comercializacao';

	let {
		modulo,
		titulo,
		subtitulo,
		uc,
		acoes,
		metricas
	}: {
		modulo?: Modulo;
		titulo: string;
		subtitulo?: string;
		uc?: string;
		acoes?: Snippet;
		metricas?: Snippet;
	} = $props();

	/* Imagem e overlay por módulo (URLs reais, nao referencias a variaveis CSS) */
	const modImage = $derived(({
		cooperados: '/images/novas/heroes/cooperados.webp',
		compras: '/images/novas/heroes/compras.webp',
		estoque: '/images/novas/heroes/estoque.webp',
		comercializacao: '/images/novas/heroes/comercializacao.webp'
	} as Record<string, string>)[modulo ?? ''] ?? '/images/novas/heroes/landing.webp');

	const modOverlayA = $derived(({
		cooperados: 'color-mix(in srgb, #C4552A 75%, transparent)',
		compras: 'color-mix(in srgb, #D9A020 72%, transparent)',
		estoque: 'color-mix(in srgb, #7A2E2E 75%, transparent)',
		comercializacao: 'color-mix(in srgb, #2E4A6B 75%, transparent)'
	} as Record<string, string>)[modulo ?? ''] ?? 'color-mix(in srgb, var(--cor-base-marrom-profundo) 70%, transparent)');

	const modOverlayB = $derived(({
		cooperados: 'color-mix(in srgb, #C4552A 55%, transparent)',
		compras: 'color-mix(in srgb, #D9A020 50%, transparent)',
		estoque: 'color-mix(in srgb, #7A2E2E 55%, transparent)',
		comercializacao: 'color-mix(in srgb, #2E4A6B 55%, transparent)'
	} as Record<string, string>)[modulo ?? ''] ?? 'color-mix(in srgb, var(--cor-base-cafe) 68%, transparent)');

	const classes = $derived(`hero-modulo ${modulo ? `mod-${modulo}` : ''} rounded-[var(--raio-card)] textura-fundo`);

	/* Métricas reais do módulo, exibidas quando a tela não fornece suas próprias. */
	const total = $derived(
		modulo === 'cooperados' ? $cooperados.length
			: modulo === 'compras' ? $campanhas.length + $pedidos.length + $compras.length
			: modulo === 'estoque' ? $estoque.length + $distribuicoes.length
			: modulo === 'comercializacao' ? $pedidosCom.length : 0
	);
	const andamento = $derived(
		modulo === 'cooperados' ? $cooperados.filter((c) => c.status === 'Ativo').length
			: modulo === 'compras' ? $campanhas.filter((c) => c.status === 'Aberta').length
			: modulo === 'estoque' ? $distribuicoes.filter((d) => d.status === 'Registrada').length
			: modulo === 'comercializacao' ? $pedidosCom.filter((p) => p.status === 'Em preparação').length : 0
	);
	const atencao = $derived(
		modulo === 'cooperados' ? $cooperados.filter((c) => c.status === 'Inativo').length
			: modulo === 'compras' ? $pedidos.filter((p) => p.status === 'Registrado').length
			: modulo === 'estoque' ? $estoque.filter((e) => e.qtd < e.minimo).length
			: modulo === 'comercializacao' ? $pedidosCom.filter((p) => p.status === 'Registrado').length : 0
	);
</script>

<svelte:head><title>{titulo} · Nativa Coop</title></svelte:head>

<section class={classes} style="--mod-image: {modImage}; --mod-overlay-a: {modOverlayA}; --mod-overlay-b: {modOverlayB};">
	<div class="relative z-10 mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:px-8">
		<div>
			{#if uc}<p class="mb-1 text-xs font-bold tracking-[0.18em] text-areia/85 uppercase">{uc}</p>{/if}
			<h1>{titulo}</h1>
			{#if subtitulo}<p class="mt-2 max-w-2xl text-base text-areia/90">{subtitulo}</p>{/if}
			{#if acoes}<div class="mt-3 flex flex-wrap gap-3">{@render acoes()}</div>{/if}
		</div>
		{#if metricas}
			<div class="mt-auto flex flex-wrap gap-x-8 gap-y-3 border-t border-areia/25 pt-3">{@render metricas()}</div>
		{:else if modulo}
			<div class="mt-auto flex flex-wrap gap-x-8 gap-y-3 border-t border-areia/25 pt-3">
				<div><p class="metrica">{total}</p><p class="text-xs font-semibold tracking-wide text-areia/80 uppercase">no módulo</p></div>
				<div><p class="metrica">{andamento}</p><p class="text-xs font-semibold tracking-wide text-areia/80 uppercase">em andamento</p></div>
				<div><p class="metrica">{atencao}</p><p class="text-xs font-semibold tracking-wide text-areia/80 uppercase">requer atenção</p></div>
			</div>
		{/if}
	</div>
</section>
