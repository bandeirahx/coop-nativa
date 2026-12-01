<script lang="ts">
	import { meuCoop } from '#lib/stores/produtor.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { campanhas, pedidos } from '#lib/stores/dados.ts';
	import { ClipboardList, Megaphone, MapPinned, ChevronRight } from 'lucide-svelte';
	const hora = new Date().getHours();
	const saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';
	const abertas = $derived($campanhas.filter((c) => c.status === 'Aberta' && c.participantes.some((x) => x.cooperadoId === $meuCoop?.id)).length);
	const meus = $derived($pedidos.filter((p) => p.cooperadoId === $meuCoop?.id && p.status === 'Registrado' && !p.autorizacao).length);
	const botoes = $derived([
		{ h: '/produtor/pedidos', t: 'Meus pedidos', s: meus ? `${meus} aguardando pagamento` : 'Ver o que já pedi', i: ClipboardList },
		{ h: '/produtor/campanhas', t: 'Campanhas abertas', s: abertas === 1 ? '1 campanha aberta' : `${abertas} campanhas abertas`, i: Megaphone },
		{ h: '/produtor/propriedades', t: 'Minhas propriedades', s: 'Terras e o que posso produzir', i: MapPinned }
	]);
</script>

<svelte:head><title>Início · Nativa Coop</title></svelte:head>
<div class="mb-6 overflow-hidden rounded-[var(--radius-card)] border border-borda bg-branco">
	<img src="/images/semente.webp" alt="" class="h-32 w-full object-cover sm:h-40" />
	<div class="flex flex-wrap items-end justify-between gap-3 p-4">
		<h1 class="text-3xl font-extrabold"><span class="block text-lg font-semibold">{saudacao},</span>{$usuario?.nome.split(' ')[0]}</h1>
		<p class="border-l-4 border-verde-escuro pl-3 font-semibold">Você tem {$meuCoop?.qtdCotas} cotas</p>
	</div>
</div>
<ul class="divide-y divide-borda rounded-[var(--radius-card)] border border-borda bg-branco">
	{#each botoes as b (b.h)}
		<li><a href={b.h} class="flex min-h-24 items-center gap-4 p-4 hover:bg-verde-claro focus-visible:!-outline-offset-4">
			<b.i size={32} class="shrink-0 text-verde-escuro" aria-hidden="true" />
			<span class="flex-1"><span class="block text-xl font-bold">{b.t}</span><span class="block text-base text-marrom">{b.s}</span></span>
			<ChevronRight size={24} class="shrink-0 text-marrom" aria-hidden="true" /></a></li>
	{/each}
</ul>
<p class="mt-8 text-right text-xs text-marrom">UC05.2 · UC04.3 · UC02.3</p>
