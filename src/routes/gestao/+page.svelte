<script lang="ts">
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import { cooperados, campanhas, pedidos, estoque, distribuicoes, movimentacoes, insumos } from '#lib/stores/dados.ts';
	import { data } from '#lib/utils/formato.ts';
	import { TriangleAlert, Hourglass, ArrowDownToLine, ArrowUpFromLine, ChevronRight, History, Megaphone, PackageOpen, Users } from 'lucide-svelte';

	const nomeInsumo = (id: number) => $insumos.find((i) => i.id === id)?.nome ?? '—';
	const baixos = $derived($estoque.filter((e) => e.qtd < e.minimo));
	const cards = $derived([
		{ t: 'Cooperados ativos', v: $cooperados.filter((c) => c.status === 'Ativo').length, i: Users, href: '/gestao/cooperados' },
		{ t: 'Campanhas abertas', v: $campanhas.filter((c) => c.status === 'Aberta').length, i: Megaphone, href: '/gestao/campanhas' },
		{ t: 'Pedidos aguardando pagamento', v: $pedidos.filter((p) => p.status === 'Registrado' && !p.autorizacao).length, i: Hourglass, href: '/gestao/pedidos' },
		{ t: 'Insumos abaixo do mínimo', v: baixos.length, i: TriangleAlert, href: '/gestao/estoque' },
		{ t: 'Distribuições pendentes', v: $distribuicoes.filter((d) => d.status === 'Registrada').length, i: PackageOpen, href: '/gestao/distribuicao' }
	]);
	const ultimas = $derived([...$movimentacoes].reverse().slice(0, 6));
	const pendentes = $derived($pedidos.filter((p) => p.status === 'Registrado' && !p.autorizacao).slice(0, 3));
</script>

<PageHeader titulo="Painel" uc="Visão geral" />

<ul class="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-borda bg-borda md:grid-cols-5" aria-label="Indicadores">
	{#each cards as c, i (c.t)}
		<li class="bg-branco {i === 4 ? 'max-md:col-span-2' : ''}">
			<a href={c.href} class="flex h-full flex-col-reverse justify-end gap-1 p-4 hover:bg-marrom-claro focus-visible:!-outline-offset-4">
				<span class="text-sm text-marrom">{c.t}</span>
				<span class="flex items-center justify-between gap-2"><span class="font-titulo text-3xl font-extrabold text-marrom-escuro">{c.v}</span><c.i size={24} class="shrink-0 text-verde-escuro" aria-hidden="true" /></span>
			</a>
		</li>
	{/each}
</ul>

<div class="mt-6 grid items-start gap-6 xl:grid-cols-2">
	<Card titulo="Precisa de atenção" icone={TriangleAlert}>
		{#if !baixos.length && !pendentes.length}<p class="text-sm text-marrom">Nenhuma pendência no momento.</p>{/if}
		<ul class="divide-y divide-borda">
			{#each baixos as e (e.insumoId)}
				<li><a href="/gestao/estoque" class="flex min-h-14 items-center gap-3 py-2 text-sm hover:bg-marrom-claro">
					<TriangleAlert size={18} class="shrink-0 text-aviso-texto" aria-hidden="true" />
					<span class="flex-1"><span class="block font-semibold">Estoque baixo: {nomeInsumo(e.insumoId)}</span><span class="block text-marrom">{e.qtd} em estoque, mínimo {e.minimo}</span></span>
					<ChevronRight size={18} class="shrink-0 text-marrom" aria-hidden="true" />
				</a></li>
			{/each}
			{#each pendentes as p (p.id)}
				<li><a href="/gestao/pedidos/{p.id}" class="flex min-h-14 items-center gap-3 py-2 text-sm hover:bg-marrom-claro">
					<Hourglass size={18} class="shrink-0 text-aviso-texto" aria-hidden="true" />
					<span class="flex-1"><span class="block font-semibold">Pedido #{p.id}</span><span class="block text-marrom">Aguardando confirmação de pagamento</span></span>
					<ChevronRight size={18} class="shrink-0 text-marrom" aria-hidden="true" />
				</a></li>
			{/each}
		</ul>
	</Card>
	<Card titulo="Últimas movimentações de estoque" icone={History}>
		<ul class="divide-y divide-borda">
			{#each ultimas as m (m.id)}
				<li class="flex items-center gap-3 py-3 text-sm">
					{#if m.tipo === 'entrada'}<ArrowDownToLine size={18} class="shrink-0 text-verde-escuro" aria-hidden="true" /><span class="sr-only">Entrada:</span>{:else}<ArrowUpFromLine size={18} class="shrink-0 text-aviso-texto" aria-hidden="true" /><span class="sr-only">Saída:</span>{/if}
					<div class="flex-1"><p class="font-semibold">{nomeInsumo(m.insumoId)} · {m.quantidade}</p><p class="text-marrom">{m.descricao}</p></div>
					<span class="shrink-0 text-marrom tabular-nums">{data(m.data)}</span>
				</li>
			{/each}
		</ul>
	</Card>
</div>
