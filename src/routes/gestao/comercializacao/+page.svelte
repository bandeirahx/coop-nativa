<script lang="ts">
	import Filtros from '#lib/components/ui/Filtros.svelte';
	import PageHeader from '#lib/components/layout/PageHeader.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Select from '#lib/components/ui/Select.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import { pedidosCom, compradores } from '#lib/stores/dados.ts';
	import { nomeComprador } from '#lib/utils/nomes.ts';
	import { data, moeda } from '#lib/utils/formato.ts';
	import { Plus, Eye, CircleCheck, Handshake, Calendar, Eraser } from 'lucide-svelte';
	let comp = $state(''), st = $state(''), de = $state(''), ate = $state('');
	const limpar = () => { comp = st = de = ate = ''; };
	const lista = $derived($pedidosCom.filter((p) => (!comp || p.compradorId === +comp) && (!st || p.status === st) && (!de || p.data >= de) && (!ate || p.data <= ate)));
	const total = (p: any) => p.itens.reduce((s: number, i: any) => s + i.quantidade * i.valorUnit, 0);
</script>

<PageHeader titulo="Pedidos de comercialização" uc="RF13: Gerenciar Pedidos de Comercialização · UC13.2">
	{#snippet acoes()}<Button href="/gestao/comercializacao/nova"><Plus size={18} aria-hidden="true" />Registrar pedido</Button>{/snippet}
</PageHeader>
<Filtros class="sm:grid-cols-2 lg:grid-cols-5" ativos={[comp, st, de, ate].filter(Boolean).length}>
	<Select id="fc" icone={Handshake} label="Comprador" placeholder="Todos" bind:value={comp} opcoes={$compradores.map((c) => ({ valor: c.id, texto: c.nome }))} />
	<Select id="fs" icone={CircleCheck} label="Situação" placeholder="Todas" bind:value={st} opcoes={['Registrado', 'Em preparação', 'Concluído', 'Cancelado'].map((s) => ({ valor: s, texto: s }))} />
	<Input id="de" icone={Calendar} label="Período – de" type="date" bind:value={de} />
	<Input id="ate" icone={Calendar} label="Período – até" type="date" bind:value={ate} />
	<div class="flex items-end"><Button variante="contorno" onclick={limpar}><Eraser size={18} aria-hidden="true" />Limpar filtros</Button></div>
</Filtros>
<Table colunas={['Nº', 'Comprador', 'Data', 'Itens', 'Valor total', 'Situação', 'Ações']} vazia={lista.length === 0} vazio="Nenhum pedido encontrado para os filtros informados.">
	{#each lista as p}
		<tr><td data-label="Nº">#{p.id}</td><td data-label="Comprador">{nomeComprador(p.compradorId)}</td><td data-label="Data">{data(p.data)}</td><td data-label="Itens">{p.itens.map((i) => i.produto).join(', ')}</td>
			<td data-label="Valor total">{moeda(total(p))}</td><td data-label="Situação"><Badge status={p.status} /></td><td data-label="Ações"><a class="link" href="/gestao/comercializacao/{p.id}"><Eye size={16} aria-hidden="true" />Ver<span class="sr-only"> pedido {p.id}</span></a></td></tr>
	{/each}
</Table>
<p class="mt-3 text-sm text-marrom" role="status">{lista.length === 1 ? '1 registro' : `${lista.length} registros`}</p>
