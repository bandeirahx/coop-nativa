<script lang="ts">
	import { page } from '$app/state';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';
	import { recebimentos } from '#lib/stores/dados.ts';
	import { usuario } from '#lib/stores/auth.ts';
	import { nomeInsumo } from '#lib/utils/nomes.ts';
	import { data } from '#lib/utils/formato.ts';
	import { ArrowLeft, TriangleAlert, CircleCheck, ClipboardCheck, Warehouse } from 'lucide-svelte';
	const r = $derived($recebimentos.find((x) => x.id === Number(page.params.id)));
</script>

{#if !r}<EmptyState titulo="Recebimento não encontrado" />{:else}
	<PageHeader titulo="Recebimento #{r.id}" uc="RF08 · UC08.2">
		{#snippet acoes()}<Button href="/gestao/recebimento" variante="contorno"><ArrowLeft size={16} aria-hidden="true" />Voltar</Button>
			{#if r.status === 'Pendente de conferência' && $usuario?.perfil === 'operacional'}<Button href="/gestao/recebimento/{r.id}/conferir"><ClipboardCheck size={16} aria-hidden="true" />Conferir insumos</Button>{/if}
			{#if r.status === 'Conferido'}<Button href="/gestao/estoque/entrada?recebimento={r.id}"><Warehouse size={16} aria-hidden="true" />Registrar entrada no estoque</Button>{/if}{/snippet}
	</PageHeader>
	<Card class="mb-6 max-w-3xl">
		<p class="flex flex-wrap items-center gap-3">Compra coletiva <strong>#{r.compraId}</strong> · {data(r.data)} <Badge status={r.status} /></p>
		{#if r.observacao}<p class="mt-2 text-marrom">Observação: {r.observacao}</p>{/if}
		{#if r.divergencia}<p class="mt-2 text-marrom">Divergência: {r.divergencia}</p>{/if}
		{#if r.conferidoPor}<p class="mt-2 text-sm text-marrom">Conferido por {r.conferidoPor}{r.entradaPor ? ` · entrada registrada por ${r.entradaPor}` : ''}</p>{/if}
		{#if r.status === 'Pendente de conferência'}<p class="mt-4 rounded-md bg-aviso-claro p-3 text-sm text-aviso-texto">Aguardando conferência pela Equipe Operacional (UC08.3). O estoque ainda não mudou.</p>{/if}
	</Card>
	<Table colunas={['Insumo', 'Previsto', 'Entregue', 'Conferido', 'Situação']}>
		{#each r.itens as i}
			<tr><td data-label="Insumo">{nomeInsumo(i.insumoId)}</td><td data-label="Previsto">{i.prevista}</td><td data-label="Entregue">{i.entregue}</td><td data-label="Conferido">{i.conferida ?? '—'}</td>
				<td data-label="Situação">{#if i.conferida === null}<span class="text-marrom">A conferir</span>{:else if i.conferida === i.prevista}<span class="inline-flex items-center gap-1 font-semibold text-verde-escuro"><CircleCheck size={16} aria-hidden="true" />Conferido</span>{:else}<span class="inline-flex items-center gap-1 font-semibold text-aviso-texto"><TriangleAlert size={16} aria-hidden="true" />Divergência ({i.conferida - i.prevista})</span>{/if}</td></tr>
		{/each}
	</Table>
{/if}
