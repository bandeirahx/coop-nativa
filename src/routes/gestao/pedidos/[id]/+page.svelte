<script lang="ts">
	import { page } from '$app/state';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Modal from '#lib/components/ui/Modal.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';
	import ConfirmDialog from '#lib/components/ui/ConfirmDialog.svelte';
	import { pedidos, consolidacoes } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { toast } from '#lib/stores/toast.ts';
	import { totalPedido, situacaoPedido } from '#lib/utils/regras.ts';
	import { idsConsolidados } from '#lib/utils/consolidacao.ts';
	import { nomeCoop, nomeCampanha, nomeInsumo } from '#lib/utils/nomes.ts';
	import { data, moeda } from '#lib/utils/formato.ts';
	import { ArrowLeft, Pencil, BadgeCheck, Ban, Info, Receipt, Calendar, X, Check } from 'lucide-svelte';

	const p = $derived($pedidos.find((x) => x.id === Number(page.params.id)));
	const gestor = $derived($usuario?.perfil === 'gestor');
	const consolidado = $derived((void $consolidacoes, !!p && idsConsolidados().has(p.id)));
	const aguardando = $derived(!!p && p.status === 'Registrado' && !p.autorizacao);

	let confPag = $state(false), confCan = $state(false);
	let referencia = $state(''), dataPag = $state('');
	let erros = $state<Record<string, string>>({});

	function abrirPagamento() {
		referencia = '';
		dataPag = new Date().toISOString().slice(0, 10);
		erros = {};
		confPag = true;
	}
	function autorizar(e: SubmitEvent) {
		e.preventDefault();
		erros = {};
		if (!referencia.trim()) erros.referencia = 'Informe a referência da confirmação externa.';
		if (!dataPag) erros.data = 'Informe a data.';
		if (!p || Object.keys(erros).length) return;
		pedidos.alterar(p.id, { autorizacao: { referencia: referencia.trim(), data: dataPag, responsavel: $usuario?.nome ?? '—' } });
		confPag = false;
		toast('Pagamento confirmado. Entrega liberada.');
	}
</script>

{#if !p}<EmptyState titulo="Pedido não encontrado" />{:else}
	<PageHeader titulo="Pedido #{p.id}" uc="RF05: Gerenciar Pedidos de Insumos · UC05.2">
		{#snippet acoes()}<Button href="/gestao/pedidos" variante="contorno"><ArrowLeft size={16} aria-hidden="true" />Voltar</Button>
			{#if gestor && aguardando}
				{#if !consolidado}
					<Button href="/gestao/pedidos/{p.id}/editar" variante="contorno"><Pencil size={16} aria-hidden="true" />Editar</Button>
					<Button variante="perigo" onclick={() => (confCan = true)}><Ban size={16} aria-hidden="true" />Cancelar pedido</Button>
				{/if}
				<Button onclick={abrirPagamento}><BadgeCheck size={16} aria-hidden="true" />Confirmar pagamento</Button>
			{/if}{/snippet}
	</PageHeader>
	<Card titulo="Dados" icone={Info} class="mb-6 max-w-3xl">
		<dl class="grid gap-4 sm:grid-cols-2">
			<div><dt class="text-sm font-semibold text-marrom">Cooperado</dt><dd>{nomeCoop(p.cooperadoId)}</dd></div>
			<div><dt class="text-sm font-semibold text-marrom">Campanha</dt><dd>{nomeCampanha(p.campanhaId)}</dd></div>
			<div><dt class="text-sm font-semibold text-marrom">Data</dt><dd>{data(p.data)}</dd></div>
			<div><dt class="text-sm font-semibold text-marrom">Situação</dt><dd><Badge status={situacaoPedido(p)} /></dd></div>
			{#if p.autorizacao}
				<div class="sm:col-span-2"><dt class="text-sm font-semibold text-marrom">Liberação para entrega (RN09)</dt>
					<dd>Referência {p.autorizacao.referencia} · {data(p.autorizacao.data)} · registrada por {p.autorizacao.responsavel}</dd></div>
			{/if}
		</dl>
		{#if consolidado && aguardando}<p class="mt-4 text-sm text-marrom">Pedido já consolidado: não pode ser editado nem cancelado.</p>{/if}
		{#if aguardando}<p class="mt-4 rounded-md bg-aviso-claro p-3 text-sm text-aviso-texto">O pagamento é confirmado fora do sistema. A distribuição só é liberada depois de registrar essa confirmação (RN09).</p>{/if}
	</Card>
	<Table colunas={['Insumo', 'Quantidade', 'Valor unitário', 'Subtotal']}>
		{#each p.itens as i}<tr><td data-label="Insumo">{nomeInsumo(i.insumoId)}</td><td data-label="Quantidade">{i.quantidade}</td><td data-label="Valor unitário">{moeda(i.valorUnit)}</td><td data-label="Subtotal">{moeda(i.quantidade * i.valorUnit)}</td></tr>{/each}
	</Table>
	<p class="mt-3 text-right font-titulo text-xl font-bold text-marrom">Total: {moeda(totalPedido(p))}</p>
	<Modal bind:aberto={confPag} titulo="Confirmar pagamento externo">
		<form onsubmit={autorizar} novalidate class="flex flex-col gap-4">
			<p class="text-sm text-marrom">O sistema não processa pagamentos: registre aqui a confirmação recebida fora dele.</p>
			<Input id="refp" icone={Receipt} label="Referência da confirmação" bind:value={referencia} erro={erros.referencia} dica="Ex.: número do comprovante." required />
			<Input id="datap" icone={Calendar} label="Data da confirmação" type="date" bind:value={dataPag} erro={erros.data} required />
			<div class="acoes flex justify-end gap-2"><Button variante="contorno" onclick={() => (confPag = false)}><X size={18} aria-hidden="true" />Cancelar</Button><Button type="submit"><Check size={18} aria-hidden="true" />Liberar entrega</Button></div>
		</form>
	</Modal>
	<ConfirmDialog bind:aberto={confCan} titulo="Cancelar pedido?" mensagem="Essa ação não pode ser desfeita." confirmar="Cancelar pedido" onconfirmar={() => { pedidos.alterar(p.id, { status: 'Cancelado' }); toast('Pedido cancelado.'); }} />
{/if}
