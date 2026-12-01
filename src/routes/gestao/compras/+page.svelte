<script lang="ts">
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Filtros from '#lib/components/ui/Filtros.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import { compras, fornecedores } from '#lib/stores/dados.ts';
	import { nomeFornecedor } from '#lib/utils/nomes.ts';
	import { data, moeda } from '#lib/utils/formato.ts';
	import { Plus, Eye, Eraser, CircleCheck, Truck } from 'lucide-svelte';
	let forn = $state(''), st = $state('');
	const lista = $derived($compras.filter((c) => (!forn || c.fornecedorId === +forn) && (!st || c.status === st)));
	const limpar = () => { forn = st = ''; };
</script>

<PageHeader titulo="Compras coletivas" uc="RF06: Gerenciar Compras Coletivas">
	{#snippet acoes()}<Button href="/gestao/compras/nova"><Plus size={18} aria-hidden="true" />Nova compra coletiva</Button>{/snippet}
</PageHeader>
<Filtros class="sm:grid-cols-3" ativos={[forn, st].filter(Boolean).length}>
	<Select id="ff" icone={Truck} label="Fornecedor" placeholder="Todos" bind:value={forn} opcoes={$fornecedores.map((f) => ({ valor: f.id, texto: f.nome }))} />
	<Select id="fs" icone={CircleCheck} label="Situação" placeholder="Todas" bind:value={st} opcoes={['Pendente', 'Recebida parcialmente', 'Recebida'].map((s) => ({ valor: s, texto: s }))} />
	<div class="flex items-end"><Button variante="contorno" onclick={limpar}><Eraser size={18} aria-hidden="true" />Limpar filtros</Button></div>
</Filtros>
<Table colunas={['Nº', 'Consolidação', 'Fornecedor', 'Data', 'Valor total', 'Situação', 'Ações']} vazia={lista.length === 0} vazio="Nenhuma compra encontrada para os filtros informados.">
	{#each lista as c}
		<tr><td data-label="Nº">#{c.id}</td><td data-label="Consolidação">#{c.consolidacaoId}</td><td data-label="Fornecedor">{nomeFornecedor(c.fornecedorId)}</td><td data-label="Data">{data(c.data)}</td>
			<td data-label="Valor total">{moeda(c.valorTotal)}</td><td data-label="Situação"><Badge status={c.status} /></td>
			<td data-label="Ações"><a class="link" href="/gestao/compras/{c.id}"><Eye size={16} aria-hidden="true" />Ver<span class="sr-only"> compra {c.id}</span></a></td></tr>
	{/each}
</Table>
<p class="mt-3 text-sm text-marrom" role="status">{lista.length === 1 ? '1 registro' : `${lista.length} registros`}</p>
