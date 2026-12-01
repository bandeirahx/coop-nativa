<script lang="ts">
	import { prefs, mudarFonte, alternarContraste, alternarTema } from '#lib/stores/acessibilidade.ts';
	import { Accessibility, Minus, Plus, X } from 'lucide-svelte';
	const id = $props.id();
	const btn = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-controle bg-branco px-3 text-sm font-semibold text-marrom-escuro hover:bg-marrom-claro';
	const opcoes = $derived([
		{ rotulo: 'Alto contraste', ligado: $prefs.altoContraste, alternar: alternarContraste },
		{ rotulo: 'Modo escuro', ligado: $prefs.escuro, alternar: alternarTema }
	]);
</script>

<button type="button" popovertarget="{id}-painel" class="btn-barra">
	<Accessibility size={20} aria-hidden="true" /><span>Acessibilidade</span>
</button>

<div id="{id}-painel" popover role="dialog" aria-labelledby="{id}-titulo"
	class="fixed inset-auto top-16 right-3 m-0 max-h-[calc(100dvh-5rem)] w-72 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-[var(--radius-card)] border border-controle bg-branco p-4 text-base text-marrom-escuro shadow-flutuante">
	<div class="mb-3 flex items-center justify-between gap-2">
		<h2 id="{id}-titulo" class="text-base">Acessibilidade</h2>
		<button type="button" popovertarget="{id}-painel" popovertargetaction="hide" class="inline-flex size-9 items-center justify-center rounded-md hover:bg-marrom-claro" aria-label="Fechar"><X size={18} aria-hidden="true" /></button>
	</div>

	<div role="group" aria-labelledby="{id}-fonte">
		<p id="{id}-fonte" class="mb-1.5 text-sm font-semibold">Tamanho do texto <span class="font-normal text-marrom" aria-live="polite">({Math.round($prefs.escala * 100)}%)</span></p>
		<div class="grid grid-cols-[1fr_1.4fr_1fr] gap-2">
			<button type="button" class={btn} onclick={() => mudarFonte(-1)} aria-label="Diminuir o texto"><Minus size={18} aria-hidden="true" /></button>
			<button type="button" class={btn} onclick={() => mudarFonte(0)}>Padrão</button>
			<button type="button" class={btn} onclick={() => mudarFonte(1)} aria-label="Aumentar o texto"><Plus size={18} aria-hidden="true" /></button>
		</div>
	</div>

	<ul class="mt-4 divide-y divide-borda border-t border-borda">
		{#each opcoes as o (o.rotulo)}
			<li>
				<button type="button" role="switch" aria-checked={o.ligado} onclick={o.alternar} class="flex min-h-12 w-full items-center justify-between gap-3 text-left text-sm font-semibold">
					{o.rotulo}
					<span aria-hidden="true" class="flex h-6 w-11 shrink-0 items-center rounded-full border-2 p-0.5 {o.ligado ? 'justify-end border-verde-escuro' : 'justify-start border-controle'}">
						<span class="size-4 rounded-full {o.ligado ? 'bg-verde-escuro' : 'bg-controle'}"></span>
					</span>
				</button>
			</li>
		{/each}
	</ul>
</div>
