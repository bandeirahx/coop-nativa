<script lang="ts">
	import Logo from '#lib/components/ui/Logo.svelte';
	import { page } from '$app/state';
	import { grupos, itemDashboard } from '#lib/nav.ts';
	import { X } from 'lucide-svelte';
	let { aoNavegar = () => {}, aoFechar = () => {} }: { aoNavegar?: () => void; aoFechar?: () => void } = $props();
	const ativo = (href: string) => (href === '/gestao' ? page.url.pathname === href : page.url.pathname.startsWith(href));
	const link = (href: string) =>
		`flex min-h-10 items-center gap-3 rounded-md px-3 py-1.5 text-sm ${ativo(href) ? 'bg-branco font-semibold !text-marrom' : 'font-medium text-branco hover:bg-marrom-escuro'}`;
</script>

<nav aria-label="Menu principal" class="flex flex-col gap-5 p-4">
	<div class="flex items-center justify-between gap-2 px-3 pt-1">
		<a href="/gestao" onclick={aoNavegar}><Logo sobreEscuro rotulo="Nativa Coop – painel" class="h-7" /></a>
		<button type="button" class="inline-flex size-11 items-center justify-center rounded-md text-branco lg:hidden" aria-label="Fechar menu" onclick={aoFechar}><X size={22} aria-hidden="true" /></button>
	</div>
	<a href={itemDashboard.href} class={link(itemDashboard.href)} onclick={aoNavegar} aria-current={ativo(itemDashboard.href) ? 'page' : undefined}><itemDashboard.icone size={18} aria-hidden="true" />{itemDashboard.rotulo}</a>
	{#each grupos as g}
		<div>
			<p id="menu-{g.titulo.replaceAll(' ', '-')}" class="mb-1 px-3 text-xs font-semibold text-branco/80">{g.titulo}</p>
			<ul class="flex flex-col gap-0.5" aria-labelledby="menu-{g.titulo.replaceAll(' ', '-')}">
				{#each g.itens as i}
					<li><a href={i.href} class={link(i.href)} onclick={aoNavegar} aria-current={ativo(i.href) ? 'page' : undefined}><i.icone size={18} aria-hidden="true" />{i.rotulo}</a></li>
				{/each}
			</ul>
		</div>
	{/each}
</nav>
