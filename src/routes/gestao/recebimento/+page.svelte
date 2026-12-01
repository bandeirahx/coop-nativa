<script lang="ts">
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { recebimentos, compras } from '#lib/stores/dados.ts';
	import { nomeFornecedor } from '#lib/utils/nomes.ts';
	import { data } from '#lib/utils/formato.ts';
	import { Plus, Eye } from 'lucide-svelte';
</script>

<PageHeader titulo="Recebimento de insumos" uc="RF08: Gerenciar Recebimento de Insumos · UC08.2">
	{#snippet acoes()}<Button href="/gestao/recebimento/nova"><Plus size={18} aria-hidden="true" />Registrar recebimento</Button>{/snippet}
</PageHeader>
<Table colunas={['Nº', 'Compra', 'Fornecedor', 'Data', 'Situação', 'Ações']} vazia={$recebimentos.length === 0} vazio="Nenhum recebimento registrado.">
	{#each $recebimentos as r}
		{@const c = $compras.find((x) => x.id === r.compraId)}
		<tr><td data-label="Nº">#{r.id}</td><td data-label="Compra">#{r.compraId}</td><td data-label="Fornecedor">{c ? nomeFornecedor(c.fornecedorId) : '—'}</td><td data-label="Data">{data(r.data)}</td>
			<td data-label="Situação"><Badge status={r.status} /></td>
			<td data-label="Ações"><a class="link" href="/gestao/recebimento/{r.id}"><Eye size={16} aria-hidden="true" />Ver<span class="sr-only"> recebimento {r.id}</span></a></td></tr>
	{/each}
</Table>
