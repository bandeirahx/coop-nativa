<script lang="ts">
	import Guard from '#lib/components/layout/Guard.svelte';
	import Sidebar from '#lib/components/layout/Sidebar.svelte';
	import Carregar from '#lib/components/ui/Carregar.svelte';
	import { page } from '$app/state';
	import Topbar from '#lib/components/layout/Topbar.svelte';
	import { LayoutDashboard, Users, ClipboardList, Warehouse, Menu } from 'lucide-svelte';
	const atalhos = [
		{ h: '/gestao', t: 'Painel', i: LayoutDashboard }, { h: '/gestao/cooperados', t: 'Cooperados', i: Users },
		{ h: '/gestao/pedidos', t: 'Pedidos', i: ClipboardList }, { h: '/gestao/estoque', t: 'Estoque', i: Warehouse }
	];
	const ativo = (h: string) => (h === '/gestao' ? page.url.pathname === h : page.url.pathname.startsWith(h));
	let { children } = $props();
	let menu = $state(false);
	let lateral: HTMLElement | undefined = $state();
	let largura = $state(1280);
	const gaveta = $derived(largura < 1024); // abaixo de lg o menu lateral é uma gaveta
	let veioDe: HTMLElement | null = null;

	function abrir() {
		veioDe = document.activeElement as HTMLElement;
		menu = true;
		requestAnimationFrame(() => lateral?.querySelector<HTMLElement>('a')?.focus());
	}
	function fechar() {
		if (!menu) return;
		menu = false;
		requestAnimationFrame(() => veioDe?.focus());
	}
</script>

<svelte:window bind:innerWidth={largura} onkeydown={(e) => e.key === 'Escape' && fechar()} />

<Guard perfis={['gestor', 'operacional']}>
	<div class="min-h-dvh bg-marrom-claro lg:grid lg:grid-cols-[15rem_1fr]">
		<!-- gaveta fechada fica "inert": não recebe foco nem é lida -->
		<aside bind:this={lateral} inert={gaveta && !menu}
			class="fundo-escuro fixed inset-y-0 left-0 z-40 w-64 overflow-y-auto bg-marrom transition-transform lg:sticky lg:top-0 lg:h-dvh lg:w-auto lg:translate-x-0 {menu ? 'translate-x-0' : '-translate-x-full'}">
			<Sidebar aoNavegar={() => (menu = false)} aoFechar={fechar} />
		</aside>
		{#if menu && gaveta}<button type="button" tabindex="-1" class="fixed inset-0 z-30 bg-marrom-escuro/50" aria-label="Fechar menu" onclick={fechar}></button>{/if}
		<div class="flex min-w-0 flex-col" inert={gaveta && menu}>
			<Topbar />
			<main id="conteudo" tabindex="-1" class="mx-auto flex w-full max-w-7xl flex-1 flex-col p-4 !pb-24 sm:p-6 lg:p-8 lg:!pb-8">{#key page.url.pathname}<Carregar>{@render children()}</Carregar>{/key}</main>
			<nav aria-label="Atalhos" class="fixed inset-x-0 bottom-0 z-20 border-t border-controle bg-branco lg:hidden">
				<ul class="mx-auto grid max-w-2xl grid-cols-5">
					{#each atalhos as n (n.h)}
						<li><a href={n.h} aria-current={ativo(n.h) ? 'page' : undefined}
							class="flex min-h-16 flex-col items-center justify-center gap-1 border-t-4 text-xs font-semibold focus-visible:!-outline-offset-4 {ativo(n.h) ? 'border-verde-escuro text-verde-escuro' : 'border-transparent text-marrom'}">
							<n.i size={22} aria-hidden="true" />{n.t}</a></li>
					{/each}
					<li><button type="button" aria-expanded={menu} onclick={abrir} class="flex min-h-16 w-full flex-col items-center justify-center gap-1 border-t-4 border-transparent text-xs font-semibold text-marrom focus-visible:!-outline-offset-4"><Menu size={22} aria-hidden="true" />Menu</button></li>
				</ul>
			</nav>
		</div>
	</div>
</Guard>
