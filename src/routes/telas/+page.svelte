<script lang="ts">
	import { ClipboardList, UserCog, Wheat } from 'lucide-svelte';
	import Logo from '#lib/components/ui/Logo.svelte';
	import { telas } from '#lib/telas.ts';
	import { entrar, type Perfil } from '#lib/stores/auth.ts';
	import Button from '#lib/components/ui/Button.svelte';
	const grupos = Object.entries(Object.groupBy(telas, (t) => `${t.rf}: ${t.rfTitulo}`));
	const rotuloPerfil = { gestor: 'Gestor', operacional: 'Operacional', agricultor: 'Agricultor', publico: 'Público' };
	const usar = (p: Perfil) => entrar(p);
</script>

<svelte:head><title>Índice de telas · Nativa Coop</title></svelte:head>
<main id="conteudo" tabindex="-1" class="mx-auto max-w-4xl p-6">
	<Logo class="mb-4 h-12 w-auto" />
	<h1 class="text-3xl">Índice de telas</h1>
	<p class="mt-1 text-marrom">Para tirar os prints do documento. Escolha o perfil e abra cada tela.</p>
	<div class="my-4 flex flex-wrap gap-2">
		<Button variante="contorno" onclick={() => usar('gestor')}><UserCog size={18} aria-hidden="true" />Entrar como Gestor</Button>
		<Button variante="contorno" onclick={() => usar('operacional')}><ClipboardList size={18} aria-hidden="true" />Entrar como Operacional</Button>
		<Button variante="contorno" onclick={() => usar('agricultor')}><Wheat size={18} aria-hidden="true" />Entrar como Agricultor</Button>
	</div>
	{#each grupos as [titulo, itens]}
		<section class="mt-8"><h2 class="mb-2 text-xl">{titulo}</h2>
			<ul class="divide-y divide-borda rounded-[var(--radius-card)] border border-borda">
				{#each itens ?? [] as t}
					<li class="flex flex-wrap items-center justify-between gap-2 p-3"><span><strong class="text-verde-escuro">{t.uc}</strong> · {t.titulo} <span class="text-xs text-marrom">({rotuloPerfil[t.perfil]})</span></span>
						<a class="link break-all" href={t.rota}>{t.rota}</a></li>
				{/each}
			</ul></section>
	{/each}
</main>
