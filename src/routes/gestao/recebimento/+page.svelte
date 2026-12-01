<script lang="ts">
	import Filtros from '#lib/components/ui/Filtros.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { recebimentos, compras, fornecedores } from '#lib/stores/dados.ts';
	import { nomeFornecedor } from '#lib/utils/nomes.ts';
	import { data } from '#lib/utils/formato.ts';
	import { Plus, Eye, Eraser, Calendar, CircleCheck, Truck } from 'lucide-svelte';

	let st = $state(''), forn = $state(''), de = $state(''), ate = $state('');
	const lista = $derived($recebimentos.filter((r) => {
		const c = $compras.find((x) => x.id === r.compraId);
		return (!st || r.status === st) && (!forn || c?.fornecedorId === +forn) && (!de || r.data >= de) && (!ate || r.data <= ate);
	}));
	const limpar = () => { st = forn = de = ate = ''; };
</script>

<PageHeader titulo="Recebimento de insumos" uc="RF08: Gerenciar Recebimento de Insumos · UC08.2">
	{#snippet acoes()}<Button href="/gestao/recebimento/nova"><Plus size={18} aria-hidden="true" />Registrar recebimento</Button>{/snippet}
</PageHeader>
<Filtros class="sm:grid-cols-2 lg:grid-cols-5" ativos={[st, forn, de, ate].filter(Boolean).length}>
	<Select id="fs" icone={CircleCheck} label="Situação" placeholder="Todas" bind:value={st} opcoes={['Pendente de conferência', 'Conferido', 'Lançado no estoque'].map((s) => ({ valor: s, texto: s }))} />
	<Select id="ff" icone={Truck} label="Fornecedor" placeholder="Todos" bind:value={forn} opcoes={$fornecedores.map((f) => ({ valor: f.id, texto: f.nome }))} />
	<Input id="de" icone={Calendar} label="Período – de" type="date" bind:value={de} />
	<Input id="ate" icone={Calendar} label="Período – até" type="date" bind:value={ate} />
	<div class="flex items-end"><Button variante="contorno" onclick={limpar}><Eraser size={18} aria-hidden="true" />Limpar filtros</Button></div>
</Filtros>
<Table colunas={['Nº', 'Compra', 'Fornecedor', 'Data', 'Situação', 'Ações']} vazia={lista.length === 0} vazio={$recebimentos.length === 0 ? 'Nenhum recebimento registrado.' : 'Nenhum recebimento encontrado para os filtros informados.'}>
	{#each lista as r}
		{@const c = $compras.find((x) => x.id === r.compraId)}
		<tr><td data-label="Nº">#{r.id}</td><td data-label="Compra">#{r.compraId}</td><td data-label="Fornecedor">{c ? nomeFornecedor(c.fornecedorId) : '—'}</td><td data-label="Data">{data(r.data)}</td>
			<td data-label="Situação"><Badge status={r.status} /></td>
			<td data-label="Ações"><a class="link" href="/gestao/recebimento/{r.id}"><Eye size={16} aria-hidden="true" />Ver<span class="sr-only"> recebimento {r.id}</span></a></td></tr>
	{/each}
</Table>
<p class="mt-3 text-sm text-marrom" role="status">{lista.length === 1 ? '1 registro' : `${lista.length} registros`}</p>
