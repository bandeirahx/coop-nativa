<script lang="ts">
	import { Check, X, BookOpen, Handshake, ArrowLeft } from 'lucide-svelte';
	import { goto } from '$app/navigation';
	import { get } from 'svelte/store';
	import { untrack } from 'svelte';
	import PageHeader from './PageHeader.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Modal from '#lib/components/ui/Modal.svelte';
	import { pedidosCom, compradores, catalogo, producoes } from '#lib/stores/dados.ts';
	import { disponivel } from '#lib/utils/disponibilidade.ts';
	import { toast } from '#lib/stores/toast.ts';
	import { moeda } from '#lib/utils/formato.ts';
	import type { PedidoCom } from '#lib/mock/tipos.ts';

	let { original }: { original?: PedidoCom } = $props();
	const editando = untrack(() => !!original);
	let compId = $state<number | string>(untrack(() => original?.compradorId ?? ''));
	let qtds = $state<Record<number, number | ''>>(untrack(() => Object.fromEntries(
		(original?.itens ?? []).map((i) => [get(catalogo).find((p) => p.nome === i.produto)?.id ?? 0, i.quantidade]))));
	let erros = $state<Record<string, string>>({});
	let erroGeral = $state('');
	let resumo = $state(false);

	const linhas = $derived((void $producoes, void $pedidosCom,
		$catalogo.filter((p) => p.status === 'Ativo' || original?.itens.some((i) => i.produto === p.nome)).map((p) => {
			// na edição, a reserva do próprio pedido volta a contar como disponível
			const disp = disponivel(p.nome, original?.id);
			const q = Number(qtds[p.id] || 0);
			const antes = original?.itens.find((i) => i.produto === p.nome);
			const preco = antes?.valorUnit ?? p.preco;
			return { ...p, preco, disp, q, antes: antes?.quantidade ?? 0, sub: q * preco };
		})));
	const total = $derived(linhas.reduce((s, l) => s + l.sub, 0));
	const mudancas = $derived(linhas.filter((l) => l.q !== l.antes));

	function validar() {
		const er: Record<string, string> = {};
		erroGeral = '';
		if (!compId) er.comp = 'Escolha o comprador.';
		for (const l of linhas) {
			if (qtds[l.id] !== undefined && qtds[l.id] !== '' && Number(qtds[l.id]) < 0) er[`q${l.id}`] = 'Quantidade inválida.';
			else if (l.q > l.disp) er[`q${l.id}`] = `Quantidade acima da produção disponível (${l.disp}).`;
		}
		if (!linhas.some((l) => l.q > 0)) erroGeral = 'Adicione ao menos um produto com quantidade maior que zero.';
		erros = er;
		return !Object.keys(er).length && !erroGeral;
	}
	function enviar(e: SubmitEvent) {
		e.preventDefault();
		if (!validar()) return toast('Corrija os campos destacados.', 'erro');
		if (!editando) return salvar();
		if (!mudancas.length && Number(compId) === original!.compradorId) return toast('Nenhuma alteração para salvar.', 'erro');
		resumo = true;
	}
	function salvar() {
		// revalida na gravação: o estado ou a disponibilidade podem ter mudado
		if (editando && get(pedidosCom).find((p) => p.id === original!.id)?.status !== 'Registrado') return toast('O pedido não está mais "Registrado". Nada foi alterado.', 'erro');
		if (!validar()) return toast('A disponibilidade mudou. Revise as quantidades.', 'erro');
		const itens = linhas.filter((l) => l.q > 0).map((l) => ({ produto: l.nome, quantidade: l.q, valorUnit: l.preco }));
		let id: number;
		if (editando) {
			id = original!.id;
			pedidosCom.alterar(id, { compradorId: Number(compId), itens });
		} else id = pedidosCom.adicionar({ compradorId: Number(compId), data: new Date().toISOString().slice(0, 10), status: 'Registrado', itens });
		toast(editando ? 'Pedido atualizado e reservas ajustadas.' : 'Pedido de comercialização registrado com sucesso.');
		goto(`/gestao/comercializacao/${id}`);
	}
</script>

<PageHeader titulo={editando ? `Editar pedido de comercialização #${original?.id}` : 'Registrar pedido do comprador'} uc="RF13: Gerenciar Pedidos de Comercialização · {editando ? 'UC13.3' : 'UC13.1'}" />
<form onsubmit={enviar} novalidate class="flex max-w-4xl flex-col gap-6">
	<Card><Select id="comp" icone={Handshake} label="Comprador" bind:value={compId} erro={erros.comp} required opcoes={$compradores.map((c) => ({ valor: c.id, texto: c.nome }))} /></Card>
	<Card titulo="Produtos do catálogo" icone={BookOpen}>
		{#if erroGeral}<p role="alert" class="mb-3 rounded-md bg-erro-claro p-3 text-sm font-medium text-erro">{erroGeral}</p>{/if}
		<div class="flex flex-col gap-3">
			{#each linhas as l (l.id)}
				<div class="grid items-start gap-3 border-b border-borda pb-4 sm:grid-cols-[2fr_1.2fr_1fr_1fr]">
					<div><p class="font-semibold">{l.nome}</p><p class="text-sm text-marrom">{moeda(l.preco)} / {l.unidade}</p></div>
					<div class="text-sm"><p class="font-semibold text-marrom">Disponível</p><p class="font-titulo text-xl font-bold text-verde-escuro">{l.disp.toLocaleString('pt-BR')}</p><p class="text-marrom">produção − reservado</p></div>
					<div class="flex flex-col gap-1"><label for="q{l.id}" class="text-sm font-semibold text-marrom">Quantidade<span class="sr-only"> de {l.nome}</span></label>
						<input id="q{l.id}" type="number" min="0" bind:value={qtds[l.id]} class="min-h-11 rounded-md border bg-branco px-3 {erros[`q${l.id}`] ? 'border-2 border-erro' : 'border-controle'}" aria-invalid={!!erros[`q${l.id}`]} aria-describedby={erros[`q${l.id}`] ? `e${l.id}` : undefined} />
						{#if erros[`q${l.id}`]}<p id="e{l.id}" role="alert" class="text-sm font-medium text-erro">{erros[`q${l.id}`]}</p>{/if}</div>
					<div class="text-sm"><p class="font-semibold text-marrom">Subtotal</p><p class="text-lg font-bold">{moeda(l.sub)}</p></div>
				</div>
			{/each}
		</div>
		<p class="mt-4 text-right font-titulo text-xl font-bold text-marrom">Total: {moeda(total)}</p>
	</Card>
	<div class="acoes flex justify-end gap-3"><Button variante="contorno" href={editando ? `/gestao/comercializacao/${original?.id}` : '/gestao/comercializacao'}><X size={18} aria-hidden="true" />Cancelar</Button><Button type="submit"><Check size={18} aria-hidden="true" />{editando ? 'Revisar alterações' : 'Registrar pedido'}</Button></div>
</form>

<Modal bind:aberto={resumo} titulo="Confirmar alterações">
	<ul class="mb-5 flex flex-col gap-2 text-sm">
		{#each mudancas as l (l.id)}<li class="rounded-md bg-marrom-claro p-2"><strong>{l.nome}:</strong> {l.antes} → <strong>{l.q}</strong></li>{:else}<li>Somente o comprador foi alterado.</li>{/each}
	</ul>
	<div class="acoes flex justify-end gap-2">
		<Button variante="contorno" onclick={() => (resumo = false)}><ArrowLeft size={18} aria-hidden="true" />Voltar</Button>
		<Button onclick={() => { resumo = false; salvar(); }}><Check size={18} aria-hidden="true" />Confirmar e salvar</Button>
	</div>
</Modal>
