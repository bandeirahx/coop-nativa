<script lang="ts">
	import { page } from '$app/state';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';
	import ConfirmDialog from '#lib/components/ui/ConfirmDialog.svelte';
	import { campanhas } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { toast } from '#lib/stores/toast.ts';
	import { limiteCotas } from '#lib/utils/regras.ts';
	import { nomeCoop, nomeInsumo, unidadeInsumo } from '#lib/utils/nomes.ts';
	import { data, moeda } from '#lib/utils/formato.ts';
	import type { StatusCampanha } from '#lib/mock/tipos.ts';
	import { ArrowLeft, Pencil, Info, Layers, CircleCheck, Ban } from 'lucide-svelte';

	const c = $derived($campanhas.find((x) => x.id === Number(page.params.id)));
	const gestor = $derived($usuario?.perfil === 'gestor');
	const fim = $derived(c?.status === 'Encerrada' || c?.status === 'Cancelada');
	let consolidar = $state(false), encerrar = $state(false), cancelar = $state(false);
	const mudar = (status: StatusCampanha) => { if (c) { campanhas.alterar(c.id, { status }); toast(`Campanha agora está "${status}".`); } };
</script>

{#if !c}<EmptyState titulo="Campanha não encontrada" />{:else}
	<PageHeader titulo={c.nome} uc="RF04: Gerenciar Campanhas de Compras · UC04.3">
		{#snippet acoes()}<Button href="/gestao/campanhas" variante="contorno"><ArrowLeft size={16} aria-hidden="true" />Voltar</Button>
			{#if gestor && !fim}
				<Button href="/gestao/campanhas/{c.id}/editar" variante="contorno"><Pencil size={16} aria-hidden="true" />Editar</Button>
				{#if c.status !== 'Em compra'}<Button variante="perigo" onclick={() => (cancelar = true)}><Ban size={16} aria-hidden="true" />Cancelar campanha</Button>{/if}
				{#if c.status === 'Aberta'}<Button onclick={() => (consolidar = true)}><Layers size={16} aria-hidden="true" />Encerrar pedidos e consolidar</Button>{/if}
				{#if c.status === 'Em compra'}<Button onclick={() => (encerrar = true)}><CircleCheck size={16} aria-hidden="true" />Encerrar campanha</Button>{/if}
			{/if}{/snippet}
	</PageHeader>
	<Card titulo="Dados" icone={Info} class="mb-6 max-w-3xl">
		<dl class="grid gap-4 sm:grid-cols-3">
			<div><dt class="text-sm font-semibold text-marrom">Início</dt><dd>{data(c.dataInicio)}</dd></div>
			<div><dt class="text-sm font-semibold text-marrom">Término</dt><dd>{data(c.dataFim)}</dd></div>
			<div><dt class="text-sm font-semibold text-marrom">Situação</dt><dd><Badge status={c.status} /></dd></div>
		</dl>
		{#each c.revisoes as r (r.versao)}<p class="mt-3 text-sm text-marrom">Versão {r.versao} da base · {r.por} em {data(r.em)}: {r.justificativa}</p>{/each}
	</Card>
	<h2 class="mb-3 text-lg">Insumos ofertados</h2>
	<Table colunas={['Insumo', 'Unidade', 'Preço unitário', 'Quantidade de referência']}>
		{#each c.itens as i}<tr><td data-label="Insumo">{nomeInsumo(i.insumoId)}</td><td data-label="Unidade">{unidadeInsumo(i.insumoId)}</td><td data-label="Preço">{moeda(i.precoUnit)}</td><td data-label="Referência">{i.referencia}</td></tr>{/each}
	</Table>
	<h2 class="mt-6 mb-3 text-lg">Participantes e limites (RN10)</h2>
	<Table colunas={['Cooperado', 'Cotas', ...c.itens.map((i) => nomeInsumo(i.insumoId))]}>
		{#each c.participantes as p (p.cooperadoId)}
			<tr><td data-label="Cooperado">{nomeCoop(p.cooperadoId)}</td><td data-label="Cotas">{p.cotas}</td>
				{#each c.itens as i}<td data-label={nomeInsumo(i.insumoId)}>{limiteCotas(c, p.cooperadoId, i.insumoId, unidadeInsumo(i.insumoId))}</td>{/each}</tr>
		{/each}
	</Table>
	<ConfirmDialog bind:aberto={consolidar} titulo="Encerrar os pedidos?" mensagem="A campanha passa para Em consolidação e não recebe novos pedidos." confirmar="Encerrar pedidos" onconfirmar={() => mudar('Em consolidação')} />
	<ConfirmDialog bind:aberto={encerrar} titulo="Encerrar a campanha?" mensagem="Depois de encerrada, ela não pode mais ser alterada." confirmar="Encerrar" onconfirmar={() => mudar('Encerrada')} />
	<ConfirmDialog bind:aberto={cancelar} titulo="Cancelar a campanha?" mensagem="Essa ação não pode ser desfeita." confirmar="Cancelar campanha" onconfirmar={() => mudar('Cancelada')} />
{/if}
