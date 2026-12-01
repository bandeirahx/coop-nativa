<script lang="ts">
	import { campanhas } from '#lib/stores/dados.ts';
	import { meuCoop } from '#lib/stores/produtor.ts';
	import StatusGrande from '#lib/components/ui/StatusGrande.svelte';
	import { nomeInsumo } from '#lib/utils/nomes.ts';
	import { data } from '#lib/utils/formato.ts';
	import { CalendarClock, Megaphone, Sprout, Info } from 'lucide-svelte';
	const hojeMs = new Date(new Date().toLocaleDateString('en-CA')).getTime();
	const dias = (fim: string) => Math.ceil((new Date(fim).getTime() - hojeMs) / 86400000);
	const prazo = (n: number) => (n < 0 ? 'prazo encerrado' : n === 0 ? 'último dia' : n === 1 ? 'falta 1 dia' : `faltam ${n} dias`);
	const abertas = $derived($campanhas.filter((c) => c.status === 'Aberta' && c.participantes.some((x) => x.cooperadoId === $meuCoop?.id)));
</script>

<svelte:head><title>Campanhas abertas · Nativa Coop</title></svelte:head>
<h1 class="mb-1 flex items-center gap-3 text-3xl"><Megaphone size={32} class="shrink-0 text-verde-escuro" aria-hidden="true" />Campanhas abertas</h1>
<p class="mb-5 text-marrom">Campanhas disponíveis para consulta. Para pedir, fale com o Administrador/Gestor da cooperativa.</p>
{#if !abertas.length}<p class="rounded-md bg-branco p-6 text-center">Nenhuma campanha aberta no momento.</p>{/if}
<ul class="flex flex-col gap-4">
	{#each abertas as c}
		<li class="rounded-[var(--radius-card)] border border-borda bg-branco p-5">
			<div class="mb-3 flex flex-wrap items-start justify-between gap-2"><h2 class="text-xl">{c.nome}</h2><StatusGrande status={c.status} /></div>
			<p class="mb-3 flex items-center gap-2 rounded-md bg-aviso-claro p-3 font-bold text-aviso-texto"><CalendarClock size={24} aria-hidden="true" />Pedidos até {data(c.dataFim)} ({prazo(dias(c.dataFim))})</p>
			<p class="mb-4 flex items-start gap-2 text-marrom"><Sprout size={22} class="mt-1 shrink-0" aria-hidden="true" /><span>Insumos: {c.itens.map((i) => nomeInsumo(i.insumoId)).join(', ')}</span></p>
			<p class="flex items-start gap-2 text-base text-marrom"><Info size={20} class="mt-1 shrink-0" aria-hidden="true" /><span>Solicite estes insumos ao Administrador/Gestor, que registrará o pedido em seu nome.</span></p>
		</li>
	{/each}
</ul>
<p class="order-last mt-8 text-right text-xs text-marrom">UC04.3</p>
