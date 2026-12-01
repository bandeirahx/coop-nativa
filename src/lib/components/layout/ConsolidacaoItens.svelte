<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import type { LinhaPendente } from '#lib/utils/consolidacao.ts';
	import { nomeInsumo, unidadeInsumo, descricaoInsumo, codigoInsumo, nomeCoop } from '#lib/utils/nomes.ts';

	let { linhas, qtds = $bindable(), erros }: { linhas: LinhaPendente[]; qtds: Record<string, number | '' | null>; erros: Record<string, string> } = $props();
	const insumos = $derived([...new Set(linhas.map((l) => l.insumoId))]);
	const total = (id: number) => linhas.filter((l) => l.insumoId === id).reduce((s, l) => s + (Number(qtds[l.chave]) || 0), 0);
</script>

<div class="flex flex-col gap-4">
	{#each insumos as id (id)}
		<Card>
			<div class="mb-3 flex flex-wrap items-baseline justify-between gap-2">
				<div>
					<h2 class="text-lg">{nomeInsumo(id)} <span class="text-sm font-normal text-marrom">Cód. {codigoInsumo(id)}</span></h2>
					<p class="text-sm text-marrom">{descricaoInsumo(id)} · Unidade de medida: {unidadeInsumo(id)}</p>
				</div>
				<p class="text-sm text-marrom">A consolidar: <strong class="font-titulo text-xl text-verde-escuro">{total(id)} {unidadeInsumo(id)}</strong></p>
			</div>
			<ul class="divide-y divide-borda text-sm">
				{#each linhas.filter((l) => l.insumoId === id) as l (l.chave)}
					<li class="grid items-center gap-2 py-2 sm:grid-cols-[2fr_1.5fr_1fr]">
						<span>Pedido #{l.pedidoId} · {nomeCoop(l.cooperadoId)}</span>
						<span class="text-marrom">Solicitado {l.solicitada} {unidadeInsumo(id)} · pendente <strong>{l.pendente} {unidadeInsumo(id)}</strong></span>
						<span class="flex flex-col gap-1">
							<label class="sr-only" for="c{l.chave}">Quantidade a consolidar do pedido {l.pedidoId}, {nomeInsumo(id)}</label>
							<input id="c{l.chave}" type="number" min="0" step="any" bind:value={qtds[l.chave]} aria-invalid={!!erros[l.chave]} aria-describedby={erros[l.chave] ? `e${l.chave}` : undefined}
								class="min-h-11 rounded-md border bg-branco px-3 {erros[l.chave] ? 'border-2 border-erro' : 'border-controle'}" />
							{#if erros[l.chave]}<span id="e{l.chave}" role="alert" class="font-medium text-erro">{erros[l.chave]}</span>{/if}
						</span>
					</li>
				{/each}
			</ul>
		</Card>
	{/each}
</div>
