<script lang="ts">
	import Logo from '#lib/components/ui/Logo.svelte';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import Carregar from '#lib/components/ui/Carregar.svelte';
	import Guard from '#lib/components/layout/Guard.svelte';
	import AccessibilityBar from '#lib/components/layout/AccessibilityBar.svelte';
	import { sair } from '#lib/stores/auth.ts';
	import { House, ClipboardList, Megaphone, UserRound, LogOut } from 'lucide-svelte';
	let { children } = $props();
	const itens = [
		{ h: '/produtor', t: 'Início', i: House }, { h: '/produtor/pedidos', t: 'Meus pedidos', i: ClipboardList },
		{ h: '/produtor/campanhas', t: 'Campanhas', i: Megaphone }, { h: '/produtor/dados', t: 'Meus dados', i: UserRound }
	];
	const ativo = (h: string) => (h === '/produtor' ? page.url.pathname === h : page.url.pathname.startsWith(h));
</script>

<Guard perfis={['agricultor']}>
	<div class="min-h-dvh bg-marrom-claro pb-24 text-[1.125rem] leading-[1.6] md:pb-8">
		<header class="border-b border-borda bg-branco">
			<div class="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-x-2 gap-y-1 px-3 py-2">
				<a href="/produtor"><Logo rotulo="Nativa Coop – início" class="h-6 min-[400px]:h-7 sm:h-9" /></a>
				<div class="ml-auto flex items-center gap-1">
					<AccessibilityBar />
					<button type="button" class="btn-barra" onclick={() => { sair(); goto('/login'); }}><LogOut size={20} aria-hidden="true" /><span>Sair</span></button>
				</div>
			</div>
		</header>
		<!-- no computador a navegação fica no topo; no celular, fixa embaixo -->
		<nav aria-label="Menu do produtor" class="fixed inset-x-0 bottom-0 z-30 border-t border-controle bg-branco md:static md:border-t-0 md:border-b md:border-borda">
			<ul class="mx-auto grid max-w-2xl grid-cols-4">
				{#each itens as n (n.h)}
					<li><a href={n.h} aria-current={ativo(n.h) ? 'page' : undefined}
						class="flex h-full min-h-16 flex-col items-center justify-center gap-0.5 border-t-4 px-1 text-center text-sm leading-tight font-semibold focus-visible:!-outline-offset-4 md:min-h-14 md:flex-row md:gap-2 md:border-t-0 md:border-b-4 {ativo(n.h) ? 'border-verde-escuro text-verde-escuro' : 'border-transparent text-marrom'}">
						<n.i size={24} class="shrink-0" aria-hidden="true" />{n.t}</a></li>
				{/each}
			</ul>
		</nav>
		<main id="conteudo" tabindex="-1" class="mx-auto flex max-w-2xl flex-col px-4 py-6">{#key page.url.pathname}<Carregar ms={250}>{@render children()}</Carregar>{/key}</main>
	</div>
</Guard>
