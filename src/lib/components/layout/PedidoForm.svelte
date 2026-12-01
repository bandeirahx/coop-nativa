<script lang="ts">
	import { Check, X, ShoppingBasket, Users, Megaphone } from 'lucide-svelte';
	import { goto } from '$app/navigation';
	import { untrack } from 'svelte';
	import PageHeader from './PageHeader.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { campanhas, cooperados, pedidos } from '#lib/stores/dados.ts';
	import { toast } from '#lib/stores/toast.ts';
	import { limiteCotas, jaPedido } from '#lib/utils/regras.ts';
	import { nomeInsumo, unidadeInsumo } from '#lib/utils/nomes.ts';
	import { moeda } from '#lib/utils/formato.ts';
	import type { PedidoInsumo } from '#lib/mock/tipos.ts';

	let { original }: { original?: PedidoInsumo } = $props();
	const editando = untrack(() => !!original);
	let campId = $state<number | ''>(untrack(() => original?.campanhaId ?? ''));
	let coopId = $state<number | ''>(untrack(() => original?.cooperadoId ?? ''));
	let qtds = $state<Record<number, number | ''>>(untrack(() => Object.fromEntries((original?.itens ?? []).map((i) => [i.insumoId, i.quantidade]))));
	let erros = $state<Record<string, string>>({});
	let erroGeral = $state('');

	const camp = $derived($campanhas.find((c) => c.id === Number(campId)));
	const coop = $derived($cooperados.find((c) => c.id === Number(coopId)));
	const linhas = $derived(
		camp && coop
			? camp.itens.map((i) => {
					const limite = limiteCotas(camp, coop.id, i.insumoId, unidadeInsumo(i.insumoId));
					const usado = jaPedido($pedidos, coop.id, camp.id, i.insumoId, original?.id);
					const restante = Math.max(0, limite - usado);
					const q = Number(qtds[i.insumoId] || 0);
					return { ...i, limite, usado, restante, q, subtotal: q * i.precoUnit };
				})
			: []
	);
	const total = $derived(linhas.reduce((s, l) => s + l.subtotal, 0));

	function enviar(e: SubmitEvent) {
		e.preventDefault();
		const er: Record<string, string> = {};
		erroGeral = '';
		if (!camp) er.camp = 'Escolha uma campanha aberta.';
		if (!coop) er.coop = 'Escolha o cooperado.';
		else if (coop.status !== 'Ativo') er.coop = 'Este cooperado está inativo e não pode fazer pedidos.';
		else if (camp && !camp.participantes.some((p) => p.cooperadoId === coop.id)) er.coop = 'Este cooperado não participa da campanha.';
		if (!editando && camp && camp.status !== 'Aberta') er.camp = 'Esta campanha não está recebendo pedidos.';
		for (const l of linhas) {
			const bruto = qtds[l.insumoId];
			if (bruto !== undefined && bruto !== '' && Number(bruto) < 0) er[`q${l.insumoId}`] = 'Quantidade inválida.';
			else if (l.q > l.restante) er[`q${l.insumoId}`] = `Quantidade acima do limite restante por cotas (${l.restante}).`;
		}
		if (camp && coop && !linhas.some((l) => l.q > 0)) erroGeral = 'Informe a quantidade de pelo menos um insumo.';
		erros = er;
		if (Object.keys(er).length || erroGeral) return toast('Corrija os campos destacados.', 'erro');
		const itens = linhas.filter((l) => l.q > 0).map((l) => ({ insumoId: l.insumoId, quantidade: l.q, valorUnit: l.precoUnit }));
		const id = editando
			? (pedidos.alterar(original!.id, { itens }), original!.id)
			: pedidos.adicionar({ cooperadoId: coop!.id, campanhaId: camp!.id, data: new Date().toISOString().slice(0, 10), status: 'Registrado', itens });
		toast(editando ? 'Pedido atualizado com sucesso.' : 'Pedido registrado com sucesso. Aguardando confirmação de pagamento.');
		goto(`/gestao/pedidos/${id}`);
	}
</script>

<PageHeader titulo={editando ? `Editar pedido #${original?.id}` : 'Registrar pedido de insumo'} uc="RF05: Gerenciar Pedidos de Insumos · {editando ? 'UC05.3' : 'UC05.1'}" />
<form onsubmit={enviar} novalidate class="flex max-w-4xl flex-col gap-6">
	<Card titulo="Campanha e cooperado" icone={Users}>
		<div class="grid gap-4 sm:grid-cols-2">
			<Select id="camp" icone={Megaphone} label="Campanha aberta" bind:value={campId} erro={erros.camp} required disabled={editando}
				opcoes={$campanhas.filter((c) => c.status === 'Aberta' || c.id === original?.campanhaId).map((c) => ({ valor: c.id, texto: c.nome }))} />
			<Select id="coop" icone={Users} label="Cooperado" bind:value={coopId} erro={erros.coop} required disabled={editando}
				opcoes={$cooperados.map((c) => ({ valor: c.id, texto: `${c.nome}${c.status === 'Inativo' ? ' (inativo)' : ''}` }))} />
		</div>
		{#if coop}<p class="mt-3 text-sm text-marrom">{#if camp?.participantes.some((p) => p.cooperadoId === coop.id)}Cotas registradas na campanha: <strong>{camp.participantes.find((p) => p.cooperadoId === coop.id)?.cotas}</strong>. O limite é proporcional a essas cotas sobre a quantidade de referência (RN10).{:else if camp}Este cooperado não participa da campanha.{/if}</p>{/if}
	</Card>

	{#if camp && coop}
		<Card titulo="Itens do pedido" icone={ShoppingBasket}>
			{#if erroGeral}<p role="alert" class="mb-3 rounded-md bg-erro-claro p-3 text-sm font-medium text-erro">{erroGeral}</p>{/if}
			<div class="flex flex-col gap-3">
				{#each linhas as l}
					<div class="grid items-start gap-3 border-b border-borda pb-4 sm:grid-cols-[2fr_1fr_1fr_1fr]">
						<div><p class="font-semibold">{nomeInsumo(l.insumoId)}</p><p class="text-sm text-marrom">{moeda(l.precoUnit)} / {unidadeInsumo(l.insumoId)}</p></div>
						<div class="text-sm"><p class="font-semibold text-marrom">Limite restante</p><p class="font-titulo text-xl font-bold text-verde-escuro">{l.restante}</p><p class="text-marrom">de {l.limite} (já pedido: {l.usado})</p></div>
						<div class="flex flex-col gap-1">
							<label for="q{l.insumoId}" class="text-sm font-semibold text-marrom">Quantidade<span class="sr-only"> de {nomeInsumo(l.insumoId)}</span></label>
							<input id="q{l.insumoId}" type="number" min="0" bind:value={qtds[l.insumoId]} aria-invalid={!!erros[`q${l.insumoId}`]} aria-describedby={erros[`q${l.insumoId}`] ? `e${l.insumoId}` : undefined}
								class="min-h-11 rounded-md border bg-branco px-3 {erros[`q${l.insumoId}`] ? 'border-2 border-erro' : 'border-controle'}" />
							{#if erros[`q${l.insumoId}`]}<p id="e{l.insumoId}" role="alert" class="text-sm font-medium text-erro">{erros[`q${l.insumoId}`]}</p>{/if}
						</div>
						<div class="text-sm"><p class="font-semibold text-marrom">Subtotal</p><p class="text-lg font-bold">{moeda(l.subtotal)}</p></div>
					</div>
				{/each}
			</div>
			<p class="mt-4 text-right font-titulo text-xl font-bold text-marrom">Total: {moeda(total)}</p>
		</Card>
	{/if}
	<div class="acoes flex justify-end gap-3"><Button variante="contorno" href="/gestao/pedidos"><X size={18} aria-hidden="true" />Cancelar</Button><Button type="submit"><Check size={18} aria-hidden="true" />{editando ? 'Salvar alterações' : 'Registrar pedido'}</Button></div>
</form>
