<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import type { GrupoInsumo } from '#lib/utils/consolidacao.ts';
	import { nomeInsumo, unidadeInsumo, descricaoInsumo, codigoInsumo, nomeCoop } from '#lib/utils/nomes.ts';
	import { moeda } from '#lib/utils/formato.ts';
	let { grupos }: { grupos: GrupoInsumo[] } = $props();
</script>

<div class="flex flex-col gap-4">
	{#each grupos as g (g.insumoId)}
		<Card>
			<div class="mb-3 flex flex-wrap items-baseline justify-between gap-2">
				<div>
					<h2 class="text-lg">{nomeInsumo(g.insumoId)} <span class="text-sm font-normal text-marrom">Cód. {codigoInsumo(g.insumoId)}</span></h2>
					<p class="text-sm text-marrom">{descricaoInsumo(g.insumoId)} · Unidade de medida: {unidadeInsumo(g.insumoId)}</p>
				</div>
				<p class="text-sm text-marrom">Total consolidado: <strong class="font-titulo text-xl text-verde-escuro">{g.total} {unidadeInsumo(g.insumoId)}</strong> · {moeda(g.total * g.precoUnit)}</p>
			</div>
			<ul class="divide-y divide-borda text-sm">
				{#each g.pedidos as p (p.pedidoId)}
					<li class="flex flex-wrap justify-between gap-3 py-2"><span>Pedido #{p.pedidoId} · {nomeCoop(p.cooperadoId)}</span><strong>{p.quantidade}</strong></li>
				{/each}
			</ul>
		</Card>
	{/each}
</div>
